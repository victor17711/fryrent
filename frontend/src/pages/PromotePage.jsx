import { Link } from "react-router-dom";
import {
  Megaphone,
  Building2,
  Car,
  BarChart3,
  BadgeCheck,
  Crown,
  ArrowRight,
  CheckCircle2,
  Users,
  ShieldCheck,
  Sparkles,
  PhoneCall,
  FileText,
  Target,
  Rocket,
} from "lucide-react";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd } from "../lib/seo";

export default function PromotePage() {
  const { lang } = useI18n();

  useSEO({
    title:
      lang === "en"
        ? "Promote your car rental company on FRYRENT"
        : "Promovează compania ta de chirie auto pe FRYRENT",
    description:
      lang === "en"
        ? "FRYRENT helps car rental companies increase visibility, list their fleet, receive client requests and choose pricing plans with different promotion facilities."
        : "FRYRENT ajută companiile de chirie auto să crească vizibilitatea, să listeze flota, să primească cereri de la clienți și să aleagă planuri de preț cu facilități diferite.",
    path: "/promote",
    lang,
    jsonLd: breadcrumbLd([
      { name: lang === "en" ? "Home" : "Acasă", url: "/" },
      {
        name: lang === "en" ? "Promote your company" : "Promovează compania",
        url: "/promote",
      },
    ]),
  });

  const benefits = [
    {
      icon: Users,
      title: lang === "en" ? "Reach more clients" : "Ajungi la mai mulți clienți",
      text:
        lang === "en"
          ? "Your company becomes visible to people who are actively looking for rental cars."
          : "Compania ta devine vizibilă pentru persoane care caută activ mașini de închiriat.",
    },
    {
      icon: Car,
      title: lang === "en" ? "Promote your fleet" : "Promovezi flota auto",
      text:
        lang === "en"
          ? "List your available cars with photos, prices, details and booking information."
          : "Listezi mașinile disponibile cu poze, prețuri, detalii și informații pentru rezervare.",
    },
    {
      icon: BarChart3,
      title: lang === "en" ? "Grow your visibility" : "Crești vizibilitatea",
      text:
        lang === "en"
          ? "Pricing plans include different visibility options depending on your company goals."
          : "Planurile de preț includ opțiuni diferite de vizibilitate în funcție de obiectivele companiei.",
    },
  ];

  const steps = [
    {
      icon: Building2,
      title: lang === "en" ? "Create company profile" : "Creezi profilul companiei",
      text:
        lang === "en"
          ? "Add your company details, contact information and brand presentation."
          : "Adaugi detaliile companiei, informațiile de contact și prezentarea brandului.",
    },
    {
      icon: FileText,
      title: lang === "en" ? "Choose a pricing plan" : "Alegi un plan de preț",
      text:
        lang === "en"
          ? "Select the plan that fits your fleet size, visibility needs and promotion strategy."
          : "Selectezi planul potrivit pentru mărimea flotei, vizibilitate și strategia de promovare.",
    },
    {
      icon: Rocket,
      title: lang === "en" ? "Start promoting" : "Începi promovarea",
      text:
        lang === "en"
          ? "Your cars and company profile become visible for clients searching on FRYRENT."
          : "Mașinile și profilul companiei devin vizibile pentru clienții care caută pe FRYRENT.",
    },
  ];

  const features = [
    lang === "en"
      ? "Company profile with brand information"
      : "Profil de companie cu informații despre brand",
    lang === "en"
      ? "Car listings with photos and details"
      : "Anunțuri auto cu fotografii și detalii",
    lang === "en"
      ? "Direct access to interested clients"
      : "Acces direct la clienți interesați",
    lang === "en"
      ? "Different pricing plans with different facilities"
      : "Planuri de preț diferite, fiecare cu facilitățile sale",
    lang === "en"
      ? "Better online presence for your rental business"
      : "Prezență online mai bună pentru compania ta de închirieri",
    lang === "en"
      ? "Dedicated pages for cars and companies"
      : "Pagini dedicate pentru mașini și companii",
  ];

  const planHighlights = [
    {
      icon: BadgeCheck,
      title: lang === "en" ? "Basic presence" : "Prezență de bază",
      text:
        lang === "en"
          ? "Good for companies that want to be listed and visible on the platform."
          : "Potrivit pentru companiile care vor să fie listate și vizibile pe platformă.",
    },
    {
      icon: Sparkles,
      title: lang === "en" ? "More visibility" : "Mai multă vizibilitate",
      text:
        lang === "en"
          ? "Ideal for companies that want stronger exposure and more promotion options."
          : "Ideal pentru companiile care vor expunere mai mare și opțiuni mai bune de promovare.",
    },
    {
      icon: Crown,
      title: lang === "en" ? "Premium promotion" : "Promovare premium",
      text:
        lang === "en"
          ? "For companies that want maximum visibility and a stronger position in the platform."
          : "Pentru companiile care vor vizibilitate maximă și o poziție mai puternică în platformă.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="promote-page">
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-transparent to-transparent" />
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1500px] items-center gap-12 px-4 py-20 md:px-10 lg:grid-cols-[1.05fr_0.95fr] lg:px-20">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
              <Megaphone className="h-3.5 w-3.5" />
              {lang === "en" ? "Promote your company" : "Promovează compania ta"}
            </div>

            <h1 className="mt-6 max-w-4xl font-display text-4xl font-black leading-tight text-white md:text-6xl">
              {lang === "en"
                ? "Bring your rental company closer to clients"
                : "Adu compania ta de chirie auto mai aproape de clienți"}
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
              {lang === "en"
                ? "FRYRENT is a car rental marketplace where companies can present their fleet, increase visibility and receive requests from people looking for rental cars."
                : "FRYRENT este o platformă de închirieri auto unde companiile își pot prezenta flota, pot crește vizibilitatea și pot primi cereri de la persoane care caută mașini de închiriat."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/pricing-plans"
                className="inline-flex items-center gap-2 rounded-[14px] bg-lime-400 px-6 py-3 text-sm font-black text-black"
              >
                {lang === "en" ? "View pricing plans" : "Vezi planurile de preț"}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/register?role=company"
                className="inline-flex items-center gap-2 rounded-[14px] bg-white px-6 py-3 text-sm font-black text-black"
              >
                {lang === "en" ? "Create company account" : "Creează cont de companie"}
              </Link>
            </div>
          </div>

          <div className="rounded-[32px] border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div className="rounded-[24px] bg-white p-6 text-black">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.2em] text-lime-600">
                    FRYRENT
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-black">
                    {lang === "en" ? "For rental companies" : "Pentru companii auto"}
                  </h2>
                </div>

                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
                  <Building2 className="h-7 w-7 text-lime-400" />
                </div>
              </div>

              <div className="mt-6 grid gap-3">
                {features.slice(0, 4).map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-[16px] bg-zinc-50 p-4"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime-500" />
                    <span className="text-sm font-bold leading-relaxed text-zinc-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="mx-auto max-w-[1500px] px-2 py-10 md:px-10 lg:px-20">
        <div className="mb-6">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-lime-600">
            {lang === "en" ? "Why FRYRENT" : "De ce FRYRENT"}
          </p>

          <h2 className="mt-2 font-display text-3xl font-black text-black md:text-4xl">
            {lang === "en"
              ? "A platform built for car rental visibility"
              : "O platformă creată pentru vizibilitatea companiilor auto"}
          </h2>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="rounded-[24px] border border-black/5 bg-white p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
                  <Icon className="h-7 w-7 text-lime-400" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-black text-black">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                  {item.text}
                </p>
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
                {lang === "en" ? "How it works" : "Cum funcționează"}
              </p>

              <h2 className="mt-3 font-display text-3xl font-black md:text-5xl">
                {lang === "en"
                  ? "Start promoting in a few steps"
                  : "Începi promovarea în câțiva pași"}
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
              {lang === "en"
                ? "FRYRENT helps companies present their offers clearly and connect with clients searching for rental cars."
                : "FRYRENT ajută companiile să își prezinte ofertele clar și să intre în contact cu clienții care caută mașini de închiriat."}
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

      {/* PLANS */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="grid items-start gap-6 lg:grid-cols-[420px_1fr]">
          <div className="rounded-[28px] border border-black/5 bg-white p-6 md:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
              <Crown className="h-7 w-7 text-lime-400" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-black text-black">
              {lang === "en"
                ? "Pricing plans for every company"
                : "Planuri de preț pentru fiecare companie"}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              {lang === "en"
                ? "Each plan includes its own facilities, so companies can choose the level of visibility that matches their goals."
                : "Fiecare plan include facilitățile sale, astfel încât companiile pot alege nivelul de vizibilitate potrivit obiectivelor lor."}
            </p>

            <Link
              to="/pricing-plans"
              className="mt-6 inline-flex items-center gap-2 rounded-[14px] bg-lime-400 px-6 py-3 text-sm font-black text-black"
            >
              {lang === "en" ? "Compare plans" : "Compară planurile"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid content-start gap-4 md:grid-cols-3">
            {planHighlights.map((plan) => {
              const Icon = plan.icon;

              return (
                <div
                  key={plan.title}
                  className="flex flex-col rounded-[24px] border border-black/5 bg-white p-5"
                >
                  <Icon className="h-8 w-8 text-lime-500" />

                  <h3 className="mt-4 font-display text-xl font-black leading-tight text-black">
                    {plan.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                    {plan.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="rounded-[28px] border border-black/5 bg-white p-6 md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-lime-600">
                {lang === "en" ? "What you get" : "Ce primești"}
              </p>

              <h2 className="mt-2 font-display text-3xl font-black text-black md:text-4xl">
                {lang === "en"
                  ? "Tools for online car rental promotion"
                  : "Instrumente pentru promovarea online a companiei"}
              </h2>
            </div>

            <Target className="hidden h-12 w-12 text-lime-500 md:block" />
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 rounded-[18px] bg-zinc-50 p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-lime-500" />
                <span className="text-sm font-bold leading-relaxed text-zinc-700">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="relative overflow-hidden rounded-[30px] bg-lime-400 p-6 text-black md:p-10">
          <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/35 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-lime-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {lang === "en" ? "Join FRYRENT" : "Alătură-te FRYRENT"}
              </div>

              <h2 className="mt-5 max-w-3xl font-display text-3xl font-black leading-tight md:text-5xl">
                {lang === "en"
                  ? "Ready to promote your rental company?"
                  : "Ești gata să îți promovezi compania de chirie auto?"}
              </h2>

              <p className="mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-black/70 md:text-base">
                {lang === "en"
                  ? "Create your company account, choose the right plan and start presenting your cars to clients looking for rentals."
                  : "Creează contul companiei, alege planul potrivit și începe să îți prezinți mașinile clienților care caută închirieri auto."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                to="/register?role=company"
                className="inline-flex items-center gap-2 rounded-[14px] bg-black px-6 py-3 text-sm font-black text-white"
              >
                {lang === "en" ? "Create account" : "Creează cont"}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-[14px] bg-white px-6 py-3 text-sm font-black text-black"
              >
                <PhoneCall className="h-4 w-4" />
                {lang === "en" ? "Talk to us" : "Vorbește cu noi"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}