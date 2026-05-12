import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function BookingPolicyPage() {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const content = isEn
    ? {
        breadcrumb: "Booking Policy",
        title: "Booking & Cancellation Policy",
        intro:
          "This policy explains how booking requests, confirmations, cancellations and rental conditions work on the FRYRENT platform.",
        updated: "Last updated: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Reservations & Cancellations",
        sections: [
          {
            id: "overview",
            title: "1. Overview",
            text: [
              "FRYRENT is a digital platform that connects clients with car rental companies. Users may browse vehicles, send booking requests and contact rental companies directly through the platform.",
              "Booking conditions may vary depending on the partner company, vehicle category, rental period and selected services.",
            ],
          },
          {
            id: "requests",
            title: "2. Booking Requests",
            text: [
              "Submitting a booking request through FRYRENT does not automatically guarantee a confirmed reservation.",
              "The partner company must verify vehicle availability and contact the client in order to confirm the rental details.",
            ],
          },
          {
            id: "confirmation",
            title: "3. Booking Confirmation",
            text: [
              "A reservation becomes confirmed only after the partner company explicitly approves the request.",
              "The company may request additional documents, driver information, deposit confirmation or other requirements before confirming the booking.",
            ],
          },
          {
            id: "payments",
            title: "4. Payments and Deposits",
            text: [
              "Payment methods, deposits and guarantees are established directly by the partner company.",
              "Unless explicitly stated otherwise, FRYRENT does not process payments on behalf of rental companies.",
            ],
          },
          {
            id: "cancellations",
            title: "5. Cancellation Policy",
            text: [
              "Cancellation conditions may differ depending on the rental company and vehicle selected.",
              "Some reservations may allow free cancellation, while others may include cancellation fees or non-refundable deposits.",
            ],
          },
          {
            id: "late",
            title: "6. Late Returns and No-Show",
            text: [
              "Additional charges may apply in case of delayed vehicle return or failure to pick up the vehicle at the agreed time.",
              "Partner companies may cancel reservations if the client does not appear within the agreed timeframe.",
            ],
          },
          {
            id: "responsibility",
            title: "7. Responsibility",
            text: [
              "Partner companies are responsible for rental conditions, pricing, insurance, deposits, cancellations and vehicle delivery.",
              "FRYRENT acts solely as a digital intermediary between clients and rental companies.",
            ],
          },
          {
            id: "changes",
            title: "8. Policy Changes",
            text: [
              "FRYRENT may update this Booking Policy periodically. The latest version will always be available on this page.",
            ],
          },
          {
            id: "contact",
            title: "9. Contact",
            text: [
              "For questions regarding reservations or cancellations, users may contact FRYRENT or the selected rental company directly.",
            ],
          },
        ],
      }
    : {
        breadcrumb: "Politica de Rezervare",
        title: "Politica de Rezervare și Anulare",
        intro:
          "Această politică explică modul în care funcționează solicitările de rezervare, confirmările, anulările și condițiile generale de închiriere pe platforma FRYRENT.",
        updated: "Ultima actualizare: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Rezervări și anulări",
        sections: [
          {
            id: "general",
            title: "1. Informații generale",
            text: [
              "FRYRENT este o platformă digitală care conectează clienții cu companiile de chirie auto. Utilizatorii pot vizualiza automobile, trimite solicitări de rezervare și contacta direct companiile partenere.",
              "Condițiile de rezervare pot varia în funcție de compania parteneră, categoria automobilului, perioada de închiriere și serviciile selectate.",
            ],
          },
          {
            id: "solicitari",
            title: "2. Solicitări de rezervare",
            text: [
              "Transmiterea unei solicitări de rezervare prin FRYRENT nu garantează automat confirmarea finală a rezervării.",
              "Compania parteneră trebuie să verifice disponibilitatea automobilului și să contacteze clientul pentru confirmarea detaliilor închirierii.",
            ],
          },
          {
            id: "confirmare",
            title: "3. Confirmarea rezervării",
            text: [
              "O rezervare devine confirmată doar după aprobarea explicită din partea companiei partenere.",
              "Compania poate solicita documente suplimentare, informații despre șofer, confirmarea garanției sau alte cerințe înainte de confirmarea rezervării.",
            ],
          },
          {
            id: "plati",
            title: "4. Plăți și garanții",
            text: [
              "Metodele de plată, garanțiile și depozitele sunt stabilite direct de compania parteneră.",
              "Cu excepția cazurilor menționate expres, FRYRENT nu procesează plăți în numele companiilor de chirie auto.",
            ],
          },
          {
            id: "anulare",
            title: "5. Politica de anulare",
            text: [
              "Condițiile de anulare pot diferi în funcție de compania de chirie auto și automobilul selectat.",
              "Unele rezervări pot permite anulare gratuită, în timp ce altele pot include taxe de anulare sau depozite nerambursabile.",
            ],
          },
          {
            id: "intarzieri",
            title: "6. Întârzieri și neprezentare",
            text: [
              "Pot fi aplicate costuri suplimentare în cazul returnării întârziate a automobilului sau dacă clientul nu se prezintă la ora stabilită.",
              "Companiile partenere pot anula rezervările dacă utilizatorul nu apare în intervalul de timp convenit.",
            ],
          },
          {
            id: "raspundere",
            title: "7. Responsabilitate",
            text: [
              "Companiile partenere sunt responsabile pentru condițiile de închiriere, prețuri, asigurări, garanții, anulări și livrarea automobilelor.",
              "FRYRENT acționează exclusiv ca intermediar digital între clienți și companiile de chirie auto.",
            ],
          },
          {
            id: "modificari",
            title: "8. Modificarea politicii",
            text: [
              "FRYRENT poate actualiza periodic această Politică de Rezervare și Anulare. Cea mai recentă versiune va fi disponibilă pe această pagină.",
            ],
          },
          {
            id: "contact",
            title: "9. Contact",
            text: [
              "Pentru întrebări privind rezervările sau anulările, utilizatorii pot contacta FRYRENT sau compania de chirie auto selectată.",
            ],
          },
        ],
      };

  return (
    <main className="bg-zinc-50 text-black">
      <section className="border-b border-black/5 bg-white">
        <div className="mx-auto max-w-[1500px] px-4 py-8 md:px-10 lg:px-20">
          <div className="flex items-center gap-2 text-sm text-zinc-500">
            <Link to="/" className="hover:text-black">
              {isEn ? "Home" : "Acasă"}
            </Link>

            <ChevronRight className="h-4 w-4" />

            <span className="font-semibold text-black">
              {content.breadcrumb}
            </span>
          </div>

          <div className="mt-8 max-w-4xl">
            <h1 className="mt-5 font-display text-4xl font-black leading-tight md:text-6xl">
              {content.title}
            </h1>

            <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-600 md:text-lg">
              {content.intro}
            </p>

            <p className="mt-4 text-sm font-semibold text-zinc-500">
              {content.updated}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1500px] gap-8 px-4 py-10 md:px-10 lg:grid-cols-[280px_1fr] lg:px-20">
        <aside className="hidden lg:block">
          <div className="sticky top-24 rounded-[26px] border border-black/5 bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-zinc-100">
                <ShieldCheck className="h-5 w-5 text-lime-500" />
              </div>

              <div>
                <p className="font-black">{content.sidebarTitle}</p>
                <p className="text-xs text-zinc-500">
                  {content.sidebarDesc}
                </p>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm">
              {content.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="block text-zinc-600 transition hover:text-black"
                >
                  {section.title}
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="rounded-[30px] border border-black/5 bg-white p-6 shadow-[0_10px_50px_rgba(0,0,0,0.04)] md:p-10">
          <div className="space-y-10">
            {content.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28"
              >
                <h2 className="font-display text-2xl font-black text-black md:text-3xl">
                  {section.title}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.text.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-base leading-8 text-zinc-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}