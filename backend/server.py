from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

import os
import uuid
import logging
from datetime import datetime, timezone, date, timedelta
from typing import Optional, List, Literal

from fastapi import (
    FastAPI, APIRouter, HTTPException, Request, Response,
    UploadFile, File, Query, Depends, Header,
)
from fastapi.responses import Response as FastAPIResponse
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, EmailStr, Field

from auth_utils import (
    hash_password, verify_password,
    create_access_token, create_refresh_token, decode_token, extract_token,
)
from storage import init_storage, put_object, get_object, APP_NAME
from seed_data import seed

# ----- DB -----
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

# ----- App -----
app = FastAPI(title="FRYRENT Marketplace")
api = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(name)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)

# ===== Models =====
class RegisterIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6)
    name: str
    phone: Optional[str] = None
    role: Literal["client", "company"] = "client"
    # Optional company fields when role=company
    company_name: Optional[str] = None
    company_address: Optional[str] = None
    company_city: Optional[str] = None
    company_description: Optional[str] = None


class LoginIn(BaseModel):
    email: EmailStr
    password: str


class UserOut(BaseModel):
    id: str
    email: str
    name: str
    phone: Optional[str] = None
    age: Optional[int] = None
    avatar_url: Optional[str] = None
    role: str
    company_id: Optional[str] = None


class CompanyOut(BaseModel):
    id: str
    name: str
    slug: str
    email: str
    phone: str
    address: str
    city: str
    description: str
    logo_url: Optional[str] = None
    cover_url: Optional[str] = None
    featured: bool = False
    rating: float = 0.0
    status: str = "approved"
    plan: str = "basic"  # basic | pro | business
    whatsapp: Optional[str] = None
    telegram: Optional[str] = None
    viber: Optional[str] = None
    pickup_locations: List[dict] = []
    insurance_options: List[dict] = []


class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    age: Optional[int] = None
    avatar_url: Optional[str] = None


class ReviewIn(BaseModel):
    rating: int = Field(ge=1, le=5)
    comment: str = Field(min_length=3, max_length=1000)


class CompanyUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    description: Optional[str] = None
    logo_url: Optional[str] = None
    cover_url: Optional[str] = None
    whatsapp: Optional[str] = None
    telegram: Optional[str] = None
    viber: Optional[str] = None
    pickup_locations: Optional[List[dict]] = None
    insurance_options: Optional[List[dict]] = None
    # Program de lucru: dict keyed by weekday index "0".."6" (Monday=0), each: {open: "HH:MM", close: "HH:MM", closed: bool}
    working_hours: Optional[dict] = None
    after_hours_pickup_fee: Optional[float] = None
    after_hours_return_fee: Optional[float] = None


class PricingTiers(BaseModel):
    tier_1_2: Optional[float] = None      # 1-2 days
    tier_3_5: Optional[float] = None      # 3-5 days
    tier_6_20: Optional[float] = None     # 6-20 days
    tier_21_45: Optional[float] = None    # 21-45 days
    tier_46_plus: Optional[float] = None  # 46+ days


class CarIn(BaseModel):
    brand: str
    model: str
    year: int
    price_per_day: float
    transmission: Literal["manual", "automatic"]
    fuel: Literal["petrol", "diesel", "hybrid", "electric"]
    seats: int
    body_type: str
    images: List[str] = []
    description: str = ""
    license_plate: str = ""
    available: bool = True
    pricing_tiers: Optional[PricingTiers] = None


class CarOut(CarIn):
    id: str
    slug: Optional[str] = None
    company_id: str
    featured: bool = False
    boost_until: Optional[str] = None


class BookingIn(BaseModel):
    car_id: str
    start_date: str  # ISO yyyy-mm-dd or ISO datetime
    end_date: str
    full_name: str
    phone: str
    email: EmailStr
    notes: Optional[str] = None
    pickup_location_id: Optional[str] = None
    return_location_id: Optional[str] = None
    insurance_id: Optional[str] = None
    pickup_time: Optional[str] = None  # HH:MM
    return_time: Optional[str] = None  # HH:MM


class BookingOut(BaseModel):
    id: str
    car_id: str
    company_id: str
    client_id: Optional[str] = None
    start_date: str
    end_date: str
    days: int
    rate_per_day: Optional[float] = None
    total_price: float
    full_name: str
    phone: str
    email: str
    notes: Optional[str] = None
    status: str
    created_at: str

class ContactMessageCreate(BaseModel):
    name: str
    email: EmailStr
    phone: str | None = None
    message: str

class PricingPlanRequestCreate(BaseModel):
    contactName: str
    companyName: str
    phone: str
    planName: str
    planPrice: str
    planPeriod: str

# ===== Helpers =====
async def get_current_user(request: Request) -> dict:
    token = extract_token(request)
    if not token:
        raise HTTPException(status_code=401, detail="Neautentificat")
    payload = decode_token(token)
    if payload.get("type") != "access":
        raise HTTPException(status_code=401, detail="Token invalid")
    user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0, "password_hash": 0})
    if not user:
        raise HTTPException(status_code=401, detail="Utilizator inexistent")
    return user


async def get_optional_user(request: Request) -> Optional[dict]:
    token = extract_token(request)
    if not token:
        return None
    try:
        payload = decode_token(token)
        user = await db.users.find_one({"id": payload["sub"]}, {"_id": 0, "password_hash": 0})
        return user
    except Exception:
        return None


def require_role(*roles: str):
    async def checker(user: dict = Depends(get_current_user)):
        if user["role"] not in roles:
            raise HTTPException(status_code=403, detail="Acces interzis")
        return user
    return checker


def set_auth_cookies(response: Response, user_id: str, email: str, role: str):
    access = create_access_token(user_id, email, role)
    refresh = create_refresh_token(user_id)
    response.set_cookie("access_token", access, httponly=True, secure=True, samesite="none", max_age=60 * 60 * 24, path="/")
    response.set_cookie("refresh_token", refresh, httponly=True, secure=True, samesite="none", max_age=60 * 60 * 24 * 7, path="/")
    return access


def slugify(s: str) -> str:
    import re
    s = s.lower().strip()
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-") or "company"


def car_slugify(brand: str, model: str, year, car_id: str) -> str:
    """Build a SEO-friendly slug for a car using brand-model-year-shortId."""
    base = slugify(f"{brand or ''}-{model or ''}-{year or ''}") or "car"
    short = (car_id or uuid.uuid4().hex)[:6]
    return f"{base}-{short}"


# ===== Pricing tier helper =====
def tier_for_days(days: int) -> str:
    if days <= 2:
        return "tier_1_2"
    if days <= 5:
        return "tier_3_5"
    if days <= 20:
        return "tier_6_20"
    if days <= 45:
        return "tier_21_45"
    return "tier_46_plus"


def price_per_day_for_days(car: dict, days: int) -> float:
    base = float(car.get("price_per_day") or 0)
    tiers = car.get("pricing_tiers") or {}
    if not isinstance(tiers, dict):
        return base
    val = tiers.get(tier_for_days(days))
    if val is None or val <= 0:
        return base
    return float(val)


# ===== Boost helper =====
BOOST_PACKAGES = {
    "7d": {"days": 7, "cost": 50, "label": "7 zile"},
    "14d": {"days": 14, "cost": 90, "label": "14 zile"},
    "30d": {"days": 30, "cost": 180, "label": "30 zile"},
}


def is_boosted(car: dict) -> bool:
    bu = car.get("boost_until")
    if not bu:
        return False
    try:
        return datetime.fromisoformat(bu) > datetime.now(timezone.utc)
    except Exception:
        return False


def hydrate_car_featured(car: dict) -> dict:
    # featured = manual featured OR active boost
    car["featured"] = bool(car.get("featured")) or is_boosted(car)
    return car


# ===== Auth =====
@api.post("/auth/register")
async def register(body: RegisterIn, response: Response):
    email = body.email.lower()
    if await db.users.find_one({"email": email}):
        raise HTTPException(status_code=400, detail="Email deja înregistrat")

    user_id = str(uuid.uuid4())
    company_id = None

    if body.role == "company":
        if not body.company_name:
            raise HTTPException(status_code=400, detail="Numele companiei este obligatoriu")
        company_id = str(uuid.uuid4())
        slug = slugify(body.company_name)
        # ensure slug unique
        if await db.companies.find_one({"slug": slug}):
            slug = f"{slug}-{company_id[:6]}"
        await db.companies.insert_one({
            "id": company_id,
            "name": body.company_name,
            "slug": slug,
            "email": email,
            "phone": body.phone or "",
            "address": body.company_address or "",
            "city": body.company_city or "",
            "description": body.company_description or "",
            "logo_url": None,
            "cover_url": None,
            "featured": False,
            "rating": 0.0,
            "status": "pending",
            "owner_id": user_id,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

    user_doc = {
        "id": user_id,
        "email": email,
        "password_hash": hash_password(body.password),
        "name": body.name,
        "phone": body.phone,
        "role": body.role,
        "company_id": company_id,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.users.insert_one(user_doc)

    set_auth_cookies(response, user_id, email, body.role)
    return {"id": user_id, "email": email, "name": body.name, "role": body.role, "company_id": company_id, "phone": body.phone}


@api.post("/auth/login")
async def login(body: LoginIn, response: Response):
    email = body.email.lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Email sau parolă incorectă")
    set_auth_cookies(response, user["id"], user["email"], user["role"])
    return {
        "id": user["id"], "email": user["email"], "name": user["name"],
        "role": user["role"], "company_id": user.get("company_id"), "phone": user.get("phone"),
    }


@api.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"ok": True}


@api.get("/auth/me", response_model=UserOut)
async def me(user: dict = Depends(get_current_user)):
    return UserOut(**user)


# ===== Companies =====
@api.get("/companies")
async def list_companies(featured_only: bool = False, city: Optional[str] = None, search: Optional[str] = None):
    q = {"status": "approved"}
    if featured_only:
        q["featured"] = True
    if city:
        q["city"] = city
    if search:
        q["name"] = {"$regex": search, "$options": "i"}
    cursor = db.companies.find(q, {"_id": 0, "owner_id": 0}).sort([("featured", -1), ("rating", -1)])
    return await cursor.to_list(200)


@api.get("/companies/{company_id}")
async def get_company(company_id: str):
    company = await db.companies.find_one(
        {"$or": [{"id": company_id}, {"slug": company_id}], "status": "approved"},
        {"_id": 0, "owner_id": 0},
    )
    if not company:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    return company


@api.get("/companies/{company_id}/cars")
async def get_company_cars(company_id: str):
    company = await db.companies.find_one({"$or": [{"id": company_id}, {"slug": company_id}], "status": "approved"}, {"_id": 0, "id": 1})
    if not company:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    cars = await db.cars.find(
    {
        "company_id": company["id"],
        "available": True,
    },
    {"_id": 0}
).to_list(200)
    return cars


# ===== Reviews =====
@api.get("/companies/{company_id}/reviews")
async def list_reviews(company_id: str):
    company = await db.companies.find_one({"$or": [{"id": company_id}, {"slug": company_id}], "status": "approved"}, {"_id": 0, "id": 1})
    if not company:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    reviews = await db.reviews.find({"company_id": company["id"]}, {"_id": 0}).sort("created_at", -1).to_list(500)
    user_ids = list({r["user_id"] for r in reviews})
    users = await db.users.find({"id": {"$in": user_ids}}, {"_id": 0, "id": 1, "name": 1, "avatar_url": 1}).to_list(500)
    user_map = {u["id"]: u for u in users}
    for r in reviews:
        r["user"] = user_map.get(r["user_id"], {"name": "Utilizator", "avatar_url": None})
    return reviews


async def _recalc_company_rating(company_id: str):
    pipeline = [
        {"$match": {"company_id": company_id}},
        {"$group": {"_id": None, "avg": {"$avg": "$rating"}, "count": {"$sum": 1}}},
    ]
    avg = 0.0
    async for r in db.reviews.aggregate(pipeline):
        avg = round(r["avg"], 1)
    await db.companies.update_one({"id": company_id}, {"$set": {"rating": avg}})


@api.post("/companies/{company_id}/reviews")
async def create_review(company_id: str, body: ReviewIn, user: dict = Depends(get_current_user)):
    company = await db.companies.find_one({"$or": [{"id": company_id}, {"slug": company_id}]}, {"_id": 0, "id": 1})
    if not company:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    cid = company["id"]
    # Upsert: one review per user per company
    existing = await db.reviews.find_one({"company_id": cid, "user_id": user["id"]})
    now = datetime.now(timezone.utc).isoformat()
    if existing:
        await db.reviews.update_one(
            {"id": existing["id"]},
            {"$set": {"rating": body.rating, "comment": body.comment, "updated_at": now}},
        )
        review_id = existing["id"]
    else:
        review_id = str(uuid.uuid4())
        await db.reviews.insert_one({
            "id": review_id,
            "company_id": cid,
            "user_id": user["id"],
            "rating": body.rating,
            "comment": body.comment,
            "created_at": now,
            "updated_at": now,
        })
    await _recalc_company_rating(cid)
    return {"ok": True, "id": review_id}


@api.delete("/reviews/{review_id}")
async def delete_review(review_id: str, user: dict = Depends(get_current_user)):
    review = await db.reviews.find_one({"id": review_id})
    if not review:
        raise HTTPException(status_code=404, detail="Recenzie negăsită")
    if review["user_id"] != user["id"] and user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Acces interzis")
    await db.reviews.delete_one({"id": review_id})
    await _recalc_company_rating(review["company_id"])
    return {"ok": True}


# ===== User profile =====
@api.put("/users/me", response_model=UserOut)
async def update_my_profile(body: ProfileUpdate, user: dict = Depends(get_current_user)):
    update = {k: v for k, v in body.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(status_code=400, detail="Nimic de actualizat")
    await db.users.update_one({"id": user["id"]}, {"$set": update})
    fresh = await db.users.find_one({"id": user["id"]}, {"_id": 0, "password_hash": 0})
    return UserOut(**fresh)


# ===== Cars =====
@api.get("/cars")
async def list_cars(
    brand: Optional[str] = None,
    transmission: Optional[str] = None,
    fuel: Optional[str] = None,
    body_type: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    seats: Optional[int] = None,
    search: Optional[str] = None,
    featured_only: bool = False,
    no_boost: bool = False,
    company_id: Optional[str] = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(12, ge=1, le=100),
    limit: Optional[int] = None,
):
    import random as _random
    q: dict = {"available": True}
    if brand:
        q["brand"] = brand
    if transmission:
        q["transmission"] = transmission
    if fuel:
        q["fuel"] = fuel
    if body_type:
        q["body_type"] = body_type
    if seats:
        q["seats"] = seats
    if company_id:
        q["company_id"] = company_id
    if featured_only:
        q["featured"] = True
    if min_price is not None or max_price is not None:
        price_q = {}
        if min_price is not None:
            price_q["$gte"] = min_price
        if max_price is not None:
            price_q["$lte"] = max_price
        q["price_per_day"] = price_q
    if search:
        q["$or"] = [
            {"brand": {"$regex": search, "$options": "i"}},
            {"model": {"$regex": search, "$options": "i"}},
        ]
    cars = await db.cars.find(q, {"_id": 0}).to_list(2000)
    # Hydrate boost state
    for c in cars:
        c["_boosted"] = is_boosted(c)
    cars = [hydrate_car_featured(c) for c in cars]
    if featured_only:
        cars = [c for c in cars if c["featured"]]
    if no_boost:
        cars = [c for c in cars if not c.get("_boosted")]
    # Order: boosted first (random within group), then non-boosted (random within group)
    boosted_cars = [c for c in cars if c.get("_boosted")]
    normal_cars = [c for c in cars if not c.get("_boosted")]
    _random.shuffle(boosted_cars)
    _random.shuffle(normal_cars)
    cars = boosted_cars + normal_cars
    for c in cars:
        c.pop("_boosted", None)
    # Attach minimal company info; only show cars from approved companies
    company_ids = list({c["company_id"] for c in cars})
    companies = await db.companies.find({"id": {"$in": company_ids}, "status": "approved"}, {"_id": 0, "id": 1, "name": 1, "slug": 1, "logo_url": 1, "city": 1}).to_list(200)
    company_map = {c["id"]: c for c in companies}
    cars = [c for c in cars if c["company_id"] in company_map]
    for c in cars:
        c["company"] = company_map.get(c["company_id"])

    # Legacy behavior: if `limit` is provided, return a flat list (no pagination wrapper)
    if limit is not None:
        return cars[:limit]

    total = len(cars)
    total_pages = max(1, (total + page_size - 1) // page_size)
    start = (page - 1) * page_size
    end = start + page_size
    return {
        "items": cars[start:end],
        "total": total,
        "page": page,
        "page_size": page_size,
        "total_pages": total_pages,
    }


@api.get("/cars/filters/options")
async def car_filter_options():
    brands = await db.cars.distinct("brand")
    body_types = await db.cars.distinct("body_type")
    return {
        "brands": sorted(brands),
        "body_types": sorted(body_types),
        "transmissions": ["manual", "automatic"],
        "fuels": ["petrol", "diesel", "hybrid", "electric"],
    }


# Boosted/offer routes must be BEFORE /cars/{car_id} to avoid matching
@api.get("/cars/boosted")
async def list_boosted_cars_v2(limit: int = 30):
    now = datetime.now(timezone.utc)
    raw = await db.cars.find({"boost_until": {"$exists": True, "$ne": None}}, {"_id": 0}).to_list(500)
    boosted = []
    for c in raw:
        try:
            if c.get("boost_until") and datetime.fromisoformat(c["boost_until"]) > now:
                boosted.append(hydrate_car_featured(c))
        except Exception:
            continue
    boosted.sort(key=lambda c: c.get("boost_until") or "", reverse=True)
    company_ids = list({c["company_id"] for c in boosted})
    companies = await db.companies.find({"id": {"$in": company_ids}, "status": "approved"}, {"_id": 0, "id": 1, "name": 1, "slug": 1, "logo_url": 1, "city": 1}).to_list(200)
    company_map = {c["id"]: c for c in companies}
    boosted = [c for c in boosted if c["company_id"] in company_map]
    for c in boosted:
        c["company"] = company_map.get(c["company_id"])
    return boosted[:limit]


@api.get("/cars/offers")
async def list_offer_cars_v2(limit: int = 50):
    cars = await db.cars.find({"on_offer": True}, {"_id": 0}).to_list(500)
    cars = [hydrate_car_featured(c) for c in cars]
    company_ids = list({c["company_id"] for c in cars})
    companies = await db.companies.find(
        {"id": {"$in": company_ids}, "status": "approved", "plan": {"$in": ["pro", "business"]}},
        {"_id": 0, "id": 1, "name": 1, "slug": 1, "logo_url": 1, "city": 1, "plan": 1},
    ).to_list(200)
    company_map = {c["id"]: c for c in companies}
    cars = [c for c in cars if c["company_id"] in company_map]
    import random
    random.shuffle(cars)
    for c in cars:
        c["company"] = company_map.get(c["company_id"])
    return cars[:limit]



@api.get("/cars/{car_id}")
async def get_car(car_id: str):
    car = await db.cars.find_one(
        {
            "$or": [{"id": car_id}, {"slug": car_id}],
            "available": True,
        },
        {"_id": 0},
    )
    if not car:
        raise HTTPException(status_code=404, detail="Mașină negăsită")
    company = await db.companies.find_one({"id": car["company_id"], "status": "approved"}, {"_id": 0, "owner_id": 0})
    if not company:
        raise HTTPException(status_code=404, detail="Mașină negăsită")
    car = hydrate_car_featured(car)
    car["company"] = company
    return car


def _parse_dt(s: str) -> Optional[datetime]:
    """Parse YYYY-MM-DD or YYYY-MM-DDTHH:MM[:SS] / with optional zone. Returns naive datetime or None."""
    if not s:
        return None
    try:
        s = s.replace("Z", "")
        if "T" in s or " " in s:
            iso = s.replace(" ", "T")
            dt = datetime.fromisoformat(iso[:19] if len(iso) > 19 else iso)
            return dt.replace(tzinfo=None)
        return datetime.combine(date.fromisoformat(s[:10]), datetime.min.time())
    except Exception:
        return None


def _hhmm_to_minutes(s: str) -> Optional[int]:
    if not s or ":" not in s:
        return None
    try:
        h, m = s.split(":")[:2]
        return int(h) * 60 + int(m)
    except Exception:
        return None


def _is_after_hours(dt: datetime, working_hours: Optional[dict]) -> bool:
    """Return True if dt falls outside company working hours.
    If `working_hours` missing or no schedule for that weekday, assume open.
    """
    if not dt or not working_hours:
        return False
    weekday_key = str(dt.weekday())  # "0"..."6"
    day = working_hours.get(weekday_key) or working_hours.get(weekday_key.zfill(1))
    if not day or not isinstance(day, dict):
        return False
    if day.get("closed"):
        return True
    open_m = _hhmm_to_minutes(day.get("open") or "")
    close_m = _hhmm_to_minutes(day.get("close") or "")
    if open_m is None or close_m is None:
        return False
    cur = dt.hour * 60 + dt.minute
    return cur < open_m or cur >= close_m


@api.post("/cars/{car_id}/quote")
async def car_quote(
    car_id: str,
    start_date: str = Query(...),
    end_date: str = Query(...),
    pickup_location_id: Optional[str] = None,
    return_location_id: Optional[str] = None,
    insurance_id: Optional[str] = None,
    pickup_time: Optional[str] = Query(None, description="HH:MM"),
    return_time: Optional[str] = Query(None, description="HH:MM"),
):
    car = await db.cars.find_one({"$or": [{"id": car_id}, {"slug": car_id}]}, {"_id": 0})
    if not car:
        raise HTTPException(status_code=404, detail="Mașină negăsită")
    try:
        sd = date.fromisoformat(start_date[:10])
        ed = date.fromisoformat(end_date[:10])
    except ValueError:
        raise HTTPException(status_code=400, detail="Date invalide")
    if ed <= sd:
        raise HTTPException(status_code=400, detail="Data de retur trebuie să fie după preluare")
    days = (ed - sd).days
    # Check if a holiday pricing rule fully covers the requested period
    holiday = await _company_holiday_for_car(car["company_id"], car["id"], sd, ed)
    if holiday:
        rate = _holiday_rate(car, holiday, days)
    else:
        rate = price_per_day_for_days(car, days)
    rental_total = round(rate * days, 2)

    company = await db.companies.find_one({"id": car["company_id"]}, {"_id": 0, "pickup_locations": 1, "insurance_options": 1, "working_hours": 1, "after_hours_pickup_fee": 1, "after_hours_return_fee": 1})
    loc_map = {str(loc.get("id")): loc for loc in (company or {}).get("pickup_locations") or []}
    ins_map = {str(i.get("id")): i for i in (company or {}).get("insurance_options") or []}

    pickup_loc = loc_map.get(pickup_location_id) if pickup_location_id else None
    return_loc = loc_map.get(return_location_id) if return_location_id else None
    insurance = ins_map.get(insurance_id) if insurance_id else None

    pickup_price = float(pickup_loc.get("price") or 0) if pickup_loc else 0.0
    return_price = float(return_loc.get("price") or 0) if return_loc else 0.0
    insurance_price_per_day = float(insurance.get("price_per_day") or 0) if insurance else 0.0
    insurance_total = round(insurance_price_per_day * days, 2)

    # After-hours fees
    working_hours = (company or {}).get("working_hours") or None
    pickup_after_hours_fee = float((company or {}).get("after_hours_pickup_fee") or 0)
    return_after_hours_fee = float((company or {}).get("after_hours_return_fee") or 0)

    pickup_dt = _parse_dt(start_date)
    return_dt = _parse_dt(end_date)
    if pickup_time and pickup_dt:
        m = _hhmm_to_minutes(pickup_time)
        if m is not None:
            pickup_dt = pickup_dt.replace(hour=m // 60, minute=m % 60, second=0, microsecond=0)
    if return_time and return_dt:
        m = _hhmm_to_minutes(return_time)
        if m is not None:
            return_dt = return_dt.replace(hour=m // 60, minute=m % 60, second=0, microsecond=0)

    pickup_after_hours = _is_after_hours(pickup_dt, working_hours)
    return_after_hours = _is_after_hours(return_dt, working_hours)

    after_hours_pickup_total = pickup_after_hours_fee if pickup_after_hours else 0.0
    after_hours_return_total = return_after_hours_fee if return_after_hours else 0.0
    after_hours_total = round(after_hours_pickup_total + after_hours_return_total, 2)

    total = round(
        rental_total
        + pickup_price
        + return_price
        + insurance_total
        + after_hours_total,
        2,
    )

    return {
        "days": days,
        "rate_per_day": rate,
        "rental_total": rental_total,
        "pickup_price": pickup_price,
        "return_price": return_price,
        "insurance_total": insurance_total,
        "after_hours_pickup_fee": after_hours_pickup_total,
        "after_hours_return_fee": after_hours_return_total,
        "after_hours_total": after_hours_total,
        "pickup_after_hours": pickup_after_hours,
        "return_after_hours": return_after_hours,
        "total": total,
        "tier": tier_for_days(days),
        "holiday": (
            {"id": holiday["id"], "name": holiday.get("name"), "start_date": holiday["start_date"], "end_date": holiday["end_date"]}
            if holiday else None
        ),
    }


# ===== Visit tracking =====
class TrackIn(BaseModel):
    type: str  # "company" | "car"
    target_id: str
    visitor_id: Optional[str] = None


# ===== Solicitare pagina Contacte =====
@app.post("/api/contact-messages")
async def create_contact_message(data: ContactMessageCreate):
    message = {
        "id": str(uuid.uuid4()),
        "name": data.name,
        "email": data.email,
        "phone": data.phone,
        "message": data.message,
        "created_at": datetime.utcnow(),
    }

    await db.contact_messages.insert_one(message)

    return {"message": "Contact message created successfully"}


@app.get("/api/dashboard/contact-messages")
async def get_contact_messages():
    messages = await db.contact_messages.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    return messages

# ===== Solicitări planuri Pricing =====
@app.post("/api/pricing-plan-requests")
async def create_pricing_plan_request(data: PricingPlanRequestCreate):
    request = {
        "id": str(uuid.uuid4()),
        "contactName": data.contactName,
        "companyName": data.companyName,
        "phone": data.phone,
        "planName": data.planName,
        "planPrice": data.planPrice,
        "planPeriod": data.planPeriod,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }

    await db.pricing_plan_requests.insert_one(request)

    return {
        "message": "Pricing plan request created successfully",
        "id": request["id"],
    }


@app.get("/api/admin/pricing-plan-requests")
async def get_admin_pricing_plan_requests():
    requests = await db.pricing_plan_requests.find(
        {},
        {"_id": 0}
    ).sort("created_at", -1).to_list(500)

    return requests


@app.delete("/api/admin/pricing-plan-requests/{request_id}")
async def delete_admin_pricing_plan_request(request_id: str):
    result = await db.pricing_plan_requests.delete_one({"id": request_id})

    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Solicitare negăsită")

    return {"message": "Pricing plan request deleted successfully"}

@api.post("/track")
async def track_visit(body: TrackIn, request: Request):
    if body.type not in ("company", "car"):
        return {"ok": False}
    company_id = None
    car_id = None
    if body.type == "company":
        comp = await db.companies.find_one({"$or": [{"id": body.target_id}, {"slug": body.target_id}]}, {"_id": 0, "id": 1})
        if not comp:
            return {"ok": False}
        company_id = comp["id"]
    else:
        car = await db.cars.find_one({"$or": [{"id": body.target_id}, {"slug": body.target_id}]}, {"_id": 0, "id": 1, "company_id": 1})
        if not car:
            return {"ok": False}
        company_id = car["company_id"]
        car_id = car["id"]
    visitor_id = body.visitor_id or request.headers.get("user-agent", "")[:80]
    user = await get_optional_user(request)
    if user and user.get("company_id") == company_id:
        return {"ok": True, "skipped": True}
    await db.visits.insert_one({
        "id": str(uuid.uuid4()),
        "type": body.type,
        "company_id": company_id,
        "car_id": car_id,
        "visitor_id": visitor_id,
        "user_id": user["id"] if user else None,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    return {"ok": True}


# ===== Analytics (available to all companies) =====
@api.get("/dashboard/analytics")
async def dashboard_analytics(user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1})
    plan = (company or {}).get("plan") or "basic"

    cid = user["company_id"]
    now = datetime.now(timezone.utc)
    last_30 = (now - timedelta(days=30)).isoformat()

    total_visits = await db.visits.count_documents({"company_id": cid})
    visits_30d = await db.visits.count_documents({"company_id": cid, "created_at": {"$gte": last_30}})
    profile_visits = await db.visits.count_documents({"company_id": cid, "type": "company"})
    car_visits = await db.visits.count_documents({"company_id": cid, "type": "car"})
    unique_visitors = len(await db.visits.distinct("visitor_id", {"company_id": cid}))

    pipeline_top = [
        {"$match": {"company_id": cid, "type": "car", "car_id": {"$ne": None}}},
        {"$group": {"_id": "$car_id", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}},
        {"$limit": 10},
    ]
    top_raw = []
    async for r in db.visits.aggregate(pipeline_top):
        top_raw.append(r)
    car_ids = [r["_id"] for r in top_raw]
    cars = await db.cars.find({"id": {"$in": car_ids}}, {"_id": 0, "id": 1, "slug": 1, "brand": 1, "model": 1, "year": 1, "images": 1, "price_per_day": 1}).to_list(50)
    car_map = {c["id"]: c for c in cars}
    top_cars = [{**car_map.get(r["_id"], {"id": r["_id"]}), "visits": r["count"]} for r in top_raw if r["_id"] in car_map]

    pipeline_daily = [
        {"$match": {"company_id": cid, "created_at": {"$gte": last_30}}},
        {"$project": {"day": {"$substr": ["$created_at", 0, 10]}}},
        {"$group": {"_id": "$day", "count": {"$sum": 1}}},
        {"$sort": {"_id": 1}},
    ]
    daily = []
    async for r in db.visits.aggregate(pipeline_daily):
        daily.append({"date": r["_id"], "count": r["count"]})

    return {
        "plan": plan,
        "total_visits": total_visits,
        "visits_30d": visits_30d,
        "profile_visits": profile_visits,
        "car_visits": car_visits,
        "unique_visitors": unique_visitors,
        "top_cars": top_cars,
        "daily": daily,
    }


@api.put("/dashboard/cars/{car_id}/offer")
async def toggle_car_offer(car_id: str, on_offer: bool = Query(...), user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1})
    plan = (company or {}).get("plan") or "basic"
    if plan not in ("pro", "business"):
        raise HTTPException(status_code=403, detail="Plan Pro/Business necesar")
    res = await db.cars.update_one({"id": car_id, "company_id": user["company_id"]}, {"$set": {"on_offer": on_offer}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Mașină negăsită")
    return {"ok": True}




# ===== Company dashboard (cars CRUD) =====
@api.get("/dashboard/cars")
async def my_cars(user: dict = Depends(require_role("company"))):
    cars = await db.cars.find({"company_id": user["company_id"]}, {"_id": 0}).to_list(200)
    return [hydrate_car_featured(c) for c in cars]


@api.post("/dashboard/cars", response_model=CarOut)
async def create_car(body: CarIn, user: dict = Depends(require_role("company"))):
    car_id = str(uuid.uuid4())
    doc = body.model_dump()
    base_slug = car_slugify(body.brand, body.model, body.year, car_id)
    slug = base_slug
    n = 1
    while await db.cars.find_one({"slug": slug}):
        n += 1
        slug = f"{base_slug}-{n}"
    doc.update({
        "id": car_id,
        "slug": slug,
        "company_id": user["company_id"],
        "featured": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    await db.cars.insert_one(doc)
    doc.pop("_id", None)
    doc.pop("created_at", None)
    return CarOut(**doc)


@api.put("/dashboard/cars/{car_id}", response_model=CarOut)
async def update_car(car_id: str, body: CarIn, user: dict = Depends(require_role("company"))):
    car = await db.cars.find_one({"id": car_id})
    if not car or car["company_id"] != user["company_id"]:
        raise HTTPException(status_code=404, detail="Mașină negăsită")
    update = body.model_dump()
    # Regenerate slug if brand/model/year changed
    if body.brand != car.get("brand") or body.model != car.get("model") or body.year != car.get("year") or not car.get("slug"):
        base_slug = car_slugify(body.brand, body.model, body.year, car_id)
        slug = base_slug
        n = 1
        while await db.cars.find_one({"slug": slug, "id": {"$ne": car_id}}):
            n += 1
            slug = f"{base_slug}-{n}"
        update["slug"] = slug
    await db.cars.update_one({"id": car_id}, {"$set": update})
    car = await db.cars.find_one({"id": car_id}, {"_id": 0})
    return CarOut(**car)


@api.delete("/dashboard/cars/{car_id}")
async def delete_car(car_id: str, user: dict = Depends(require_role("company"))):
    res = await db.cars.delete_one({"id": car_id, "company_id": user["company_id"]})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Mașină negăsită")
    return {"ok": True}


@api.put("/dashboard/company")
async def update_my_company(body: CompanyUpdate, user: dict = Depends(require_role("company"))):
    update = {k: v for k, v in body.model_dump().items() if v is not None}
    if not update:
        raise HTTPException(status_code=400, detail="Nimic de actualizat")
    # If name was changed, regenerate slug so URL reflects new name
    if "name" in update:
        current = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "name": 1, "slug": 1})
        if current and update["name"] != current.get("name"):
            base_slug = slugify(update["name"])
            new_slug = base_slug
            n = 1
            while await db.companies.find_one({"slug": new_slug, "id": {"$ne": user["company_id"]}}):
                n += 1
                new_slug = f"{base_slug}-{n}"
            update["slug"] = new_slug
    await db.companies.update_one({"id": user["company_id"]}, {"$set": update})
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "owner_id": 0})
    return company


@api.get("/dashboard/company")
async def get_my_company(user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "owner_id": 0})
    return company


@api.get("/dashboard/bookings")
async def my_company_bookings(user: dict = Depends(require_role("company"))):
    bookings = await db.bookings.find({"company_id": user["company_id"]}, {"_id": 0}).sort("created_at", -1).to_list(500)
    car_ids = list({b["car_id"] for b in bookings})
    cars = await db.cars.find({"id": {"$in": car_ids}}, {"_id": 0, "id": 1, "brand": 1, "model": 1, "year": 1, "license_plate": 1}).to_list(500)
    car_map = {c["id"]: c for c in cars}
    for b in bookings:
        b["car"] = car_map.get(b["car_id"])
    return bookings


@api.get("/dashboard/stats")
async def dashboard_stats(user: dict = Depends(require_role("company"))):
    total_cars = await db.cars.count_documents({"company_id": user["company_id"]})
    active_bookings = await db.bookings.count_documents({"company_id": user["company_id"], "status": {"$in": ["pending", "confirmed"]}})
    total_bookings = await db.bookings.count_documents({"company_id": user["company_id"]})
    pipeline = [
        {"$match": {"company_id": user["company_id"]}},
        {"$group": {"_id": None, "revenue": {"$sum": "$total_price"}}},
    ]
    revenue = 0.0
    async for r in db.bookings.aggregate(pipeline):
        revenue = r["revenue"]
    return {
        "total_cars": total_cars,
        "active_bookings": active_bookings,
        "total_bookings": total_bookings,
        "revenue": revenue,
    }


# ===== Admin =====
@api.get("/admin/stats")
async def admin_stats(user: dict = Depends(require_role("admin"))):
    return {
        "total_users": await db.users.count_documents({}),
        "total_clients": await db.users.count_documents({"role": "client"}),
        "total_companies": await db.companies.count_documents({}),
        "approved_companies": await db.companies.count_documents({"status": "approved"}),
        "pending_companies": await db.companies.count_documents({"status": "pending"}),
        "rejected_companies": await db.companies.count_documents({"status": "rejected"}),
        "featured_companies": await db.companies.count_documents({"featured": True}),
        "total_cars": await db.cars.count_documents({}),
        "total_bookings": await db.bookings.count_documents({}),
        "total_reviews": await db.reviews.count_documents({}),
    }


@api.get("/admin/companies")
async def admin_list_companies(status: Optional[str] = None, user: dict = Depends(require_role("admin"))):
    q = {}
    if status:
        q["status"] = status
    companies = await db.companies.find(q, {"_id": 0}).sort("created_at", -1).to_list(500)
    return companies


@api.put("/admin/companies/{company_id}/status")
async def admin_update_company_status(
    company_id: str,
    status: str = Query(..., pattern="^(pending|approved|rejected)$"),
    user: dict = Depends(require_role("admin")),
):
    res = await db.companies.update_one({"id": company_id}, {"$set": {"status": status}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    return {"ok": True}


@api.put("/admin/companies/{company_id}/featured")
async def admin_toggle_featured(
    company_id: str,
    featured: bool = Query(...),
    user: dict = Depends(require_role("admin")),
):
    res = await db.companies.update_one({"id": company_id}, {"$set": {"featured": featured}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    return {"ok": True}


@api.get("/admin/users")
async def admin_list_users(role: Optional[str] = None, user: dict = Depends(require_role("admin"))):
    q = {}
    if role:
        q["role"] = role
    users = await db.users.find(q, {"_id": 0, "password_hash": 0}).sort("created_at", -1).to_list(1000)
    return users


@api.delete("/admin/users/{user_id}")
async def admin_delete_user(user_id: str, user: dict = Depends(require_role("admin"))):
    target = await db.users.find_one({"id": user_id})
    if not target:
        raise HTTPException(status_code=404, detail="Utilizator negăsit")
    if target["role"] == "admin":
        raise HTTPException(status_code=400, detail="Nu poți șterge un alt admin")
    await db.users.delete_one({"id": user_id})
    return {"ok": True}


@api.put("/admin/companies/{company_id}/plan")
async def admin_set_company_plan(
    company_id: str,
    plan: str = Query(..., pattern="^(basic|pro|business)$"),
    user: dict = Depends(require_role("admin")),
):
    res = await db.companies.update_one({"id": company_id}, {"$set": {"plan": plan}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    return {"ok": True, "plan": plan}


@api.delete("/admin/companies/{company_id}")
async def admin_delete_company(company_id: str, user: dict = Depends(require_role("admin"))):
    company = await db.companies.find_one({"id": company_id})
    if not company:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    # Cascade cleanup
    await db.cars.delete_many({"company_id": company_id})
    await db.bookings.delete_many({"company_id": company_id})
    await db.reviews.delete_many({"company_id": company_id})
    await db.wallet_transactions.delete_many({"company_id": company_id})
    await db.visits.delete_many({"company_id": company_id})
    owner_id = company.get("owner_id")
    if owner_id:
        await db.users.delete_one({"id": owner_id, "role": "company"})
    await db.companies.delete_one({"id": company_id})
    return {"ok": True}


# ===== Wallet (admin credits + company spends) =====
@api.post("/admin/companies/{company_id}/wallet")
async def admin_credit_wallet(
    company_id: str,
    amount: float = Query(..., gt=0),
    description: Optional[str] = "Admin credit",
    user: dict = Depends(require_role("admin")),
):
    company = await db.companies.find_one({"id": company_id}, {"_id": 0, "id": 1, "wallet_balance": 1})
    if not company:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    new_bal = float(company.get("wallet_balance") or 0) + amount
    await db.companies.update_one({"id": company_id}, {"$set": {"wallet_balance": new_bal}})
    await db.wallet_transactions.insert_one({
        "id": str(uuid.uuid4()),
        "company_id": company_id,
        "amount": amount,
        "type": "credit",
        "description": description or "Admin credit",
        "balance_after": new_bal,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    return {"ok": True, "balance": new_bal}


@api.get("/dashboard/wallet")
async def my_wallet(user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "wallet_balance": 1})
    txs = await db.wallet_transactions.find({"company_id": user["company_id"]}, {"_id": 0}).sort("created_at", -1).to_list(200)
    return {
        "balance": float(company.get("wallet_balance") or 0),
        "transactions": txs,
        "packages": BOOST_PACKAGES,
    }


@api.post("/dashboard/cars/{car_id}/boost")
async def boost_car(
    car_id: str,
    package: str = Query(..., pattern="^(7d|14d|30d)$"),
    user: dict = Depends(require_role("company")),
):
    pkg = BOOST_PACKAGES[package]
    car = await db.cars.find_one({"id": car_id})
    if not car or car["company_id"] != user["company_id"]:
        raise HTTPException(status_code=404, detail="Mașină negăsită")
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "wallet_balance": 1})
    bal = float(company.get("wallet_balance") or 0)
    if bal < pkg["cost"]:
        raise HTTPException(status_code=400, detail=f"Sold insuficient. Ai nevoie de {pkg['cost']} puncte, ai {int(bal)}.")
    # Compute new boost_until: extend existing if active, else now+days
    now = datetime.now(timezone.utc)
    current_until = None
    if car.get("boost_until"):
        try:
            current_until = datetime.fromisoformat(car["boost_until"])
        except Exception:
            current_until = None
    base = current_until if (current_until and current_until > now) else now
    new_until = base + timedelta(days=pkg["days"])
    new_bal = bal - pkg["cost"]
    await db.cars.update_one({"id": car_id}, {"$set": {"boost_until": new_until.isoformat()}})
    await db.companies.update_one({"id": user["company_id"]}, {"$set": {"wallet_balance": new_bal}})
    await db.wallet_transactions.insert_one({
        "id": str(uuid.uuid4()),
        "company_id": user["company_id"],
        "amount": -pkg["cost"],
        "type": "boost",
        "description": f"Boost {pkg['label']} · {car['brand']} {car['model']}",
        "car_id": car_id,
        "balance_after": new_bal,
        "created_at": now.isoformat(),
    })
    return {"ok": True, "balance": new_bal, "boost_until": new_until.isoformat()}


# ===== Bookings (client) =====
@api.post("/bookings", response_model=BookingOut)
async def create_booking(body: BookingIn, request: Request):
    car = await db.cars.find_one(
    {"$or": [{"id": body.car_id}, {"slug": body.car_id}]},
    {"_id": 0}
)
    if not car or not car.get("available", True):
        raise HTTPException(status_code=404, detail="Mașina nu este disponibilă")
    try:
        sd = date.fromisoformat(body.start_date[:10])
        ed = date.fromisoformat(body.end_date[:10])
    except ValueError:
        raise HTTPException(status_code=400, detail="Date invalide")
    if ed <= sd:
        raise HTTPException(status_code=400, detail="Data de retur trebuie să fie după preluare")
    days = (ed - sd).days
    rate = price_per_day_for_days(car, days)
    rental_total = round(days * rate, 2)

    # Add pickup/return location prices and insurance
    company = await db.companies.find_one({"id": car["company_id"]}, {"_id": 0, "pickup_locations": 1, "insurance_options": 1, "working_hours": 1, "after_hours_pickup_fee": 1, "after_hours_return_fee": 1})
    locations = (company or {}).get("pickup_locations") or []
    insurances = (company or {}).get("insurance_options") or []
    loc_map = {str(loc.get("id")): loc for loc in locations}
    ins_map = {str(i.get("id")): i for i in insurances}

    pickup_loc = loc_map.get(body.pickup_location_id) if body.pickup_location_id else None
    return_loc = loc_map.get(body.return_location_id) if body.return_location_id else None
    insurance = ins_map.get(body.insurance_id) if body.insurance_id else None

    pickup_price = float(pickup_loc.get("price") or 0) if pickup_loc else 0.0
    return_price = float(return_loc.get("price") or 0) if return_loc else 0.0
    insurance_price_per_day = float(insurance.get("price_per_day") or 0) if insurance else 0.0
    insurance_total = round(insurance_price_per_day * days, 2)

    # After-hours fees
    working_hours = (company or {}).get("working_hours") or None
    pickup_after_hours_fee = float((company or {}).get("after_hours_pickup_fee") or 0)
    return_after_hours_fee = float((company or {}).get("after_hours_return_fee") or 0)
    pickup_dt = _parse_dt(body.start_date)
    return_dt = _parse_dt(body.end_date)
    if body.pickup_time and pickup_dt:
        m = _hhmm_to_minutes(body.pickup_time)
        if m is not None:
            pickup_dt = pickup_dt.replace(hour=m // 60, minute=m % 60, second=0, microsecond=0)
    if body.return_time and return_dt:
        m = _hhmm_to_minutes(body.return_time)
        if m is not None:
            return_dt = return_dt.replace(hour=m // 60, minute=m % 60, second=0, microsecond=0)
    pickup_after_hours = _is_after_hours(pickup_dt, working_hours)
    return_after_hours = _is_after_hours(return_dt, working_hours)
    after_hours_pickup_total = pickup_after_hours_fee if pickup_after_hours else 0.0
    after_hours_return_total = return_after_hours_fee if return_after_hours else 0.0
    after_hours_total = round(after_hours_pickup_total + after_hours_return_total, 2)

    total = round(rental_total + pickup_price + return_price + insurance_total + after_hours_total, 2)

    user = await get_optional_user(request)
    booking_id = str(uuid.uuid4())
    doc = {
        "id": booking_id,
        "car_id": body.car_id,
        "company_id": car["company_id"],
        "client_id": user["id"] if user else None,
        "start_date": body.start_date,
        "end_date": body.end_date,
        "pickup_time": body.pickup_time,
        "return_time": body.return_time,
        "days": days,
        "rate_per_day": rate,
        "rental_total": rental_total,
        "pickup_location": pickup_loc,
        "return_location": return_loc,
        "pickup_price": pickup_price,
        "return_price": return_price,
        "insurance": insurance,
        "insurance_total": insurance_total,
        "pickup_after_hours": pickup_after_hours,
        "return_after_hours": return_after_hours,
        "after_hours_pickup_fee": after_hours_pickup_total,
        "after_hours_return_fee": after_hours_return_total,
        "after_hours_total": after_hours_total,
        "total_price": total,
        "full_name": body.full_name,
        "phone": body.phone,
        "email": body.email,
        "notes": body.notes,
        "status": "pending",
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.bookings.insert_one(doc)
    return BookingOut(**{k: v for k, v in doc.items() if k in BookingOut.model_fields})


@api.get("/bookings/me")
async def my_bookings(user: dict = Depends(get_current_user)):
    bookings = await db.bookings.find({"client_id": user["id"]}, {"_id": 0}).sort("created_at", -1).to_list(200)
    car_ids = list({b["car_id"] for b in bookings})
    cars = await db.cars.find({"id": {"$in": car_ids}}, {"_id": 0}).to_list(200)
    car_map = {c["id"]: c for c in cars}
    company_ids = list({c["company_id"] for c in cars})
    companies = await db.companies.find({"id": {"$in": company_ids}}, {"_id": 0, "id": 1, "name": 1, "slug": 1, "phone": 1}).to_list(200)
    company_map = {c["id"]: c for c in companies}
    for b in bookings:
        b["car"] = car_map.get(b["car_id"])
        if b["car"]:
            b["company"] = company_map.get(b["car"]["company_id"])
    return bookings


@api.put("/dashboard/bookings/{booking_id}/status")
async def update_booking_status(
    booking_id: str,
    status: str = Query(..., pattern="^(pending|confirmed|completed|cancelled)$"),
    user: dict = Depends(require_role("company")),
):
    res = await db.bookings.update_one(
        {"id": booking_id, "company_id": user["company_id"]},
        {"$set": {"status": status}},
    )
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Rezervare negăsită")
    return {"ok": True}


# ===== Upload =====
@api.post("/upload")
async def upload(file: UploadFile = File(...), user: dict = Depends(get_current_user)):
    ext = (file.filename.rsplit(".", 1)[-1] if "." in (file.filename or "") else "bin").lower()
    if ext not in ("jpg", "jpeg", "png", "webp", "gif"):
        raise HTTPException(status_code=400, detail="Doar imagini sunt permise")
    path = f"{APP_NAME}/uploads/{user['id']}/{uuid.uuid4()}.{ext}"
    data = await file.read()
    if len(data) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Fișier prea mare (max 10MB)")
    content_type = file.content_type or f"image/{ext}"
    result = put_object(path, data, content_type)
    await db.files.insert_one({
        "id": str(uuid.uuid4()),
        "owner_id": user["id"],
        "storage_path": result["path"],
        "original_filename": file.filename,
        "content_type": content_type,
        "size": result.get("size", len(data)),
        "is_deleted": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    return {
        "path": result["path"],
        "url": f"/api/files/{result['path']}",
    }


@api.get("/files/{path:path}")
async def download(path: str):
    record = await db.files.find_one({"storage_path": path, "is_deleted": False}, {"_id": 0})
    if not record:
        raise HTTPException(status_code=404, detail="Fișier negăsit")
    data, content_type = get_object(path)
    return FastAPIResponse(content=data, media_type=record.get("content_type", content_type))


# ===== Sitemap & SEO =====
SITE_DOMAIN = os.environ.get("SITE_DOMAIN", "https://fryrent.md")
STATIC_PUBLIC_ROUTES = [
    ("/", 1.0, "daily"),
    ("/cars", 0.9, "daily"),
    ("/companies", 0.9, "daily"),
    ("/pricing", 0.6, "weekly"),
    ("/about", 0.5, "monthly"),
    ("/blog", 0.6, "weekly"),
    ("/contact", 0.5, "monthly"),
    ("/faq", 0.5, "monthly"),
    ("/special-offer", 0.7, "weekly"),
    ("/login", 0.3, "yearly"),
    ("/register", 0.3, "yearly"),
    ("/privacy-policy", 0.2, "yearly"),
    ("/terms", 0.2, "yearly"),
    ("/cookie-policy", 0.2, "yearly"),
    ("/booking-policy", 0.2, "yearly"),
    ("/partner-policy", 0.2, "yearly"),
]


def _xml_url(loc: str, lastmod: Optional[str] = None, changefreq: str = "weekly", priority: float = 0.5) -> str:
    parts = [f"<url><loc>{loc}</loc>"]
    if lastmod:
        # YYYY-MM-DD slice from ISO datetime
        parts.append(f"<lastmod>{lastmod[:10]}</lastmod>")
    parts.append(f"<changefreq>{changefreq}</changefreq>")
    parts.append(f"<priority>{priority:.1f}</priority></url>")
    return "".join(parts)


@app.get("/sitemap.xml", include_in_schema=False)
async def sitemap_xml():
    """Dynamic XML sitemap including static pages, companies and cars.

    Auto-updates as soon as a company or car is added/approved.
    """
    domain = SITE_DOMAIN.rstrip("/")
    urls: list[str] = []

    # Static routes
    for path, prio, freq in STATIC_PUBLIC_ROUTES:
        urls.append(_xml_url(f"{domain}{path}", changefreq=freq, priority=prio))

    # Approved companies
    companies = await db.companies.find(
        {"status": "approved"},
        {"_id": 0, "slug": 1, "id": 1, "created_at": 1, "updated_at": 1, "name": 1},
    ).to_list(5000)
    for c in companies:
        slug = c.get("slug") or c.get("id")
        if not slug:
            continue
        lastmod = c.get("updated_at") or c.get("created_at")
        urls.append(_xml_url(f"{domain}/companies/{slug}", lastmod=lastmod, changefreq="weekly", priority=0.7))

    # Available cars
    cars = await db.cars.find(
        {"available": True},
        {"_id": 0, "slug": 1, "id": 1, "company_id": 1, "created_at": 1},
    ).to_list(20000)
    approved_company_ids = {c.get("id") for c in companies}
    for car in cars:
        if car.get("company_id") not in approved_company_ids:
            continue
        slug = car.get("slug") or car.get("id")
        if not slug:
            continue
        urls.append(_xml_url(f"{domain}/cars/{slug}", lastmod=car.get("created_at"), changefreq="weekly", priority=0.8))

    body = (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "\n".join(urls)
        + "\n</urlset>"
    )
    return FastAPIResponse(content=body, media_type="application/xml")


@app.get("/robots.txt", include_in_schema=False)
async def robots_txt():
    domain = SITE_DOMAIN.rstrip("/")
    body = (
        "User-agent: *\n"
        "Allow: /\n"
        "Disallow: /admin\n"
        "Disallow: /dashboard\n"
        "Disallow: /api\n"
        f"Sitemap: {domain}/sitemap.xml\n"
    )
    return FastAPIResponse(content=body, media_type="text/plain")


# Mirror at /api/sitemap.xml for clients that prefer the API prefix
@api.get("/sitemap.xml", include_in_schema=False)
async def sitemap_xml_api():
    return await sitemap_xml()


# ===== Holiday Pricing (Business plan only) =====
class HolidayPricingIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    start_date: str  # YYYY-MM-DD
    end_date: str    # YYYY-MM-DD
    car_id: Optional[str] = None  # None => applies to ALL company cars
    price_per_day: Optional[float] = None  # flat override
    pricing_tiers: Optional[PricingTiers] = None  # per-tier override
    description: Optional[str] = None


def _validate_dates(start_date: str, end_date: str) -> tuple[date, date]:
    try:
        sd = date.fromisoformat(start_date[:10])
        ed = date.fromisoformat(end_date[:10])
    except ValueError:
        raise HTTPException(status_code=400, detail="Date invalide")
    if ed < sd:
        raise HTTPException(status_code=400, detail="Data finală trebuie să fie după data de început")
    return sd, ed


async def _company_holiday_for_car(company_id: str, car_id: str, sd: date, ed: date) -> Optional[dict]:
    """Find the first holiday pricing rule that overlaps the requested period
    for the given car (specific rule wins over company-wide; latest start wins ties)."""
    rules = await db.holiday_pricing.find(
        {
            "company_id": company_id,
            "$or": [{"car_id": car_id}, {"car_id": None}],
        },
        {"_id": 0},
    ).to_list(500)
    best = None
    best_score = -1
    for r in rules:
        try:
            rs = date.fromisoformat(r["start_date"][:10])
            re_ = date.fromisoformat(r["end_date"][:10])
        except Exception:
            continue
        # Period must FULLY fall inside the holiday window for that pricing to apply
        if rs <= sd and ed <= re_:
            # Specific car rule beats global; among same kind pick latest start
            score = (2 if r.get("car_id") == car_id else 1) * 1_000_000 + int(rs.strftime("%Y%m%d"))
            if score > best_score:
                best_score = score
                best = r
    return best


def _holiday_rate(car: dict, holiday: dict, days: int) -> float:
    """Resolve price/day from a holiday pricing rule using same tiers as base car."""
    if not holiday:
        return float(car.get("price_per_day") or 0)
    tiers = holiday.get("pricing_tiers") or {}
    if isinstance(tiers, dict) and tiers:
        v = tiers.get(tier_for_days(days))
        if v is not None and v > 0:
            return float(v)
    flat = holiday.get("price_per_day")
    if flat is not None and float(flat) > 0:
        return float(flat)
    # Fall back to car's base
    return price_per_day_for_days(car, days)


@api.get("/dashboard/holiday-pricing")
async def list_holiday_pricing(user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1})
    if not company or (company.get("plan") or "basic") != "business":
        raise HTTPException(status_code=403, detail="Plan Business necesar")
    rules = await db.holiday_pricing.find(
        {"company_id": user["company_id"]}, {"_id": 0}
    ).sort("start_date", 1).to_list(500)
    return rules


@api.post("/dashboard/holiday-pricing")
async def create_holiday_pricing(body: HolidayPricingIn, user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1})
    if not company or (company.get("plan") or "basic") != "business":
        raise HTTPException(status_code=403, detail="Plan Business necesar")
    _validate_dates(body.start_date, body.end_date)
    if body.car_id:
        car = await db.cars.find_one({"id": body.car_id, "company_id": user["company_id"]}, {"_id": 0, "id": 1})
        if not car:
            raise HTTPException(status_code=404, detail="Mașină negăsită")
    if body.price_per_day is None and not body.pricing_tiers:
        raise HTTPException(status_code=400, detail="Specifică fie un preț/zi, fie tarife pe trepte")
    doc = {
        "id": str(uuid.uuid4()),
        "company_id": user["company_id"],
        "car_id": body.car_id,
        "name": body.name,
        "start_date": body.start_date[:10],
        "end_date": body.end_date[:10],
        "price_per_day": body.price_per_day,
        "pricing_tiers": body.pricing_tiers.model_dump() if body.pricing_tiers else None,
        "description": body.description,
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.holiday_pricing.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.put("/dashboard/holiday-pricing/{rule_id}")
async def update_holiday_pricing(rule_id: str, body: HolidayPricingIn, user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1})
    if not company or (company.get("plan") or "basic") != "business":
        raise HTTPException(status_code=403, detail="Plan Business necesar")
    rule = await db.holiday_pricing.find_one({"id": rule_id, "company_id": user["company_id"]})
    if not rule:
        raise HTTPException(status_code=404, detail="Regula negăsită")
    _validate_dates(body.start_date, body.end_date)
    if body.car_id:
        car = await db.cars.find_one({"id": body.car_id, "company_id": user["company_id"]}, {"_id": 0, "id": 1})
        if not car:
            raise HTTPException(status_code=404, detail="Mașină negăsită")
    update = {
        "name": body.name,
        "car_id": body.car_id,
        "start_date": body.start_date[:10],
        "end_date": body.end_date[:10],
        "price_per_day": body.price_per_day,
        "pricing_tiers": body.pricing_tiers.model_dump() if body.pricing_tiers else None,
        "description": body.description,
        "updated_at": datetime.now(timezone.utc).isoformat(),
    }
    await db.holiday_pricing.update_one({"id": rule_id}, {"$set": update})
    out = await db.holiday_pricing.find_one({"id": rule_id}, {"_id": 0})
    return out


@api.delete("/dashboard/holiday-pricing/{rule_id}")
async def delete_holiday_pricing(rule_id: str, user: dict = Depends(require_role("company"))):
    res = await db.holiday_pricing.delete_one({"id": rule_id, "company_id": user["company_id"]})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Regula negăsită")
    return {"ok": True}


# ===== Contract Generator (Business plan only) =====
class ContractTemplateIn(BaseModel):
    content: str
    name: Optional[str] = None


class ContractGenerateIn(BaseModel):
    """Variables to render into the template. Free-form: any {{var_name}} present in
    the template will be substituted from the supplied data map (str-cast)."""
    data: dict = Field(default_factory=dict)
    booking_id: Optional[str] = None
    car_id: Optional[str] = None


def _render_template(content: str, data: dict) -> str:
    """Replace all {{key}} occurrences in `content` with values from `data`."""
    rendered = content or ""
    for key, value in (data or {}).items():
        token = "{{" + str(key) + "}}"
        rendered = rendered.replace(token, "" if value is None else str(value))
    return rendered


def _extract_template_vars(content: str) -> list[str]:
    import re
    found = re.findall(r"\{\{\s*([a-zA-Z0-9_\.]+)\s*\}\}", content or "")
    # Preserve first occurrence order
    seen, result = set(), []
    for v in found:
        if v not in seen:
            seen.add(v)
            result.append(v)
    return result


async def _next_contract_number(company_id: str) -> str:
    """Generate a sequential contract number like FRY-2026-00001 scoped per company."""
    year = datetime.now(timezone.utc).year
    count = await db.contracts.count_documents({"company_id": company_id, "year": year})
    return f"FRY-{year}-{count + 1:05d}"


# ---- Company: read-only access to its own template ----
@api.get("/dashboard/contract-template")
async def get_my_contract_template(user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1, "name": 1})
    if not company or (company.get("plan") or "basic") != "business":
        raise HTTPException(status_code=403, detail="Plan Business necesar")
    tpl = await db.contract_templates.find_one({"company_id": user["company_id"]}, {"_id": 0})
    if not tpl:
        return {"company_id": user["company_id"], "content": "", "variables": [], "exists": False}
    tpl["variables"] = _extract_template_vars(tpl.get("content", ""))
    tpl["exists"] = True
    return tpl


# ---- Admin: full control of contract templates ----
@api.get("/admin/companies/{company_id}/contract-template")
async def admin_get_contract_template(company_id: str, user: dict = Depends(require_role("admin"))):
    tpl = await db.contract_templates.find_one({"company_id": company_id}, {"_id": 0})
    if not tpl:
        return {"company_id": company_id, "content": "", "variables": [], "exists": False}
    tpl["variables"] = _extract_template_vars(tpl.get("content", ""))
    tpl["exists"] = True
    return tpl


@api.put("/admin/companies/{company_id}/contract-template")
async def admin_set_contract_template(company_id: str, body: ContractTemplateIn, user: dict = Depends(require_role("admin"))):
    company = await db.companies.find_one({"id": company_id}, {"_id": 0, "id": 1})
    if not company:
        raise HTTPException(status_code=404, detail="Companie negăsită")
    now = datetime.now(timezone.utc).isoformat()
    existing = await db.contract_templates.find_one({"company_id": company_id}, {"_id": 0})
    doc = {
        "company_id": company_id,
        "content": body.content,
        "name": body.name,
        "updated_at": now,
        "updated_by": user["id"],
    }
    if existing:
        await db.contract_templates.update_one({"company_id": company_id}, {"$set": doc})
    else:
        doc["id"] = str(uuid.uuid4())
        doc["created_at"] = now
        await db.contract_templates.insert_one(doc)
    saved = await db.contract_templates.find_one({"company_id": company_id}, {"_id": 0})
    saved["variables"] = _extract_template_vars(saved.get("content", ""))
    return saved


@api.delete("/admin/companies/{company_id}/contract-template")
async def admin_delete_contract_template(company_id: str, user: dict = Depends(require_role("admin"))):
    res = await db.contract_templates.delete_one({"company_id": company_id})
    return {"ok": res.deleted_count > 0}


# ---- Company: list & generate contracts ----
@api.get("/dashboard/contracts")
async def list_my_contracts(user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1})
    if not company or (company.get("plan") or "basic") != "business":
        raise HTTPException(status_code=403, detail="Plan Business necesar")
    rows = await db.contracts.find(
        {"company_id": user["company_id"]},
        {"_id": 0, "rendered_html": 0},
    ).sort("created_at", -1).to_list(500)
    return rows


@api.get("/dashboard/contracts/{contract_id}")
async def get_my_contract(contract_id: str, user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0, "plan": 1, "name": 1})
    if not company or (company.get("plan") or "basic") != "business":
        raise HTTPException(status_code=403, detail="Plan Business necesar")
    row = await db.contracts.find_one({"id": contract_id, "company_id": user["company_id"]}, {"_id": 0})
    if not row:
        raise HTTPException(status_code=404, detail="Contract negăsit")
    return row


@api.post("/dashboard/contracts")
async def generate_contract(body: ContractGenerateIn, user: dict = Depends(require_role("company"))):
    company = await db.companies.find_one({"id": user["company_id"]}, {"_id": 0})
    if not company or (company.get("plan") or "basic") != "business":
        raise HTTPException(status_code=403, detail="Plan Business necesar")
    tpl = await db.contract_templates.find_one({"company_id": user["company_id"]}, {"_id": 0})
    if not tpl or not tpl.get("content"):
        raise HTTPException(status_code=400, detail="Template-ul de contract nu a fost configurat de administrator. Contactează echipa FRYRENT.")

    # Build the data map. Always-available auto vars:
    contract_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc)
    number = await _next_contract_number(user["company_id"])

    auto = {
        "contract_id": contract_id,
        "contract_number": number,
        "today": now.strftime("%d.%m.%Y"),
        "today_iso": now.strftime("%Y-%m-%d"),
        "company_name": company.get("name", ""),
        "company_phone": company.get("phone", ""),
        "company_address": company.get("address", ""),
        "company_email": company.get("email", ""),
        "company_city": company.get("city", ""),
    }
    # User-supplied data overrides auto for same keys
    merged = {**auto, **(body.data or {})}
    rendered = _render_template(tpl["content"], merged)

    doc = {
        "id": contract_id,
        "company_id": user["company_id"],
        "contract_number": number,
        "year": now.year,
        "template_version": tpl.get("updated_at"),
        "data": merged,
        "booking_id": body.booking_id,
        "car_id": body.car_id,
        "rendered_html": rendered,
        "created_at": now.isoformat(),
        "created_by": user["id"],
        "title": (body.data or {}).get("client_name") or (body.data or {}).get("title") or f"Contract #{number}",
    }
    await db.contracts.insert_one(doc)
    doc.pop("_id", None)
    return doc


@api.delete("/dashboard/contracts/{contract_id}")
async def delete_my_contract(contract_id: str, user: dict = Depends(require_role("company"))):
    res = await db.contracts.delete_one({"id": contract_id, "company_id": user["company_id"]})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Contract negăsit")
    return {"ok": True}


# ===== Health =====
@api.get("/")
async def root():
    return {"message": "FRYRENT Marketplace API", "status": "ok"}


# ===== Startup =====
@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.companies.create_index("slug", unique=True)
    await db.cars.create_index("company_id")
    await db.bookings.create_index("company_id")
    await db.bookings.create_index("client_id")
    await db.reviews.create_index([("company_id", 1), ("user_id", 1)])
    await db.contract_templates.create_index("company_id", unique=True)
    await db.contracts.create_index("company_id")
    await db.contracts.create_index("created_at")
    await db.holiday_pricing.create_index("company_id")
    await db.holiday_pricing.create_index([("company_id", 1), ("start_date", 1)])
    # Backfill: set status=approved + wallet_balance for legacy docs
    await db.companies.update_many({"status": {"$exists": False}}, {"$set": {"status": "approved"}})
    await db.companies.update_many({"wallet_balance": {"$exists": False}}, {"$set": {"wallet_balance": 0.0}})
    await db.companies.update_many({"plan": {"$exists": False}}, {"$set": {"plan": "basic"}})
    await db.cars.update_many(
        {"available": {"$exists": False}},
        {"$set": {"available": True}},
    )
    # Backfill car slugs for legacy docs
    cars_without_slug = await db.cars.find({"$or": [{"slug": {"$exists": False}}, {"slug": None}, {"slug": ""}]}, {"_id": 0, "id": 1, "brand": 1, "model": 1, "year": 1}).to_list(5000)
    for c in cars_without_slug:
        base_slug = car_slugify(c.get("brand", ""), c.get("model", ""), c.get("year", ""), c.get("id", ""))
        slug = base_slug
        n = 1
        while await db.cars.find_one({"slug": slug, "id": {"$ne": c["id"]}}):
            n += 1
            slug = f"{base_slug}-{n}"
        await db.cars.update_one({"id": c["id"]}, {"$set": {"slug": slug}})
    try:
        await db.cars.create_index("slug", unique=True, sparse=True)
    except Exception as e:
        logger.error(f"car slug index failed: {e}")
    try:
        init_storage()
        logger.info("Storage initialized")
    except Exception as e:
        logger.error(f"Storage init failed: {e}")
    try:
        await seed(db)
        logger.info("Seed complete")
    except Exception as e:
        logger.error(f"Seed failed: {e}")


@app.on_event("shutdown")
async def shutdown():
    client.close()


# ===== Mount =====
app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
