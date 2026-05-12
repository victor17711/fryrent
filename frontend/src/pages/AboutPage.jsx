import { Link } from "react-router-dom";
import {
  Search,
  Calendar,
  ShieldCheck,
  Building2,
  Car,
  ArrowRight,
  CheckCircle,
  Users,
  Sparkles,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd } from "../lib/seo";

export default function AboutPage() {
  const { lang } = useI18n();

  useSEO({
    title:
      lang === "en"
        ? "About FRYRENT — Moldova's car rental marketplace"
        : "Despre FRYRENT — marketplace-ul de chirie auto din Moldova",
    description:
      lang === "en"
        ? "FRYRENT connects customers with verified car rental companies in Moldova. Simple booking, transparent prices, real reviews."
        : "FRYRENT conectează clienții cu companii verificate de chirie auto din Moldova. Rezervare simplă, prețuri transparente, recenzii reale.",
    path: "/about",
    lang,
    jsonLd: breadcrumbLd([
      { name: "Acasă", url: "/" },
      { name: lang === "en" ? "About" : "Despre", url: "/about" },
    ]),
  });

  const content =
    lang === "en"
      ? {
          badge: "ABOUT US",
          heroTitle: "How FRYRENT Works",
          heroDesc:
            "FRYRENT is the marketplace that connects customers with the best car rental companies in Moldova. Simple, fast and transparent.",
          browseCars: "Browse Cars",
          browseCompanies: "Browse Companies",
          platformLabel: "Car Rental Platform",
          platformCardText:
            "Compare offers quickly, choose the right car and book without complications.",

          processBadge: "SIMPLE PROCESS",
          processTitle: "Rent a car in 3 easy steps",
          processDesc:
            "Everything is designed to make the booking process fast, simple and user-friendly.",

          steps: [
            {
              icon: Search,
              title: "1. Search",
              desc:
                "Filter by brand, price, transmission or fuel type and compare available vehicles.",
            },
            {
              icon: Calendar,
              title: "2. Book",
              desc:
                "Choose the desired dates, complete the form and send the request to the company.",
            },
            {
              icon: Car,
              title: "3. Drive",
              desc:
                "The company contacts you for confirmation, then you pick up the car and hit the road.",
            },
          ],

          whyTitle: "Why FRYRENT?",
          whyDesc:
            "The platform is built to make the car rental market more transparent, accessible and friendly for both customers and companies.",

          ecosystem:
            "Customers and rental companies inside one digital ecosystem.",

          benefitsTitle: "Platform Advantages",

          benefits: [
            "Marketplace dedicated exclusively to Moldova",
            "Companies are manually verified before listing",
            "Direct communication between customer and company",
            "No hidden commissions for users",
            "Support in Romanian, Russian and English",
          ],

          ctaTitle: "Do you own a rental company?",
          ctaDesc:
            "List your fleet on FRYRENT for free. Get an intuitive dashboard, national visibility and access to customers searching for rental cars in Moldova.",
          ctaBtn: "Register your company",
        }
      : {
          badge: "DESPRE NOI",
          heroTitle: "Cum funcționează FRYRENT",
          heroDesc:
            "FRYRENT este marketplace-ul care conectează clienții cu cele mai bune companii de chirie auto din Republica Moldova. Simplu, rapid și transparent.",
          browseCars: "Vezi mașinile",
          browseCompanies: "Vezi companiile",
          platformLabel: "Platformă pentru chirii auto",
          platformCardText:
            "Compară rapid ofertele, alege mașina potrivită și rezervă fără complicații.",

          processBadge: "PROCES SIMPLU",
          processTitle: "Închirierea unei mașini în 3 pași",
          processDesc:
            "Totul este gândit ca procesul de rezervare să fie clar, rapid și ușor de folosit.",

          steps: [
            {
              icon: Search,
              title: "1. Caută",
              desc:
                "Filtrează după marcă, preț, transmisie sau combustibil și compară rapid mașinile disponibile.",
            },
            {
              icon: Calendar,
              title: "2. Rezervă",
              desc:
                "Alege perioada dorită, completează formularul și trimite cererea către companie.",
            },
            {
              icon: Car,
              title: "3. Conduce",
              desc:
                "Compania te contactează pentru confirmare, iar tu ridici mașina și pornești la drum.",
            },
          ],

          whyTitle: "De ce FRYRENT?",
          whyDesc:
            "Platforma este creată pentru a face piața de chirii auto mai clară, mai accesibilă și mai prietenoasă atât pentru clienți, cât și pentru companii.",

          ecosystem:
            "Clienți și companii într-un singur ecosistem digital.",

          benefitsTitle: "Avantajele platformei",

          benefits: [
            "Marketplace dedicat pieței de chirii auto din Republica Moldova",
            "Companii verificate manual înainte de listare",
            "Comunicare directă între client și companie",
            "Fără comisioane ascunse pentru utilizatori",
            "Suport în limba română, rusă și engleză",
          ],

          ctaTitle: "Ai o companie de chirie auto?",
          ctaDesc:
            "Listează-ți gratuit flota pe FRYRENT. Ai dashboard intuitiv, vizibilitate națională și acces la clienți care caută chirii auto în Moldova.",
          ctaBtn: "Înregistrează compania",
        };

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="about-page">
      {/* Hero */}
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/25 via-transparent to-transparent" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
                <Sparkles className="h-3.5 w-3.5" />
                {content.badge}
              </span>

              <h1 className="mt-5 font-display text-4xl font-black leading-tight text-white md:text-6xl">
                {content.heroTitle}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
                {content.heroDesc}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Button
                  asChild
                  className="rounded-[10px] bg-lime-400 px-7 py-6 text-base font-bold text-black hover:bg-lime-500"
                >
                  <Link to="/cars">
                    {content.browseCars}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="rounded-[10px] border-2 border-white bg-transparent px-7 py-[22px] text-base font-bold text-white hover:bg-white hover:text-black"
                >
                  <Link to="/companies">
                    {content.browseCompanies}
                  </Link>
                </Button>
              </div>
            </div>

            <div className="hidden md:flex relative">
              <div className="rounded-[28px] border border-white/10 bg-white/10 p-5 backdrop-blur">
                <div className="rounded-[22px] bg-white p-6 text-black shadow-2xl">
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-lime-400">
                      <Car className="h-7 w-7 text-black" />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-zinc-500">
                        {content.platformLabel}
                      </p>

                      <h3 className="font-display text-2xl font-black">
                        FRYRENT Marketplace
                      </h3>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-3 gap-3">
                    <div className="rounded-[16px] bg-zinc-50 p-4 text-center">
                      <p className="font-display text-2xl font-black">24/7</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Online
                      </p>
                    </div>

                    <div className="rounded-[16px] bg-zinc-50 p-4 text-center">
                      <p className="font-display text-2xl font-black">100%</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Transparent
                      </p>
                    </div>

                    <div className="rounded-[16px] bg-zinc-50 p-4 text-center">
                      <p className="font-display text-2xl font-black">MD</p>
                      <p className="mt-1 text-xs text-zinc-500">
                        Local
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 rounded-[16px] bg-black p-4 text-white">
                    <p className="text-sm text-zinc-300">
                      {content.platformCardText}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Steps */}
      <section className="mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
            {content.processBadge}
          </span>

          <h2 className="mt-4 font-display text-3xl font-black md:text-5xl">
            {content.processTitle}
          </h2>

          <p className="mt-3 text-zinc-600">
            {content.processDesc}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {content.steps.map((s, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-[22px] border border-black/5 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1"
            >
              <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-lime-100 transition group-hover:bg-lime-200" />

              <div className="relative mb-5 flex h-14 w-14 items-center justify-center rounded-[16px] bg-lime-400">
                <s.icon className="h-7 w-7 text-black" />
              </div>

              <h3 className="relative font-display text-xl font-black">
                {s.title}
              </h3>

              <p className="relative mt-3 text-sm leading-relaxed text-zinc-600">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Why */}
      <section className="mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
          <div className="rounded-[28px] bg-black p-8 text-white md:p-10">
            <div className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-lime-400">
              <ShieldCheck className="h-7 w-7 text-black" />
            </div>

            <h2 className="mt-6 font-display text-3xl font-black md:text-4xl">
              {content.whyTitle}
            </h2>

            <p className="mt-4 leading-relaxed text-zinc-300">
              {content.whyDesc}
            </p>

            <div className="mt-8 flex items-center gap-3 rounded-[18px] bg-white/10 p-4">
              <Users className="h-6 w-6 text-lime-400" />

              <p className="text-sm text-zinc-200">
                {content.ecosystem}
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-black/5 bg-white p-7 shadow-sm md:p-8">
            <h3 className="font-display text-2xl font-black">
              {content.benefitsTitle}
            </h3>

            <div className="mt-6 grid gap-3">
              {content.benefits.map((item, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-[16px] bg-zinc-50 p-4"
                >
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-lime-500" />

                  <p className="text-sm font-medium text-zinc-700">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-10">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-black to-zinc-900 p-8 text-white md:p-12">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="flex h-14 w-14 items-center justify-center rounded-[16px] bg-lime-400">
                <Building2 className="h-7 w-7 text-black" />
              </div>

              <h2 className="mt-5 font-display text-3xl font-black md:text-4xl">
                {content.ctaTitle}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-300 md:text-base">
                {content.ctaDesc}
              </p>
            </div>

            <Button
              asChild
              className="w-fit rounded-[10px] bg-lime-400 px-7 py-6 text-base font-bold text-black hover:bg-lime-500"
            >
              <Link to="/register?role=company">
                {content.ctaBtn}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}