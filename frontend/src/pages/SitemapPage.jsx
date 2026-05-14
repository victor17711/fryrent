import { Link } from "react-router-dom";
import {
  Globe,
  Home,
  Car,
  Building2,
  CreditCard,
  HelpCircle,
  Phone,
  FileText,
  Megaphone,
  ArrowRight,
  ShieldCheck,
  BookOpen,
  LogIn,
  UserPlus,
  Gift,
  Newspaper,
  Info,
} from "lucide-react";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd } from "../lib/seo";

export default function SitemapPage() {
  const { lang } = useI18n();

  useSEO({
    title: lang === "en" ? "Sitemap — FRYRENT" : "Hartă site — FRYRENT",
    description:
      lang === "en"
        ? "Browse the main FRYRENT pages, cars, companies, pricing plans, policies and useful resources."
        : "Explorează paginile principale FRYRENT, mașinile, companiile, planurile de preț, politicile și resursele utile.",
    path: "/sitemap",
    lang,
    jsonLd: breadcrumbLd([
      { name: lang === "en" ? "Home" : "Acasă", url: "/" },
      { name: lang === "en" ? "Sitemap" : "Hartă site", url: "/sitemap" },
    ]),
  });

  const sections = [
    {
      title: lang === "en" ? "Main Pages" : "Pagini principale",
      icon: Home,
      links: [
        { name: lang === "en" ? "Homepage" : "Pagina principală", to: "/" },
        { name: lang === "en" ? "All Cars" : "Toate mașinile", to: "/cars" },
        { name: lang === "en" ? "Companies" : "Companii", to: "/companies" },
        { name: lang === "en" ? "Pricing Plans" : "Planuri de preț", to: "/pricing" },
        { name: lang === "en" ? "About Us" : "Despre noi", to: "/about" },
        { name: lang === "en" ? "Blog" : "Blog", to: "/blog" },
      ],
    },
    {
      title: lang === "en" ? "Support & Access" : "Suport și acces",
      icon: HelpCircle,
      links: [
        { name: lang === "en" ? "Contact" : "Contact", to: "/contact" },
        { name: lang === "en" ? "FAQ" : "Întrebări frecvente", to: "/faq" },
        { name: lang === "en" ? "Special Offer" : "Ofertă specială", to: "/special-offer" },
        { name: lang === "en" ? "Login" : "Autentificare", to: "/login" },
        { name: lang === "en" ? "Register" : "Înregistrare", to: "/register" },
      ],
    },
    {
      title: lang === "en" ? "Legal Pages" : "Pagini legale",
      icon: ShieldCheck,
      links: [
        { name: lang === "en" ? "Privacy Policy" : "Politica de confidențialitate", to: "/privacy-policy" },
        { name: lang === "en" ? "Terms & Conditions" : "Termeni și condiții", to: "/terms" },
        { name: lang === "en" ? "Cookie Policy" : "Politica cookies", to: "/cookie-policy" },
        { name: lang === "en" ? "Booking Policy" : "Politica rezervărilor", to: "/booking-policy" },
        { name: lang === "en" ? "Partner Policy" : "Politica partenerilor", to: "/partner-policy" },
      ],
    },
    {
      title: lang === "en" ? "Rental Companies" : "Companii de chirie auto",
      icon: Building2,
      links: [
        { name: "Premium Auto Rent", to: "/companies/premium-auto-rent" },
        { name: "City Drive Moldova", to: "/companies/city-drive-moldova" },
        { name: "Bălți Motors", to: "/companies/balti-motors" },
        { name: "Eco Rent Auto", to: "/companies/eco-rent-auto" },
        { name: "Cahul Rent", to: "/companies/cahul-rent" },
      ],
    },
    {
      title: lang === "en" ? "Popular Cars" : "Mașini populare",
      icon: Car,
      links: [
        { name: "Toyota Camry 2023", to: "/cars/toyota-camry-2023-48a15b" },
        { name: "BMW X5 2024", to: "/cars/bmw-x5-2024-a5e4d6" },
        { name: "Mercedes-Benz C-Class 2023", to: "/cars/mercedes-benz-c-class-2023-befbaf" },
        { name: "Volkswagen Golf 2022", to: "/cars/volkswagen-golf-2022-bcefcb" },
        { name: "Audi A4 2024", to: "/cars/audi-a4-2024-01e931" },
        { name: "Skoda Octavia 2023", to: "/cars/skoda-octavia-2023-3e5598" },
        { name: "Tesla Model 3 2024", to: "/cars/tesla-model-3-2024-977f88" },
        { name: "Hyundai Tucson 2023", to: "/cars/hyundai-tucson-2023-18a9d0" },
        { name: "Renault Clio 2022", to: "/cars/renault-clio-2022-5533c0" },
        { name: "Ford Focus 2023", to: "/cars/ford-focus-2023-aa51ae" },
        { name: "Toyota RAV4 Hybrid 2024", to: "/cars/toyota-rav4-hybrid-2024-a6fa16" },
        { name: "Mercedes-Benz Sprinter 2022", to: "/cars/mercedes-benz-sprinter-2022-f2c101" },
        { name: "Kia Sportage 2023", to: "/cars/kia-sportage-2023-393801" },
        { name: "Dacia Duster 2022", to: "/cars/dacia-duster-2022-6e6a80" },
        { name: "Nissan Qashqai 2023", to: "/cars/nissan-qashqai-2023-7570e9" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="sitemap-page">
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-transparent to-transparent" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-4 py-20 text-center md:px-10 lg:px-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-lime-400">
            <Globe className="h-8 w-8 text-black" strokeWidth={2.5} />
          </div>

          <p className="mt-6 text-xs font-black uppercase tracking-[0.25em] text-lime-400">
            FRYRENT
          </p>

          <h1 className="mt-4 font-display text-4xl font-black text-white md:text-6xl">
            {lang === "en" ? "Website Sitemap" : "Hartă site"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
            {lang === "en"
              ? "Quick access to all important FRYRENT pages, companies, cars and policies."
              : "Acces rapid către toate paginile importante FRYRENT, companii, mașini și politici."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-2 py-10 md:px-10 lg:px-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {sections.map((section) => {
            const Icon = section.icon;

            return (
              <div
                key={section.title}
                className="rounded-[28px] border border-black/5 bg-white p-6 md:p-8"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
                    <Icon className="h-7 w-7 text-lime-400" />
                  </div>

                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-600">
                      FRYRENT
                    </p>

                    <h2 className="mt-1 font-display text-2xl font-black text-black">
                      {section.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-8 grid gap-3">
                  {section.links.map((link) => (
                    <Link
                      key={link.to}
                      to={link.to}
                      className="flex items-center justify-between rounded-[18px] bg-zinc-50 px-5 py-4"
                    >
                      <span className="text-sm font-bold text-zinc-800">
                        {link.name}
                      </span>

                      <ArrowRight className="h-4 w-4 text-zinc-400" />
                    </Link>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="rounded-[30px] bg-lime-400 p-6 text-black md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-lime-400">
                <BookOpen className="h-3.5 w-3.5" />
                FRYRENT
              </div>

              <h2 className="mt-5 max-w-3xl font-display text-3xl font-black leading-tight md:text-5xl">
                {lang === "en"
                  ? "Looking for a rental car?"
                  : "Cauți o mașină de închiriat?"}
              </h2>

              <p className="mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-black/70 md:text-base">
                {lang === "en"
                  ? "Explore available cars and rental companies directly from FRYRENT."
                  : "Explorează mașinile disponibile și companiile de chirie auto direct pe FRYRENT."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-[14px] bg-black px-6 py-3 text-sm font-black text-white"
              >
                <Car className="h-4 w-4" />
                {lang === "en" ? "Browse Cars" : "Vezi mașinile"}
              </Link>

              <Link
                to="/companies"
                className="inline-flex items-center gap-2 rounded-[14px] bg-white px-6 py-3 text-sm font-black text-black"
              >
                <Building2 className="h-4 w-4" />
                {lang === "en" ? "Companies" : "Companii"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}