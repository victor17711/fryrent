import { useEffect, useState } from "react";
import api from "../lib/api";
import CompanyCard from "../components/CompanyCard";
import { Input } from "../components/ui/input";
import {
  Search,
  Building2,
  ShieldCheck,
  Star,
  Users,
  Sparkles,
} from "lucide-react";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd, itemListLd } from "../lib/seo";

export default function CompaniesPage() {
  const { t, lang } = useI18n();
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");

  useSEO({
    title:
      lang === "en"
        ? "Verified rental car companies in Moldova"
        : "Companii verificate de chirie auto din Moldova",
    description:
      lang === "en"
        ? "Discover all verified car rental companies in Moldova. Compare fleets, prices, reviews and book directly through FRYRENT."
        : "Descoperă toate companiile verificate de chirie auto din Moldova. Compară flote, prețuri, recenzii și rezervă direct prin FRYRENT.",
    keywords: "companii chirie auto Moldova, rent a car companii, agentii inchirieri auto Chișinău",
    path: "/companies",
    lang,
    jsonLd: [
      breadcrumbLd([
        { name: "Acasă", url: "/" },
        { name: lang === "en" ? "Companies" : "Companii", url: "/companies" },
      ]),
      itemListLd(
        (companies || []).slice(0, 20).map((c) => ({
          name: c.name,
          url: `/companies/${c.slug || c.id}`,
        }))
      ),
    ],
  });

  useEffect(() => {
    const tm = setTimeout(() => {
      api
        .get("/companies", { params: search ? { search } : {} })
        .then((r) => setCompanies(r.data))
        .catch(() => setCompanies([]));
    }, 250);

    return () => clearTimeout(tm);
  }, [search]);

  const featured = companies.filter((c) => c.featured);
  const others = companies.filter((c) => !c.featured);

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="companies-page">
      {/* Hero */}
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/25 via-transparent to-transparent" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
                <Building2 className="h-3.5 w-3.5" />
                {t("companies.eyebrow")}
              </span>

              <h1 className="mt-5 font-display text-3xl font-black leading-tight text-white md:text-6xl">
                {t("companies.title")}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
                {lang === "en"
                  ? "Discover verified car rental companies and choose the partner that fits your trip best."
                  : "Descoperă companii verificate de chirie auto și alege partenerul potrivit pentru călătoria ta."}
              </p>

              <div className="hidden md:grid mt-7 gap-3 grid-cols-3 max-w-2xl">
                <div className="rounded-[14px] bg-white/10 p-4 backdrop-blur">
                  <ShieldCheck className="h-5 w-5 text-lime-400" />
                  <p className="mt-2 text-sm font-bold text-white">
                    {lang === "en" ? "Verified" : "Verificate"}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {lang === "en" ? "Trusted companies" : "Companii de încredere"}
                  </p>
                </div>

                <div className="rounded-[14px] bg-white/10 p-4 backdrop-blur">
                  <Star className="h-5 w-5 text-lime-400" />
                  <p className="mt-2 text-sm font-bold text-white">
                    Boosted
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {lang === "en" ? "Top visibility" : "Vizibilitate maximă"}
                  </p>
                </div>

                <div className="rounded-[14px] bg-white/10 p-4 backdrop-blur">
                  <Users className="h-5 w-5 text-lime-400" />
                  <p className="mt-2 text-sm font-bold text-white">
                    {companies.length}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">
                    {t("nav.companies")}
                  </p>
                </div>
              </div>
            </div>

            {/* Search card */}
            <div className="hidden md:block rounded-[24px] border border-white/10 bg-white p-6 md:p-7 shadow-2xl mt-12">
              <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-lime-400">
                <Search className="h-5 w-5 text-black" />
              </div>

              <h3 className="mt-4 font-display text-xl font-black text-black">
                {lang === "en" ? "Find a company" : "Găsește o companie"}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {lang === "en"
                  ? "Search by company name."
                  : "Caută după numele companiei."}
              </p>

              <div className="relative mt-5">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("companies.searchPlaceholder")}
                  className="h-12 rounded-[12px] pl-10 text-sm"
                  data-testid="company-search-input"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-16">
        {featured.length > 0 && (
          <section className="mb-12">
            <div className="mb-5 flex items-end justify-between gap-4">
              <div>
                <span className="inline-flex items-center gap-2 rounded-[10px] bg-black px-3 py-1 text-[11px] font-black tracking-widest text-lime-400">
                  <Sparkles className="h-3.5 w-3.5" />
                  BOOST
                </span>

                <h2 className="mt-3 font-display text-2xl font-black">
                  {t("companies.boost")}
                </h2>
              </div>

              <span className="hidden rounded-full bg-lime-100 px-4 py-2 text-sm font-bold text-lime-700 md:block">
                {featured.length} Boost
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((c) => (
                <CompanyCard key={c.id} company={c} />
              ))}
            </div>
          </section>
        )}

        <section>
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-black">
                {t("companies.all")}
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                {companies.length} · {t("nav.companies")}
              </p>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => (
              <CompanyCard key={c.id} company={c} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}