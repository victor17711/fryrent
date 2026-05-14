import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../lib/api";
import {
  MapPin,
  Phone,
  Mail,
  BadgeCheck,
  Star,
  Car as CarIcon,
  Sparkles,
  ArrowUpRight,
  ChevronLeft,
  SlidersHorizontal,
  Search,
  X,
  RotateCcw,
  MessageCircle,
} from "lucide-react";
import CarCard from "../components/CarCard";
import CompanyReviews from "../components/CompanyReviews";
import { useTrack } from "../lib/track";
import { useSEO, breadcrumbLd, localBusinessLd, itemListLd } from "../lib/seo";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { useI18n } from "../context/I18nContext";

const BODY_LABELS = {
  sedan: { ro: "Sedan", en: "Sedan" },
  suv: { ro: "SUV", en: "SUV" },
  hatchback: { ro: "Hatchback", en: "Hatchback" },
  coupe: { ro: "Coupe", en: "Coupe" },
  wagon: { ro: "Universal", en: "Wagon" },
  minibus: { ro: "Minibus", en: "Minibus" },
  minivan: { ro: "Minivan", en: "Minivan" },
  pickup: { ro: "Pickup", en: "Pickup" },
  cabriolet: { ro: "Cabriolet", en: "Convertible" },
};

const FUEL_LABELS = {
  petrol: { ro: "Benzină", en: "Petrol" },
  diesel: { ro: "Diesel", en: "Diesel" },
  hybrid: { ro: "Hibrid", en: "Hybrid" },
  electric: { ro: "Electric", en: "Electric" },
};

const TRANS_LABELS = {
  manual: { ro: "Manual", en: "Manual" },
  automatic: { ro: "Automat", en: "Automatic" },
};

const SORT_LABELS = {
  default: { ro: "Implicit", en: "Default" },
  price_asc: { ro: "Preț crescător", en: "Price ascending" },
  price_desc: { ro: "Preț descrescător", en: "Price descending" },
  year_desc: { ro: "Cele mai noi", en: "Newest" },
  featured: { ro: "Recomandate", en: "Featured" },
};

export default function CompanyProfilePage() {
  const { id } = useParams();
  const { t, lang } = useI18n();

  const [company, setCompany] = useState(null);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const [search, setSearch] = useState("");
  const [bodyType, setBodyType] = useState("");
  const [transmission, setTransmission] = useState("");
  const [fuel, setFuel] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    setLoading(true);

    Promise.all([api.get(`/companies/${id}`), api.get(`/companies/${id}/cars`)])
      .then(([c, k]) => {
        setCompany(c.data);
        setCars(k.data);
      })
      .catch(() => setCompany(null))
      .finally(() => setLoading(false));
  }, [id]);

  // Track company profile visit (after company is loaded so we have a real id)
  useTrack("company", company?.id);

  // SEO
  const companyUrl = company ? `/companies/${company.slug || company.id}` : "/companies";
  useSEO({
    title: company
      ? lang === "en"
        ? `${company.name} — Car rental in ${company.city || "Moldova"}`
        : `${company.name} — Chirie auto în ${company.city || "Moldova"}`
      : lang === "en"
      ? "Company"
      : "Companie",
    description: company
      ? lang === "en"
        ? `${company.name}${company.city ? ` from ${company.city}` : ""}: ${cars.length}+ cars available for rent. ${company.description?.slice(0, 120) || "View fleet, prices and customer reviews."}`
        : `${company.name}${company.city ? ` din ${company.city}` : ""}: ${cars.length}+ mașini disponibile pentru închiriere. ${company.description?.slice(0, 120) || "Vezi flota, prețuri și recenzii clienți."}`
      : lang === "en"
      ? "Car rental company profile"
      : "Profil companie chirie auto",
    keywords: company
      ? lang === "en"
        ? `${company.name}, car rental ${company.city || "Moldova"}, ${company.name} Moldova`
        : `${company.name}, chirie auto ${company.city || "Moldova"}, ${company.name} Moldova`
      : undefined,
    path: companyUrl,
    image: company?.cover_url || company?.logo_url,
    ogType: "profile",
    noindex: !company,
    lang,
    jsonLd: company
      ? [
          breadcrumbLd([
            { name: lang === "en" ? "Home" : "Acasă", url: "/" },
            { name: lang === "en" ? "Companies" : "Companii", url: "/companies" },
            { name: company.name, url: companyUrl },
          ]),
          localBusinessLd({
            name: company.name,
            description: company.description,
            image: company.cover_url || company.logo_url,
            url: companyUrl,
            phone: company.phone,
            email: company.email,
            city: company.city,
            address: company.address,
            ratingValue: company.rating,
            reviewCount: company.review_count,
          }),
          itemListLd(
            cars.slice(0, 12).map((c) => ({
              name: `${c.brand} ${c.model} ${c.year}`,
              url: `/cars/${c.slug || c.id}`,
            }))
          ),
        ]
      : undefined,
  });

  useEffect(() => {
    if (mobileFiltersOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileFiltersOpen]);

  const filterOptions = useMemo(() => {
    return {
      bodyTypes: [...new Set(cars.map((c) => c.body_type).filter(Boolean))],
      transmissions: [...new Set(cars.map((c) => c.transmission).filter(Boolean))],
      fuels: [...new Set(cars.map((c) => c.fuel).filter(Boolean))],
    };
  }, [cars]);

  const filteredCars = useMemo(() => {
    let result = [...cars];

    if (search.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter((car) =>
        `${car.brand || ""} ${car.model || ""} ${car.year || ""}`
          .toLowerCase()
          .includes(q)
      );
    }

    if (bodyType) result = result.filter((car) => car.body_type === bodyType);
    if (transmission) result = result.filter((car) => car.transmission === transmission);
    if (fuel) result = result.filter((car) => car.fuel === fuel);

    if (maxPrice) {
      result = result.filter(
        (car) => Number(car.price_per_day || 0) <= Number(maxPrice)
      );
    }

    if (sortBy === "price_asc") {
      result.sort(
        (a, b) => Number(a.price_per_day || 0) - Number(b.price_per_day || 0)
      );
    }

    if (sortBy === "price_desc") {
      result.sort(
        (a, b) => Number(b.price_per_day || 0) - Number(a.price_per_day || 0)
      );
    }

    if (sortBy === "year_desc") {
      result.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
    }

    if (sortBy === "featured") {
      result.sort(
        (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured))
      );
    }

    return result;
  }, [cars, search, bodyType, transmission, fuel, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setBodyType("");
    setTransmission("");
    setFuel("");
    setMaxPrice("");
    setSortBy("default");
  };

  const closeMobileFilters = () => setMobileFiltersOpen(false);

  const filtersContent = (
    <FleetFilters
      lang={lang}
      search={search}
      setSearch={setSearch}
      bodyType={bodyType}
      setBodyType={setBodyType}
      transmission={transmission}
      setTransmission={setTransmission}
      fuel={fuel}
      setFuel={setFuel}
      maxPrice={maxPrice}
      setMaxPrice={setMaxPrice}
      sortBy={sortBy}
      setSortBy={setSortBy}
      options={filterOptions}
      resetFilters={resetFilters}
    />
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 px-4 py-20 text-center text-zinc-500">
        {t("common.loading")}
      </div>
    );
  }

  if (!company) {
    return (
      <div className="min-h-screen bg-zinc-50 px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-black">404</h1>
      </div>
    );
  }

  const cover =
    company.cover_url ||
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=1600&h=900&fit=crop";

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="company-profile-page">
      <section className="relative overflow-hidden bg-black pb-16">
        <div className="absolute inset-0">
          <img src={cover} alt="" className="h-full w-full object-cover opacity-95" />
        </div>

        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/85 to-black" />
        <div className="absolute -right-32 top-10 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-3 py-5 sm:px-6 md:px-10 lg:px-20 lg:py-10">
          <div className="mb-8 flex items-center justify-between gap-3">
            <Link
              to="/companies"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-bold text-white backdrop-blur transition hover:bg-lime-400 hover:text-black"
            >
              <ChevronLeft className="h-4 w-4" />
              {t("companies.title")}
            </Link>

            {company.featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-lime-400 px-3 py-2 text-[10px] font-black uppercase tracking-wider text-black">
                <BadgeCheck className="h-3.5 w-3.5" />
                {t("company.verified")}
              </span>
            )}
          </div>

          <div className="grid gap-7 lg:grid-cols-[340px_1fr] lg:items-end">
            <div className="relative">
              <div className="absolute -inset-2 rounded-[28px] bg-lime-400" />
              <div className="relative flex h-[190px] w-full items-center justify-center overflow-hidden rounded-[24px] bg-white p-6 shadow-2xl sm:h-[220px] lg:h-[260px]">
                {company.logo_url ? (
                  <img
                    src={company.logo_url}
                    alt={company.name}
                    className="max-h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-[20px] bg-zinc-100 font-display text-7xl font-black text-black">
                    {company.name?.charAt(0)}
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                {company.city && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">
                    <MapPin className="h-3.5 w-3.5 text-lime-400" />
                    {company.city}
                  </span>
                )}

                {company.rating > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-lime-400 px-3 py-1.5 text-xs font-black text-black">
                    <Star className="h-3.5 w-3.5 fill-black text-black" />
                    {company.rating}
                  </span>
                )}
              </div>

              <h1
                className="max-w-5xl font-display text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl"
                data-testid="company-name"
              >
                {company.name}
              </h1>

              {company.description && (
                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {company.description}
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-2 sm:gap-3">
                <StatChip
                  className="hidden sm:inline-flex"
                  icon={CarIcon}
                  label={cars.length}
                  sublabel={lang === "en" ? "Cars" : "Mașini"}
                />

                <StatChip
                  className="hidden sm:inline-flex"
                  icon={Star}
                  label={company.rating || "—"}
                  sublabel="Rating"
                  accent
                />

                <StatChip
                  className="hidden sm:inline-flex"
                  icon={Sparkles}
                  label={
                    company.featured
                      ? "Premium"
                      : lang === "en"
                      ? "Partner"
                      : "Partener"
                  }
                  sublabel="Status"
                />

                <MessengerButtons company={company} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1500px] px-3 py-6 sm:px-6 md:px-10 lg:px-20 lg:py-10">
        <div className="-mt-20 mb-8 grid gap-3 md:grid-cols-3">
          <ContactBento
            icon={Phone}
            label={t("common.phone")}
            value={company.phone}
            href={company.phone ? `tel:${company.phone}` : null}
          />
          <ContactBento
            icon={Mail}
            label={t("common.email")}
            value={company.email}
            href={company.email ? `mailto:${company.email}` : null}
          />
          <ContactBento
            icon={MapPin}
            label={t("common.address")}
            value={company.address}
          />
        </div>

        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="mt-3 font-display text-3xl font-black text-black md:text-4xl">
                {t("company.fleet")}{" "}
                <span className="text-zinc-300">·</span>{" "}
                <span className="text-lime-500">{filteredCars.length}</span>
              </h2>
            </div>

            <Button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="h-11 rounded-[12px] bg-black px-4 font-black text-white hover:bg-zinc-800 lg:hidden"
            >
              <SlidersHorizontal className="mr-2 h-4 w-4" />
              {lang === "en" ? "Filters" : "Filtre"}
            </Button>
          </div>

          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
            <aside className="hidden lg:block lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-sm">
                <div className="bg-black p-5 text-white">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-lime-400">
                      <SlidersHorizontal className="h-5 w-5 text-black" />
                    </div>

                    <div>
                      <h2 className="font-display text-lg font-black">
                        {lang === "en" ? "Filters" : "Filtre"}
                      </h2>
                      <p className="text-xs text-zinc-400">
                        {lang === "en" ? "Company fleet" : "Flota companiei"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5">{filtersContent}</div>
              </div>
            </aside>

            <div>
              {filteredCars.length === 0 ? (
                <div className="rounded-[24px] border border-dashed border-zinc-300 bg-white p-12 text-center text-zinc-500">
                  {lang === "en"
                    ? "No cars match these filters."
                    : "Nu sunt mașini după aceste filtre."}
                </div>
              ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredCars.map((c) => (
                    <CarCard key={c.id} car={{ ...c, company }} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="mb-12 overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-sm">
          <div className="relative overflow-hidden bg-black px-5 py-6 text-white sm:px-7">
            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-lime-400/20 blur-3xl" />
            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-black">
                  <Star className="h-3.5 w-3.5 fill-black text-black" />
                  {lang === "en" ? "Reviews" : "Recenzii"}
                </span>
                <h2 className="mt-3 font-display text-2xl font-black sm:text-3xl">
                  {lang === "en" ? "What customers say" : "Ce spun clienții"}
                </h2>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {lang === "en"
                    ? "Here you can see experiences from customers who worked with this company."
                    : "Aici poți vedea experiențele clienților care au colaborat cu această companie."}
                </p>
              </div>

              <div className="flex w-full items-center justify-between rounded-[18px] border border-white/10 bg-white/10 px-4 py-3 backdrop-blur sm:w-auto sm:min-w-[170px]">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                    Rating
                  </p>
                  <p className="font-display text-2xl font-black text-lime-400">
                    {company.rating || "—"}
                  </p>
                </div>
                <Star className="h-6 w-6 fill-lime-400 text-lime-400" />
              </div>
            </div>
          </div>

          <div className="p-3 sm:p-5">
            <CompanyReviews companyId={company.id} slug={company.slug} />
          </div>
        </section>
      </main>

      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-[9999] lg:hidden" data-testid="mobile-filter-sheet">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={closeMobileFilters}
          />

          <div className="absolute bottom-0 left-0 right-0 z-[10000] max-h-[88vh] overflow-hidden rounded-t-[28px] bg-white shadow-2xl animate-in slide-in-from-bottom duration-300">
            <div className="sticky top-0 z-[10001] flex items-center justify-between rounded-t-[28px] border-b border-zinc-100 bg-white px-5 py-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-lime-400">
                  <SlidersHorizontal className="h-5 w-5 text-black" />
                </div>

                <div>
                  <h2 className="font-display text-lg font-black">
                    {lang === "en" ? "Filters" : "Filtre"}
                  </h2>
                  <p className="text-xs text-zinc-500">
                    {lang === "en" ? "Company fleet" : "Flota companiei"}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeMobileFilters}
                className="relative z-[10002] flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-zinc-800 shadow-sm transition hover:bg-zinc-200"
                data-testid="mobile-filter-close-btn"
                aria-label={lang === "en" ? "Close filters" : "Închide filtrele"}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[calc(88vh-80px)] overflow-y-auto p-5">
              {filtersContent}

              <Button
                type="button"
                onClick={closeMobileFilters}
                className="mt-5 h-8 w-full rounded-[12px] bg-lime-400 py-6 text-base font-black text-black hover:bg-lime-500"
              >
                {lang === "en" ? "Apply filters" : "Aplică filtrele"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function FleetFilters({
  lang,
  search,
  setSearch,
  bodyType,
  setBodyType,
  transmission,
  setTransmission,
  fuel,
  setFuel,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
  options,
  resetFilters,
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
          {lang === "en" ? "Search" : "Caută"}
        </Label>

        <div className="relative rounded-[12px] border border-zinc-200 bg-white transition focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-lime-100">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="BMW, Audi, 2024..."
            className="h-12 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
          />
        </div>
      </div>

      <FilterSelect
        lang={lang}
        label={lang === "en" ? "Body type" : "Caroserie"}
        value={bodyType}
        onChange={setBodyType}
        options={options.bodyTypes}
        labelMap={BODY_LABELS}
        placeholder={lang === "en" ? "All" : "Toate"}
      />

      <FilterSelect
        lang={lang}
        label={lang === "en" ? "Transmission" : "Transmisie"}
        value={transmission}
        onChange={setTransmission}
        options={options.transmissions}
        labelMap={TRANS_LABELS}
        placeholder={lang === "en" ? "Any" : "Oricare"}
      />

      <FilterSelect
        lang={lang}
        label={lang === "en" ? "Fuel" : "Combustibil"}
        value={fuel}
        onChange={setFuel}
        options={options.fuels}
        labelMap={FUEL_LABELS}
        placeholder={lang === "en" ? "Any" : "Oricare"}
      />

      <div>
        <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
          {lang === "en" ? "Max price / day" : "Preț maxim / zi"}
        </Label>

        <Input
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          placeholder="100"
          className="h-12 rounded-[12px] border-zinc-200 bg-white font-semibold focus-visible:ring-lime-100"
        />
      </div>

      <FilterSelect
        lang={lang}
        label={lang === "en" ? "Sort by" : "Sortare"}
        value={sortBy}
        onChange={setSortBy}
        options={["default", "price_asc", "price_desc", "year_desc", "featured"]}
        labelMap={SORT_LABELS}
        placeholder={lang === "en" ? "Default" : "Implicit"}
        allowDefaultValue
      />

      <Button
        type="button"
        onClick={resetFilters}
        variant="outline"
        className="h-12 w-full rounded-[12px] border-2 border-black font-black"
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        {lang === "en" ? "Reset" : "Resetează"}
      </Button>
    </div>
  );
}

function FilterSelect({
  lang,
  label,
  value,
  onChange,
  options,
  labelMap,
  placeholder,
  allowDefaultValue = false,
}) {
  const l = lang === "en" ? "en" : "ro";

  return (
    <div>
      <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
        {label}
      </Label>

      <Select
        value={value || "__all"}
        onValueChange={(v) => {
          if (v === "__all") onChange(allowDefaultValue ? "default" : "");
          else onChange(v);
        }}
      >
        <SelectTrigger className="h-12 rounded-[12px] border-zinc-200 bg-white font-semibold focus:ring-lime-100">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent className="z-[10003]">
          {!allowDefaultValue && <SelectItem value="__all">{placeholder}</SelectItem>}

          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {labelMap?.[o]?.[l] || labelMap?.[o] || o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

function MessengerButtons({ company }) {
  if (!company.whatsapp && !company.telegram && !company.viber) return null;

  return (
    <div className="flex w-full flex-wrap gap-2 sm:w-auto">
      {company.whatsapp && (
        <a
          href={`https://wa.me/${(company.whatsapp || "").replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-[16px] border border-white/15 bg-white/10 px-3 py-3 text-xs font-black text-white backdrop-blur transition hover:bg-lime-400 hover:text-black sm:flex-none sm:px-4"
        >
          <WhatsAppIcon className="h-4 w-4" />
          WhatsApp
        </a>
      )}

      {company.telegram && (
        <a
          href={`https://t.me/${(company.telegram || "").replace(/^@/, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-[16px] border border-white/15 bg-white/10 px-3 py-3 text-xs font-black text-white backdrop-blur transition hover:bg-lime-400 hover:text-black sm:flex-none sm:px-4"
        >
          <TelegramIcon className="h-4 w-4" />
          Telegram
        </a>
      )}

      {company.viber && (
        <a
          href={`viber://chat?number=${encodeURIComponent(company.viber)}`}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-[16px] border border-white/15 bg-white/10 px-3 py-3 text-xs font-black text-white backdrop-blur transition hover:bg-lime-400 hover:text-black sm:flex-none sm:px-4"
        >
          <ViberIcon className="h-4 w-4" />
          Viber
        </a>
      )}
    </div>
  );
}

function StatChip({
  icon: Icon,
  label,
  sublabel,
  accent,
  className = "",
}) {
  return (
    <div
      className={`inline-flex min-w-0 flex-1 items-center gap-2 rounded-[16px] px-3 py-3 sm:flex-none sm:gap-3 sm:px-4 ${
        accent
          ? "bg-lime-400 text-black"
          : "border border-white/15 bg-white/10 text-white backdrop-blur"
      } ${className}`}
    >
      <Icon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />

      <div className="min-w-0">
        <p className="font-display text-lg font-black leading-none sm:text-xl">
          {label}
        </p>

        <p className="mt-1 truncate text-[9px] uppercase tracking-wider opacity-80 sm:text-[10px]">
          {sublabel}
        </p>
      </div>
    </div>
  );
}

function ContactBento({ icon: Icon, label, value, href }) {
  const Inner = (
    <div className="group relative h-full overflow-hidden rounded-[22px] border border-black/5 bg-white p-5 shadow-lg shadow-black/5 transition hover:border-lime-400">
      <div className="relative flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] bg-lime-100">
          <Icon className="h-5 w-5 text-lime-700" />
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-black uppercase tracking-wider text-zinc-400">
            {label}
          </p>
          <p className="mt-1 break-words text-sm font-black text-black group-hover:text-lime-700 sm:text-base">
            {value || "—"}
          </p>
        </div>
      </div>
    </div>
  );

  return href ? <a href={href}>{Inner}</a> : Inner;
}

function WhatsAppIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.02 0C5.48 0 .16 5.32.16 11.86c0 2.09.55 4.13 1.59 5.93L0 24l6.36-1.67a11.86 11.86 0 0 0 5.66 1.44h.01c6.54 0 11.86-5.32 11.86-11.86 0-3.17-1.23-6.15-3.47-8.39ZM12.03 21.76h-.01a9.84 9.84 0 0 1-5.02-1.37l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.83 9.83 0 0 1-1.51-5.26c0-5.44 4.43-9.87 9.88-9.87a9.8 9.8 0 0 1 6.98 2.9 9.8 9.8 0 0 1 2.89 6.98c0 5.44-4.43 9.87-9.85 9.87Zm5.41-7.39c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.09 3.19 5.07 4.48.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.12-.27-.2-.57-.35Z" />
    </svg>
  );
}

function TelegramIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24Zm5.56 8.18c-.18 1.9-.96 6.51-1.36 8.63-.17.9-.5 1.2-.82 1.23-.7.06-1.23-.46-1.9-.9-1.06-.69-1.65-1.12-2.68-1.8-1.18-.78-.42-1.21.26-1.91.18-.18 3.25-2.98 3.31-3.23.01-.03.01-.15-.06-.21-.07-.06-.17-.04-.25-.02-.11.02-1.79 1.14-5.06 3.34-.48.33-.91.49-1.3.48-.43-.01-1.25-.24-1.87-.44-.75-.24-1.35-.37-1.3-.79.03-.22.33-.44.89-.66 3.5-1.52 5.83-2.53 7-3.02 3.33-1.39 4.02-1.63 4.48-1.64.1 0 .32.02.47.14.12.1.15.23.17.33.02.09.04.31.02.47Z" />
    </svg>
  );
}

function ViberIcon({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.4 0C9.47.03 5.33.34 3.01 2.47 1.29 4.18.69 6.7.62 9.82c-.07 3.11-.15 8.95 5.48 10.54v2.41s-.04.98.61 1.18c.78.24 1.24-.5 1.98-1.3.41-.44.97-1.08 1.4-1.58 3.85.32 6.81-.42 7.15-.53.78-.25 5.18-.82 5.9-6.66.74-6.02-.36-9.83-2.33-11.55C20.2 1.78 17.82.04 12.47.02c0 0-.63-.04-1.47-.02h.4Zm.34 4.17c2.45-.09 4.52.63 6.15 2.24 1.65 1.62 2.48 3.8 2.5 6.39a.43.43 0 0 1-.43.44h-.01a.43.43 0 0 1-.43-.43c-.02-2.37-.77-4.29-2.24-5.74-1.47-1.45-3.3-2.09-5.53-2.05a.43.43 0 0 1-.44-.42.43.43 0 0 1 .42-.44Zm.06 1.67c1.61-.02 3.04.59 4.22 1.77 1.18 1.17 1.79 2.57 1.8 4.14a.43.43 0 0 1-.43.44.43.43 0 0 1-.43-.43c-.01-1.34-.51-2.49-1.53-3.5-1.03-1.03-2.22-1.54-3.62-1.55a.43.43 0 0 1-.44-.43.43.43 0 0 1 .43-.43Zm.11 1.71c.93.08 1.67.38 2.22.94.55.55.84 1.28.85 2.14a.43.43 0 0 1-.43.43h-.01a.43.43 0 0 1-.43-.43c-.01-.67-.21-1.19-.61-1.59-.4-.4-.91-.61-1.62-.63a.43.43 0 0 1-.42-.44.43.43 0 0 1 .45-.42Zm-3.99 1.16c.29-.07.57.02.81.21.29.22.68.84.88 1.13.2.29.3.53.28.79-.01.17-.07.33-.23.53l-.21.25c-.07.08-.07.17-.03.29.18.47.6 1.11 1.13 1.71.53.6 1.31 1.22 1.78 1.43.18.08.27.06.35-.03l.23-.23c.18-.17.34-.23.51-.24.26-.02.51.07.8.27.3.2.91.59 1.15.85.21.24.3.52.23.81-.04.16-.1.27-.2.41-.31.43-.7.77-1.04 1-.3.2-.6.3-.9.32-.25.01-.55-.06-.93-.23-.7-.31-1.85-1.16-2.86-2.3-1.01-1.14-1.78-2.42-2.03-3.15-.07-.19-.09-.37-.07-.55.03-.3.13-.61.34-.93.25-.37.63-.77 1.08-1.08.15-.1.26-.16.43-.18Z" />
    </svg>
  );
}