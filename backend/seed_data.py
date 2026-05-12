"""Seed demo data for the marketplace."""
import uuid
from datetime import datetime, timezone
from auth_utils import hash_password


DEMO_COMPANIES = [
    {
        "name": "Premium Auto Rent",
        "slug": "premium-auto-rent",
        "email": "premium@fryrent.md",
        "password": "company123",
        "phone": "+373 22 123 456",
        "address": "Str. Ștefan cel Mare 105, Chișinău",
        "city": "Chișinău",
        "description": "Lider pe piața de chirie auto din Moldova. Flotă premium, prețuri accesibile, service non-stop. Specialiști în chirii pe termen lung și scurt.",
        "logo_url": "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=400&fit=crop",
        "cover_url": "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1600&h=600&fit=crop",
        "featured": True,
        "rating": 4.9,
    },
    {
        "name": "City Drive Moldova",
        "slug": "city-drive-moldova",
        "email": "info@citydrive.md",
        "password": "company123",
        "phone": "+373 22 555 000",
        "address": "Bd. Dacia 47, Chișinău",
        "city": "Chișinău",
        "description": "Mașini moderne pentru oraș și călătorii. Echipă profesionistă, livrare la aeroport gratuită.",
        "logo_url": "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=400&fit=crop",
        "cover_url": "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&h=600&fit=crop",
        "featured": True,
        "rating": 4.7,
    },
    {
        "name": "Balti Motors",
        "slug": "balti-motors",
        "email": "contact@baltimotors.md",
        "password": "company123",
        "phone": "+373 231 88 99",
        "address": "Str. Independenței 12, Bălți",
        "city": "Bălți",
        "description": "Cea mai mare flotă din nordul Moldovei. Prețuri prietenoase, servicii rapide.",
        "logo_url": "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop",
        "cover_url": "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1600&h=600&fit=crop",
        "featured": False,
        "rating": 4.5,
    },
    {
        "name": "Eco Rent Auto",
        "slug": "eco-rent-auto",
        "email": "hello@ecorent.md",
        "password": "company123",
        "phone": "+373 22 777 888",
        "address": "Str. Ismail 84, Chișinău",
        "city": "Chișinău",
        "description": "Mașini hibrid și electrice. Călătorește verde, fără compromisuri.",
        "logo_url": "https://images.unsplash.com/photo-1611792006046-25fb01b1ed4e?w=400&h=400&fit=crop",
        "cover_url": "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1600&h=600&fit=crop",
        "featured": False,
        "rating": 4.8,
    },
    {
        "name": "Cahul Rent",
        "slug": "cahul-rent",
        "email": "rent@cahulrent.md",
        "password": "company123",
        "phone": "+373 299 22 33",
        "address": "Str. București 15, Cahul",
        "city": "Cahul",
        "description": "Servicii de chirie auto în sudul Moldovei. Mașini fiabile, condiții excelente.",
        "logo_url": "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?w=400&h=400&fit=crop",
        "cover_url": "https://images.unsplash.com/photo-1597007030739-6d2e7172ee2e?w=1600&h=600&fit=crop",
        "featured": False,
        "rating": 4.4,
    },
]


CAR_IMAGES = [
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1542362567-b07e54358753?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1606664922998-f180c91dde85?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?w=1200&h=800&fit=crop",
    "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=1200&h=800&fit=crop",
]


CARS = [
    ("Toyota", "Camry", 2023, 45, "automatic", "petrol", 5, "sedan"),
    ("BMW", "X5", 2024, 95, "automatic", "diesel", 5, "suv"),
    ("Mercedes-Benz", "C-Class", 2023, 75, "automatic", "petrol", 5, "sedan"),
    ("Volkswagen", "Golf", 2022, 35, "manual", "petrol", 5, "hatchback"),
    ("Audi", "A4", 2024, 80, "automatic", "diesel", 5, "sedan"),
    ("Skoda", "Octavia", 2023, 40, "manual", "diesel", 5, "sedan"),
    ("Tesla", "Model 3", 2024, 90, "automatic", "electric", 5, "sedan"),
    ("Hyundai", "Tucson", 2023, 55, "automatic", "petrol", 5, "suv"),
    ("Renault", "Clio", 2022, 28, "manual", "petrol", 5, "hatchback"),
    ("Ford", "Focus", 2023, 38, "manual", "petrol", 5, "hatchback"),
    ("Toyota", "RAV4 Hybrid", 2024, 70, "automatic", "hybrid", 5, "suv"),
    ("Mercedes-Benz", "Sprinter", 2022, 110, "manual", "diesel", 9, "van"),
    ("Kia", "Sportage", 2023, 50, "automatic", "petrol", 5, "suv"),
    ("Dacia", "Duster", 2022, 32, "manual", "diesel", 5, "suv"),
    ("Nissan", "Qashqai", 2023, 48, "automatic", "petrol", 5, "suv"),
]


async def seed(db):
    """Seed companies, cars, admin and a test client."""
    if await db.users.count_documents({}) > 0:
        return  # already seeded

    # Admin
    import os
    admin_email = os.environ.get("ADMIN_EMAIL", "admin@fryrent.md")
    admin_pwd = os.environ.get("ADMIN_PASSWORD", "admin123")
    await db.users.insert_one({
        "id": str(uuid.uuid4()),
        "email": admin_email.lower(),
        "password_hash": hash_password(admin_pwd),
        "name": "Administrator",
        "role": "admin",
        "company_id": None,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })

    # Test client
    await db.users.insert_one({
        "id": str(uuid.uuid4()),
        "email": "client@fryrent.md",
        "password_hash": hash_password("client123"),
        "name": "Ion Popescu",
        "phone": "+373 69 123 456",
        "role": "client",
        "company_id": None,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })

    # Companies + their owner users + cars
    car_idx = 0
    for i, c in enumerate(DEMO_COMPANIES):
        company_id = str(uuid.uuid4())
        owner_id = str(uuid.uuid4())

        await db.companies.insert_one({
            "id": company_id,
            "name": c["name"],
            "slug": c["slug"],
            "email": c["email"],
            "phone": c["phone"],
            "address": c["address"],
            "city": c["city"],
            "description": c["description"],
            "logo_url": c["logo_url"],
            "cover_url": c["cover_url"],
            "featured": c["featured"],
            "rating": c["rating"],
            "status": "approved",
            "wallet_balance": 500.0 if c["featured"] else 200.0,
            "owner_id": owner_id,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

        await db.users.insert_one({
            "id": owner_id,
            "email": c["email"].lower(),
            "password_hash": hash_password(c["password"]),
            "name": c["name"],
            "phone": c["phone"],
            "role": "company",
            "company_id": company_id,
            "created_at": datetime.now(timezone.utc).isoformat(),
        })

        # 3 cars per company
        for _ in range(3):
            if car_idx >= len(CARS):
                break
            brand, model, year, price, trans, fuel, seats, body = CARS[car_idx]
            img = CAR_IMAGES[car_idx % len(CAR_IMAGES)]
            car_id = str(uuid.uuid4())
            # build slug brand-model-year-shortId
            import re as _re
            _base = _re.sub(r"[^a-z0-9]+", "-", f"{brand} {model} {year}".lower()).strip("-")
            car_slug = f"{_base}-{car_id[:6]}"
            await db.cars.insert_one({
                "id": car_id,
                "slug": car_slug,
                "company_id": company_id,
                "brand": brand,
                "model": model,
                "year": year,
                "price_per_day": price,
                "pricing_tiers": {
                    "tier_1_2": price,
                    "tier_3_5": round(price * 0.92, 2),
                    "tier_6_20": round(price * 0.85, 2),
                    "tier_21_45": round(price * 0.75, 2),
                    "tier_46_plus": round(price * 0.65, 2),
                },
                "transmission": trans,
                "fuel": fuel,
                "seats": seats,
                "body_type": body,
                "images": [img],
                "description": f"{brand} {model} {year} - mașină în stare excelentă, întreținută regulat. {seats} locuri, {trans}, {fuel}. Ideală pentru călătorii în Moldova și nu numai.",
                "license_plate": f"C{1000+car_idx} MD",
                "available": True,
                "featured": car_idx < 6,
                "boost_until": None,
                "created_at": datetime.now(timezone.utc).isoformat(),
            })
            car_idx += 1
