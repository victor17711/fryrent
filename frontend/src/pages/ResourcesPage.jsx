import { Link } from "react-router-dom";
import {
  BookOpen,
  Car,
  Building2,
  ShieldCheck,
  CreditCard,
  MapPinned,
  HelpCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function ResourcesPage() {
  const { lang } = useI18n();

  const resources = [
    {
      icon: Car,
      title: lang === "en" ? "For renters" : "Pentru clienți",
      desc:
        lang === "en"
          ? "Guides and tips to help you choose, book and enjoy the right rental car."
          : "Ghiduri și sfaturi care te ajută să alegi, rezervi și folosești mașina potrivită.",
      items:
        lang === "en"
          ? ["How to choose a car", "Booking steps", "Pickup recommendations"]
          : ["Cum alegi mașina", "Pașii rezervării", "Recomandări la preluare"],
    },
    {
      icon: Building2,
      title: lang === "en" ? "For companies" : "Pentru companii",
      desc:
        lang === "en"
          ? "Useful information for rental companies that want to list their cars on FRYRENT."
          : "Informații utile pentru companiile care vor să își listeze mașinile pe FRYRENT.",
      items:
        lang === "en"
          ? ["Company profile", "Car listings", "Visibility on platform"]
          : ["Profilul companiei", "Listarea mașinilor", "Vizibilitate în platformă"],
    },
    {
      icon: ShieldCheck,
      title: lang === "en" ? "Safety & trust" : "Siguranță și încredere",
      desc:
        lang === "en"
          ? "Learn what to check before confirming a reservation and before taking the car."
          : "Află ce trebuie să verifici înainte de rezervare și înainte de preluarea mașinii.",
      items:
        lang === "en"
          ? ["Documents", "Car condition", "Rental terms"]
          : ["Documente", "Starea mașinii", "Condiții de închiriere"],
    },
  ];

  const steps = [
    {
      icon: MapPinned,
      title: lang === "en" ? "Choose location" : "Alege locația",
      text:
        lang === "en"
          ? "Search available cars by city, category and company."
          : "Caută mașini disponibile după oraș, categorie și companie.",
    },
    {
      icon: CreditCard,
      title: lang === "en" ? "Compare offers" : "Compară ofertele",
      text:
        lang === "en"
          ? "Check prices, conditions, car details and company profiles."
          : "Verifică prețurile, condițiile, detaliile mașinii și profilul companiei.",
    },
    {
      icon: CheckCircle2,
      title: lang === "en" ? "Send request" : "Trimite cererea",
      text:
        lang === "en"
          ? "Contact the company or make a booking request directly from the platform."
          : "Contactează compania sau trimite o cerere de rezervare direct din platformă.",
    },
  ];

  const quickLinks = [
    {
      title: lang === "en" ? "All cars" : "Toate mașinile",
      text:
        lang === "en"
          ? "Browse all available rental cars."
          : "Vezi toate mașinile disponibile pentru închiriere.",
      to: "/cars",
    },
    {
      title: lang === "en" ? "Rental companies" : "Companii de închirieri",
      text:
        lang === "en"
          ? "Discover verified companies on FRYRENT."
          : "Descoperă companiile listate pe FRYRENT.",
      to: "/companies",
    },
    {
      title: lang === "en" ? "Pricing plans" : "Planuri de preț",
      text:
        lang === "en"
          ? "See plans available for companies."
          : "Vezi planurile disponibile pentru companii.",
      to: "/pricing-plans",
    },
    {
      title: lang === "en" ? "Contact support" : "Contactează suportul",
      text:
        lang === "en"
          ? "Need help? Send us a message."
          : "Ai nevoie de ajutor? Trimite-ne un mesaj.",
      to: "/contact",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="resources-page">
      {/* HERO */}
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-transparent to-transparent" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-4 py-20 text-center md:px-10 lg:px-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-lime-400">
            <BookOpen className="h-8 w-8 text-black" strokeWidth={2.5} />
          </div>

          <p className="mt-6 text-xs font-black uppercase tracking-[0.25em] text-lime-400">
            {lang === "en" ? "Useful resources" : "Resurse utile"}
          </p>

          <h1 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-black leading-tight text-white md:text-6xl">
            {lang === "en"
              ? "Everything you need to rent smarter"
              : "Tot ce ai nevoie ca să închiriezi mai simplu"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
            {lang === "en"
              ? "Guides, recommendations and quick links for renters and rental companies using FRYRENT."
              : "Ghiduri, recomandări și linkuri rapide pentru clienți și companiile de închirieri auto din FRYRENT."}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 rounded-[14px] bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-500"
            >
              {lang === "en" ? "Explore cars" : "Explorează mașinile"}
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-[14px] bg-white px-6 py-3 text-sm font-black text-black transition hover:bg-zinc-100"
            >
              <PhoneCall className="h-4 w-4" />
              {lang === "en" ? "Contact us" : "Contactează-ne"}
            </Link>
          </div>
        </div>
      </section>

      {/* RESOURCE CARDS */}
      <section className="mx-auto max-w-[1500px] px-2 py-10 md:px-10 lg:px-20">
        <div className="grid gap-5 lg:grid-cols-3">
          {resources.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-[24px] border border-black/5 bg-white p-6 shadow-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
  <Icon className="h-7 w-7 text-lime-400" strokeWidth={2.2} />
</div>

                <h2 className="mt-5 font-display text-2xl font-black text-black">
                  {item.title}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                  {item.desc}
                </p>

                <div className="mt-6 space-y-3">
                  {item.items.map((point) => (
                    <div key={point} className="flex items-center gap-3">
                      <CheckCircle2 className="h-4 w-4 text-lime-500" />
                      <span className="text-sm font-bold text-zinc-700">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="rounded-[28px] bg-black p-6 text-white md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-lime-400">
                {lang === "en" ? "Simple process" : "Proces simplu"}
              </p>

              <h2 className="mt-3 font-display text-3xl font-black md:text-5xl">
                {lang === "en"
                  ? "How FRYRENT helps you"
                  : "Cum te ajută FRYRENT"}
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
              {lang === "en"
                ? "The platform is built to make the rental process faster, clearer and easier to compare."
                : "Platforma este creată ca procesul de închiriere să fie mai rapid, mai clar și mai ușor de comparat."}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <div
                  key={step.title}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-5 backdrop-blur"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-lime-400">
                      <Icon className="h-6 w-6 text-black" />
                    </div>

                    <span className="font-display text-4xl font-black text-white/10">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-black">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {step.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUICK LINKS */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.25em] text-lime-600">
              {lang === "en" ? "Quick access" : "Acces rapid"}
            </p>

            <h2 className="mt-2 font-display text-3xl font-black text-black md:text-4xl">
              {lang === "en" ? "Useful pages" : "Pagini utile"}
            </h2>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {quickLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="group rounded-[22px] border border-black/5 bg-white p-5 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-zinc-100 transition group-hover:bg-lime-400">
                <FileText className="h-5 w-5 text-black" />
              </div>

              <h3 className="mt-5 font-display text-xl font-black text-black">
                {link.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {link.text}
              </p>

              <div className="mt-5 inline-flex items-center gap-2 text-sm font-black text-black">
                {lang === "en" ? "Open page" : "Deschide pagina"}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* TIPS */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
          <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-sm md:p-8">
            <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-lime-100">
              <HelpCircle className="h-6 w-6 text-lime-600" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-black text-black">
              {lang === "en"
                ? "Before booking a car"
                : "Înainte să rezervi o mașină"}
            </h2>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {(lang === "en"
                ? [
                    "Check the rental period and pickup location.",
                    "Read the company conditions carefully.",
                    "Compare price, deposit and included services.",
                    "Inspect the car before starting the trip.",
                  ]
                : [
                    "Verifică perioada de închiriere și locația de preluare.",
                    "Citește atent condițiile companiei.",
                    "Compară prețul, depozitul și serviciile incluse.",
                    "Verifică mașina înainte de a porni la drum.",
                  ]
              ).map((tip) => (
                <div
                  key={tip}
                  className="rounded-[18px] bg-zinc-50 p-4 text-sm font-semibold leading-relaxed text-zinc-700"
                >
                  <CheckCircle2 className="mb-3 h-5 w-5 text-lime-500" />
                  {tip}
                </div>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-lime-400 p-6 text-black shadow-sm md:p-8">
            <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/30 blur-2xl" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-black">
                <Sparkles className="h-6 w-6 text-lime-400" />
              </div>

              <h2 className="mt-5 font-display text-3xl font-black">
                {lang === "en"
                  ? "Need personal help?"
                  : "Ai nevoie de ajutor?"}
              </h2>

              <p className="mt-3 text-sm font-semibold leading-relaxed text-black/70">
                {lang === "en"
                  ? "Send us a message and the FRYRENT team will help you with questions about cars, companies or bookings."
                  : "Trimite-ne un mesaj, iar echipa FRYRENT te ajută cu întrebări despre mașini, companii sau rezervări."}
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-[14px] bg-black px-6 py-3 text-sm font-black text-white transition hover:bg-zinc-800"
              >
                {lang === "en" ? "Contact support" : "Contactează suportul"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}