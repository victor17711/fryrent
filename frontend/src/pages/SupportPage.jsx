import { Link } from "react-router-dom";
import {
  LifeBuoy,
  Search,
  CalendarCheck,
  Building2,
  UserCircle,
  CreditCard,
  Car,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  ShieldCheck,
  PhoneCall,
  FileText,
  Rocket,
  MessageCircleQuestion,
} from "lucide-react";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd } from "../lib/seo";

export default function SupportPage() {
  const { lang } = useI18n();

  useSEO({
    title: lang === "en" ? "Support Center — FRYRENT" : "Centru de suport — FRYRENT",
    description:
      lang === "en"
        ? "Get help with bookings, rental companies, pricing plans, company registration and platform questions on FRYRENT."
        : "Primește ajutor pentru rezervări, companii de chirie auto, planuri de preț, înregistrarea companiei și întrebări despre platforma FRYRENT.",
    path: "/support",
    lang,
    jsonLd: breadcrumbLd([
      { name: lang === "en" ? "Home" : "Acasă", url: "/" },
      { name: lang === "en" ? "Support" : "Suport", url: "/support" },
    ]),
  });

  const categories = [
    {
      icon: CalendarCheck,
      title: lang === "en" ? "Bookings" : "Rezervări",
      text:
        lang === "en"
          ? "Learn how to choose a car, send a request and prepare for pickup."
          : "Află cum alegi o mașină, trimiți cererea și te pregătești pentru preluare.",
    },
    {
      icon: Building2,
      title: lang === "en" ? "Rental companies" : "Companii auto",
      text:
        lang === "en"
          ? "Information for companies that want to list and promote their fleet."
          : "Informații pentru companiile care vor să își listeze și promoveze flota.",
    },
    {
      icon: UserCircle,
      title: lang === "en" ? "Account" : "Cont",
      text:
        lang === "en"
          ? "Help with login, registration and company account access."
          : "Ajutor pentru autentificare, înregistrare și acces la contul companiei.",
    },
    {
      icon: CreditCard,
      title: lang === "en" ? "Pricing plans" : "Planuri de preț",
      text:
        lang === "en"
          ? "Understand the available plans and the facilities included."
          : "Înțelege planurile disponibile și facilitățile incluse.",
    },
  ];

  const clientSteps = [
    lang === "en" ? "Browse available cars" : "Explorează mașinile disponibile",
    lang === "en" ? "Compare companies and offers" : "Compară companiile și ofertele",
    lang === "en" ? "Send a booking request" : "Trimite cererea de rezervare",
  ];

  const companySteps = [
    lang === "en" ? "Create a company account" : "Creează cont de companie",
    lang === "en" ? "Add company details and fleet" : "Adaugă datele companiei și flota",
    lang === "en" ? "Choose a pricing plan" : "Alege un plan de preț",
    lang === "en" ? "Start receiving client requests" : "Începe să primești cereri de la clienți",
  ];

  const faq = [
    {
      q: lang === "en" ? "How do I book a car?" : "Cum rezerv o mașină?",
      a:
        lang === "en"
          ? "Open the cars page, choose the vehicle you need and send a request to the rental company."
          : "Intră pe pagina cu mașini, alege automobilul dorit și trimite o cerere către compania de chirie auto.",
    },
    {
      q: lang === "en" ? "How can a company join FRYRENT?" : "Cum se poate înscrie o companie pe FRYRENT?",
      a:
        lang === "en"
          ? "A company can register using the company account option and then choose a pricing plan."
          : "Compania se poate înregistra prin opțiunea de cont pentru companie, apoi poate alege un plan de preț.",
    },
    {
      q: lang === "en" ? "Are pricing plans different?" : "Planurile de preț sunt diferite?",
      a:
        lang === "en"
          ? "Yes. Each plan includes different facilities depending on the visibility and promotion level."
          : "Da. Fiecare plan include facilități diferite în funcție de nivelul de vizibilitate și promovare.",
    },
    {
      q: lang === "en" ? "Can I contact a rental company directly?" : "Pot contacta direct compania?",
      a:
        lang === "en"
          ? "Yes. Company and car pages include the information needed to contact the rental provider."
          : "Da. Paginile companiilor și ale mașinilor includ informațiile necesare pentru contactarea furnizorului.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="support-page">
      {/* HERO */}
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-transparent to-transparent" />
        <div className="absolute -right-24 top-10 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-4 py-20 text-center md:px-10 lg:px-20">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-lime-400">
            <LifeBuoy className="h-8 w-8 text-black" strokeWidth={2.5} />
          </div>

          <p className="mt-6 text-xs font-black uppercase tracking-[0.25em] text-lime-400">
            {lang === "en" ? "FRYRENT Help Center" : "Centrul de ajutor FRYRENT"}
          </p>

          <h1 className="mx-auto mt-4 max-w-4xl font-display text-4xl font-black leading-tight text-white md:text-6xl">
            {lang === "en" ? "How can we help you?" : "Cum te putem ajuta?"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
            {lang === "en"
              ? "Find quick answers about bookings, rental companies, pricing plans and using the FRYRENT platform."
              : "Găsește răspunsuri rapide despre rezervări, companii de chirie auto, planuri de preț și utilizarea platformei FRYRENT."}
          </p>

          <div className="mx-auto mt-8 flex max-w-2xl items-center gap-3 rounded-[18px] border border-white/10 bg-white/10 px-5 py-4 text-left backdrop-blur">
            <Search className="h-5 w-5 shrink-0 text-lime-400" />
            <span className="text-sm font-semibold text-zinc-300">
              {lang === "en"
                ? "Search topics like bookings, company registration, pricing plans..."
                : "Caută subiecte precum rezervări, înregistrare companie, planuri de preț..."}
            </span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-[1500px] px-2 py-10 md:px-10 lg:px-20">
        <div className="mb-6">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-lime-600">
            {lang === "en" ? "Support categories" : "Categorii suport"}
          </p>

          <h2 className="mt-2 font-display text-3xl font-black text-black md:text-4xl">
            {lang === "en" ? "Choose the topic you need" : "Alege subiectul de care ai nevoie"}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="rounded-[24px] border border-black/5 bg-white p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
                  <Icon className="h-7 w-7 text-lime-400" />
                </div>

                <h3 className="mt-5 font-display text-xl font-black text-black">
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

      {/* GUIDES */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-black/5 bg-white p-6 md:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
              <Car className="h-7 w-7 text-lime-400" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-black text-black">
              {lang === "en" ? "For renters" : "Pentru clienți"}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              {lang === "en"
                ? "A simple guide for users who want to find and rent a car through FRYRENT."
                : "Un ghid simplu pentru utilizatorii care vor să găsească și să închirieze o mașină prin FRYRENT."}
            </p>

            <div className="mt-6 space-y-3">
              {clientSteps.map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-[18px] bg-zinc-50 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime-400 text-xs font-black text-black">
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold text-zinc-700">{step}</span>
                </div>
              ))}
            </div>

            <Link
              to="/cars"
              className="mt-6 inline-flex items-center gap-2 rounded-[14px] bg-lime-400 px-6 py-3 text-sm font-black text-black"
            >
              {lang === "en" ? "Browse cars" : "Vezi mașinile"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-[28px] border border-black/5 bg-white p-6 md:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
              <Building2 className="h-7 w-7 text-lime-400" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-black text-black">
              {lang === "en" ? "For rental companies" : "Pentru companii de chirie auto"}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              {lang === "en"
                ? "Useful steps for companies that want to join the platform and promote their cars."
                : "Pași utili pentru companiile care vor să intre pe platformă și să își promoveze mașinile."}
            </p>

            <div className="mt-6 space-y-3">
              {companySteps.map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-[18px] bg-zinc-50 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-lime-400 text-xs font-black text-black">
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold text-zinc-700">{step}</span>
                </div>
              ))}
            </div>

            <Link
              to="/register?role=company"
              className="mt-6 inline-flex items-center gap-2 rounded-[14px] bg-black px-6 py-3 text-sm font-black text-white"
            >
              {lang === "en" ? "Register company" : "Înregistrează compania"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* QUICK ACTIONS */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="rounded-[28px] bg-black p-6 text-white md:p-10">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-lime-400">
                {lang === "en" ? "Quick actions" : "Acțiuni rapide"}
              </p>

              <h2 className="mt-3 font-display text-3xl font-black md:text-5xl">
                {lang === "en" ? "Go directly where you need" : "Mergi direct unde ai nevoie"}
              </h2>
            </div>

            <p className="max-w-xl text-sm leading-relaxed text-zinc-300">
              {lang === "en"
                ? "Use these shortcuts to access the most important FRYRENT sections."
                : "Folosește aceste scurtături pentru a accesa cele mai importante secțiuni FRYRENT."}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Car,
                label: lang === "en" ? "All cars" : "Toate mașinile",
                to: "/cars",
              },
              {
                icon: Building2,
                label: lang === "en" ? "Companies" : "Companii",
                to: "/companies",
              },
              {
                icon: CreditCard,
                label: lang === "en" ? "Pricing plans" : "Planuri de preț",
                to: "/pricing-plans",
              },
              {
                icon: FileText,
                label: lang === "en" ? "Resources" : "Resurse",
                to: "/resources",
              },
            ].map((action) => {
              const Icon = action.icon;

              return (
                <Link
                  key={action.to}
                  to={action.to}
                  className="rounded-[22px] border border-white/10 bg-white/5 p-5 backdrop-blur"
                >
                  <Icon className="h-7 w-7 text-lime-400" />

                  <div className="mt-5 flex items-center justify-between gap-4">
                    <span className="text-sm font-black text-white">
                      {action.label}
                    </span>

                    <ArrowRight className="h-4 w-4 text-zinc-400" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[1500px] px-2 pb-10 md:px-10 lg:px-20">
        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <div>
            <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-black">
              <MessageCircleQuestion className="h-7 w-7 text-lime-400" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-black text-black">
              {lang === "en" ? "Common questions" : "Întrebări frecvente"}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              {lang === "en"
                ? "Short answers to the questions users and companies usually ask."
                : "Răspunsuri scurte la întrebările pe care le au cel mai des utilizatorii și companiile."}
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {faq.map((item) => (
              <div key={item.q} className="rounded-[22px] border border-black/5 bg-white p-5">
                <div className="flex items-start gap-3">
                  <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-lime-500" />

                  <div>
                    <h3 className="font-display text-lg font-black text-black">
                      {item.q}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                      {item.a}
                    </p>
                  </div>
                </div>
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
                {lang === "en" ? "Need more help?" : "Ai nevoie de mai mult ajutor?"}
              </div>

              <h2 className="mt-5 max-w-3xl font-display text-3xl font-black leading-tight md:text-5xl">
                {lang === "en"
                  ? "Didn’t find the answer you needed?"
                  : "Nu ai găsit răspunsul de care aveai nevoie?"}
              </h2>

              <p className="mt-4 max-w-2xl text-sm font-semibold leading-relaxed text-black/70 md:text-base">
                {lang === "en"
                  ? "Visit the contact page and send a message to the FRYRENT team."
                  : "Intră pe pagina de contact și trimite un mesaj către echipa FRYRENT."}
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-[14px] bg-black px-6 py-3 text-sm font-black text-white lg:justify-center"
            >
              <PhoneCall className="h-4 w-4" />
              {lang === "en" ? "Contact support" : "Contactează suportul"}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}