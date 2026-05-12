import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Search,
  SlidersHorizontal,
  X,
  Car,
  Sparkles,
  BadgeCheck,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import api from "../lib/api";
import CarCard from "../components/CarCard";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Label } from "../components/ui/label";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd, itemListLd } from "../lib/seo";

const CARS_PER_PAGE = 12;

const FUEL_LABELS_RO = {
  petrol: "Benzină",
  diesel: "Diesel",
  hybrid: "Hibrid",
  electric: "Electric",
};

const FUEL_LABELS_EN = {
  petrol: "Petrol",
  diesel: "Diesel",
  hybrid: "Hybrid",
  electric: "Electric",
};

const TRANS_RO = {
  manual: "Manual",
  automatic: "Automat",
};

const TRANS_EN = {
  manual: "Manual",
  automatic: "Automatic",
};

export default function CarsPage() {
  const [params, setParams] = useSearchParams();
  const { t, lang } = useI18n();

  const FUEL_LABELS = lang === "en" ? FUEL_LABELS_EN : FUEL_LABELS_RO;
  const TRANS = lang === "en" ? TRANS_EN : TRANS_RO;

  const [cars, setCars] = useState([]);
  const [totalCars, setTotalCars] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const [options, setOptions] = useState({
    brands: [],
    body_types: [],
    transmissions: [],
    fuels: [],
  });

  const [search, setSearch] = useState(params.get("search") || "");
  const [brand, setBrand] = useState(params.get("brand") || "");
  const [transmission, setTransmission] = useState(
    params.get("transmission") || ""
  );
  const [fuel, setFuel] = useState(params.get("fuel") || "");
  const [bodyType, setBodyType] = useState(params.get("body_type") || "");
  const [maxPrice, setMaxPrice] = useState(params.get("max_price") || "");

  const paginatedCars = cars;

  useSEO({
    title:
      lang === "en"
        ? "All rental cars in Moldova — compare and book"
        : "Toate mașinile de închiriat în Moldova — compară și rezervă",
    description:
      lang === "en"
        ? "Browse all available rental cars in Moldova. Filter by brand, transmission, fuel and price. Real-time availability, verified companies, secure online reservation."
        : "Vezi toate mașinile disponibile pentru închiriere în Moldova. Filtrează după marcă, transmisie, combustibil și preț. Disponibilitate în timp real, companii verificate.",
    keywords:
      "mașini de închiriat Moldova, catalog auto chirie, compară mașini Moldova, rent a car catalog",
    path: "/cars",
    lang,
    jsonLd: [
      breadcrumbLd([
        { name: "Acasă", url: "/" },
        { name: lang === "en" ? "Cars" : "Mașini", url: "/cars" },
      ]),
      itemListLd(
        paginatedCars.slice(0, 20).map((c) => ({
          name: `${c.brand} ${c.model} ${c.year}`,
          url: `/cars/${c.slug || c.id}`,
        }))
      ),
    ],
  });

  useEffect(() => {
    api
      .get("/cars/filters/options")
      .then((r) => setOptions(r.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);

    const q = { page: currentPage, page_size: CARS_PER_PAGE };

    if (search) q.search = search;
    if (brand) q.brand = brand;
    if (transmission) q.transmission = transmission;
    if (fuel) q.fuel = fuel;
    if (bodyType) q.body_type = bodyType;
    if (maxPrice) q.max_price = maxPrice;

    api
      .get("/cars", { params: q })
      .then((r) => {
        const data = r.data;
        if (Array.isArray(data)) {
          // Legacy response shape (just in case)
          setCars(data);
          setTotalCars(data.length);
          setTotalPages(1);
        } else {
          setCars(data.items || []);
          setTotalCars(data.total || 0);
          setTotalPages(data.total_pages || 1);
        }
      })
      .catch(() => {
        setCars([]);
        setTotalCars(0);
        setTotalPages(1);
      })
      .finally(() => setLoading(false));
  }, [search, brand, transmission, fuel, bodyType, maxPrice, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, brand, transmission, fuel, bodyType, maxPrice]);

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

  const reset = () => {
    setSearch("");
    setBrand("");
    setTransmission("");
    setFuel("");
    setBodyType("");
    setMaxPrice("");
    setCurrentPage(1);
    setParams({});
  };

  const closeMobileFilters = () => {
    setMobileFiltersOpen(false);
  };

  const goToPage = (page) => {
  const nextPage = Math.min(Math.max(page, 1), totalPages);

  setCurrentPage(nextPage);

  setTimeout(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, 0);
};

  const filtersContent = (
    <FiltersContent
      t={t}
      search={search}
      setSearch={setSearch}
      brand={brand}
      setBrand={setBrand}
      transmission={transmission}
      setTransmission={setTransmission}
      fuel={fuel}
      setFuel={setFuel}
      bodyType={bodyType}
      setBodyType={setBodyType}
      maxPrice={maxPrice}
      setMaxPrice={setMaxPrice}
      options={options}
      TRANS={TRANS}
      FUEL_LABELS={FUEL_LABELS}
      reset={reset}
    />
  );

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="cars-page">
      <div className="mx-auto max-w-[1500px] px-2 py-10 md:px-10 md:py-10 lg:px-20">
        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-[28px] bg-black p-6 text-white md:p-10">
          <div className="absolute inset-0 bg-gradient-to-br from-lime-400/25 via-transparent to-transparent" />
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
                <Sparkles className="h-3.5 w-3.5" />
                {t("cars.eyebrow")}
              </span>

              <h1 className="mt-4 font-display text-4xl font-black leading-tight md:text-6xl">
                {t("cars.title")}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 md:text-base">
                {lang === "en"
                  ? "Browse available vehicles, compare offers and find the perfect rental car for your trip."
                  : "Explorează mașinile disponibile, compară ofertele și găsește automobilul potrivit pentru călătoria ta."}
              </p>

              <div className="mt-6 hidden max-w-2xl gap-3 lg:grid sm:grid-cols-3">
                <div className="rounded-[16px] bg-white/10 p-4 backdrop-blur">
                  <Car className="h-5 w-5 text-lime-400" />
                  <p className="mt-2 text-xl font-black text-white">
                    {totalCars}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {lang === "en" ? "Available cars" : "Mașini disponibile"}
                  </p>
                </div>

                <div className="rounded-[16px] bg-white/10 p-4 backdrop-blur">
                  <BadgeCheck className="h-5 w-5 text-lime-400" />
                  <p className="mt-2 text-xl font-black text-white">
                    {options.brands?.length || 0}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {lang === "en" ? "Brands" : "Branduri"}
                  </p>
                </div>

                <div className="rounded-[16px] bg-white/10 p-4 backdrop-blur">
                  <SlidersHorizontal className="h-5 w-5 text-lime-400" />
                  <p className="mt-2 text-xl font-black text-white">24/7</p>
                  <p className="text-xs text-zinc-400">
                    {lang === "en" ? "Online search" : "Căutare online"}
                  </p>
                </div>
              </div>
            </div>

            <div className="hidden rounded-[22px] border border-white/10 bg-white p-5 text-black shadow-2xl lg:block">
              <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-lime-400">
                <Search className="h-6 w-6 text-black" />
              </div>

              <h3 className="mt-4 font-display text-2xl font-black">
                {lang === "en" ? "Find your car" : "Găsește mașina"}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {lang === "en"
                  ? "Use filters to narrow down the perfect vehicle."
                  : "Folosește filtrele pentru a găsi rapid mașina potrivită."}
              </p>

              <div className="relative mt-5 rounded-[12px] border border-zinc-200 bg-zinc-50 transition focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-lime-100">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("cars.filter.searchPlaceholder")}
                  className="h-12 border-0 bg-transparent pl-10 pr-3 shadow-none focus-visible:ring-0"
                  data-testid="hero-search-input"
                />
              </div>

              <Button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="mt-3 h-12 w-full rounded-[12px] bg-black font-black text-white hover:bg-zinc-800 lg:hidden"
                data-testid="mobile-filter-open-btn"
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                {t("cars.filters")}
              </Button>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          {/* Desktop filters */}
          <aside
            className="hidden lg:sticky lg:top-28 lg:block lg:self-start"
            data-testid="filters-sidebar"
          >
            <div className="overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-sm">
              <div className="bg-black p-5 text-white">
                <div className="flex items-center gap-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-lime-400">
                    <SlidersHorizontal className="h-5 w-5 text-black" />
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-black">
                      {t("cars.filters")}
                    </h2>
                    <p className="text-xs text-zinc-400">
                      {lang === "en" ? "Refine results" : "Filtrează rezultatele"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-5">{filtersContent}</div>
            </div>
          </aside>

          <main>
            <div className="mb-5 flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-black">
                  {lang === "en" ? "Available vehicles" : "Mașini disponibile"}
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  {loading
                    ? lang === "en"
                      ? "Loading cars..."
                      : "Se încarcă mașinile..."
                    : lang === "en"
                    ? `Showing ${paginatedCars.length} of ${totalCars} cars`
                    : `Se afișează ${paginatedCars.length} din ${totalCars} mașini`}
                </p>
              </div>

              <Button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                className="h-11 w-fit rounded-[12px] bg-black px-4 font-black text-white hover:bg-zinc-800 lg:hidden"
                data-testid="mobile-filter-open-btn-secondary"
              >
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                {t("cars.filters")}
              </Button>
            </div>

            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="aspect-[16/14] animate-pulse rounded-[22px] bg-white shadow-sm"
                  />
                ))}
              </div>
            ) : cars.length === 0 ? (
              <div className="rounded-[24px] border border-dashed border-zinc-300 bg-white p-10 text-center shadow-sm md:p-16">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[16px] bg-lime-100">
                  <Search className="h-7 w-7 text-lime-600" />
                </div>

                <p className="mt-4 font-display text-xl font-black">
                  {t("cars.empty.title")}
                </p>

                <p className="mt-2 text-sm text-zinc-500">
                  {t("cars.empty.desc")}
                </p>

                <Button
                  onClick={reset}
                  className="mt-5 rounded-[12px] bg-lime-400 px-6 py-5 font-black text-black hover:bg-lime-500"
                >
                  {t("cars.filter.reset")}
                </Button>
              </div>
            ) : (
              <>
                <div
  className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
  data-testid="cars-grid"
>
  {paginatedCars.map((c) => (
    <CarCard key={c.id} car={c} />
  ))}
</div>

                {totalPages > 1 && (
                  <Pagination
                    lang={lang}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    goToPage={goToPage}
                  />
                )}
              </>
            )}
          </main>
        </div>

        {/* Mobile filter bottom sheet */}
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-[999] lg:hidden"
            data-testid="mobile-filter-sheet"
          >
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={closeMobileFilters}
            />

            <div className="absolute bottom-0 left-0 right-0 max-h-[88vh] overflow-hidden rounded-t-[28px] bg-white shadow-2xl animate-in slide-in-from-bottom duration-300">
              <div className="sticky top-0 z-10 flex items-center justify-between rounded-t-[28px] border-b border-zinc-100 bg-white px-5 py-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-lime-400">
                    <SlidersHorizontal className="h-5 w-5 text-black" />
                  </div>

                  <div>
                    <h2 className="font-display text-lg font-black">
                      {t("cars.filters")}
                    </h2>
                    <p className="text-xs text-zinc-500">
                      {lang === "en" ? "Refine results" : "Filtrează rezultatele"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={closeMobileFilters}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                  data-testid="mobile-filter-close-btn"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="max-h-[calc(88vh-80px)] overflow-y-auto p-5">
                {filtersContent}

                <Button
                  type="button"
                  onClick={closeMobileFilters}
                  className="mt-5 h-13 w-full rounded-[12px] bg-lime-400 py-6 text-base font-black text-black hover:bg-lime-500"
                  data-testid="mobile-filter-apply-btn"
                >
                  {lang === "en" ? "Apply filters" : "Aplică filtrele"}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Pagination({ currentPage, totalPages, goToPage }) {
  const getPages = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible + 2) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    pages.push(1);

    let start = Math.max(2, currentPage - 1);
    let end = Math.min(totalPages - 1, currentPage + 1);

    if (currentPage <= 3) {
      start = 2;
      end = 4;
    }

    if (currentPage >= totalPages - 2) {
      start = totalPages - 3;
      end = totalPages - 1;
    }

    if (start > 2) pages.push("...");

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    if (end < totalPages - 1) pages.push("...");

    pages.push(totalPages);

    return pages;
  };

  return (
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        disabled={currentPage === 1}
        onClick={() => goToPage(currentPage - 1)}
        className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-black text-lg font-black text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        &lt;
      </button>

      {getPages().map((page, index) =>
        page === "..." ? (
          <span
            key={`dots-${index}`}
            className="flex h-11 w-8 items-center justify-center text-sm font-black text-zinc-400"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            type="button"
            onClick={() => goToPage(page)}
            className={`flex h-11 w-11 items-center justify-center rounded-[12px] text-sm font-black transition ${
              currentPage === page
                ? "bg-lime-400 text-black shadow-sm"
                : "bg-white text-black shadow-sm hover:bg-zinc-100"
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        type="button"
        disabled={currentPage === totalPages}
        onClick={() => goToPage(currentPage + 1)}
        className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-black text-lg font-black text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-40"
      >
        &gt;
      </button>
    </div>
  );
}

function FiltersContent({
  t,
  search,
  setSearch,
  brand,
  setBrand,
  transmission,
  setTransmission,
  fuel,
  setFuel,
  bodyType,
  setBodyType,
  maxPrice,
  setMaxPrice,
  options,
  TRANS,
  FUEL_LABELS,
  reset,
}) {
  return (
    <div className="space-y-4">
      <div>
        <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
          {t("cars.filter.search")}
        </Label>

        <div className="relative rounded-[12px] border border-zinc-200 bg-white transition focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-lime-100">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("cars.filter.searchPlaceholder")}
            className="h-12 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
            data-testid="filter-search-input"
          />
        </div>
      </div>

      <FilterSelect
        label={t("cars.filter.brand")}
        value={brand}
        onChange={setBrand}
        options={options.brands}
        placeholder={t("common.all")}
        testid="filter-brand"
      />

      <FilterSelect
        label={t("cars.filter.transmission")}
        value={transmission}
        onChange={setTransmission}
        options={options.transmissions}
        labelMap={TRANS}
        placeholder={t("common.any")}
        testid="filter-transmission"
      />

      <FilterSelect
        label={t("cars.filter.fuel")}
        value={fuel}
        onChange={setFuel}
        options={options.fuels}
        labelMap={FUEL_LABELS}
        placeholder={t("common.any")}
        testid="filter-fuel"
      />

      <FilterSelect
        label={t("cars.filter.body")}
        value={bodyType}
        onChange={setBodyType}
        options={options.body_types}
        placeholder={t("common.any")}
        testid="filter-body"
      />

      <div>
        <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
          {t("cars.filter.maxPrice")}
        </Label>

        <div className="relative rounded-[12px] border border-zinc-200 bg-white transition focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-lime-100">
          <Input
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            placeholder="100"
            className="h-12 border-0 bg-transparent px-3 shadow-none focus-visible:ring-0"
            data-testid="filter-max-price"
          />
        </div>
      </div>

      <Button
        onClick={reset}
        variant="outline"
        className="h-12 w-full rounded-[12px] border-2 border-black font-black"
        data-testid="filter-reset-btn"
      >
        <RotateCcw className="mr-2 h-4 w-4" />
        {t("cars.filter.reset")}
      </Button>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options = [],
  labelMap,
  placeholder,
  testid,
}) {
  return (
    <div>
      <Label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
        {label}
      </Label>

      <Select
        value={value || "__all"}
        onValueChange={(v) => onChange(v === "__all" ? "" : v)}
      >
        <SelectTrigger
          className="h-12 rounded-[12px] border-zinc-200 bg-white font-semibold focus:ring-lime-100"
          data-testid={testid}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="__all">{placeholder}</SelectItem>

          {options.map((o) => (
            <SelectItem key={o} value={o}>
              {labelMap?.[o] || o}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}