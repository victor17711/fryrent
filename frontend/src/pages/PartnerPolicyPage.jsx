import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function PartnerPolicyPage() {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const content = isEn
    ? {
        breadcrumb: "Partner Policy",
        title: "Partner Companies Policy",
        intro:
          "This policy defines the rules, responsibilities and requirements applicable to car rental companies that use the FRYRENT platform to publish listings, receive booking requests and promote their services.",
        updated: "Last updated: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Partner Companies",
        sections: [
          {
            id: "eligibility",
            title: "1. Eligibility",
            text: [
              "Only legally operating car rental companies or authorized vehicle rental providers may register as partners on FRYRENT.",
              "FRYRENT may request additional verification documents including company registration data, identification details, licenses or proof of operational activity.",
            ],
          },
          {
            id: "accounts",
            title: "2. Company Accounts",
            text: [
              "Partner companies are responsible for maintaining accurate account information, contact details and vehicle listings.",
              "Accounts may be reviewed manually before public activation in order to maintain platform quality and user safety.",
            ],
          },
          {
            id: "listings",
            title: "3. Vehicle Listings",
            text: [
              "Companies must publish accurate and updated information regarding vehicles, including photos, prices, availability, technical details and rental conditions.",
              "Misleading, false, duplicated or outdated listings may be suspended or removed from the platform.",
            ],
          },
          {
            id: "pricing",
            title: "4. Pricing and Transparency",
            text: [
              "Displayed prices should reflect the actual rental cost communicated to clients, excluding only clearly specified optional services or deposits.",
              "Partner companies are responsible for informing clients about insurance, mileage limits, fuel policy, deposits and additional charges before confirming a reservation.",
            ],
          },
          {
            id: "requests",
            title: "5. Booking Requests",
            text: [
              "Companies should respond to booking requests within a reasonable timeframe and provide clear communication regarding availability and rental conditions.",
              "Repeatedly ignoring requests or providing inaccurate availability may affect listing visibility or account status.",
            ],
          },
          {
            id: "conduct",
            title: "6. Professional Conduct",
            text: [
              "Partner companies must communicate professionally with users and avoid abusive behavior, misleading sales practices or discriminatory conduct.",
              "FRYRENT may investigate complaints submitted by users regarding partner activity on the platform.",
            ],
          },
          {
            id: "responsibility",
            title: "7. Responsibility",
            text: [
              "Partner companies are fully responsible for vehicle condition, insurance, legal compliance, rental agreements, payments, deposits and interactions with clients.",
              "FRYRENT acts exclusively as a digital marketplace and intermediary platform.",
            ],
          },
          {
            id: "visibility",
            title: "8. Promotions and Visibility",
            text: [
              "FRYRENT may offer promotional placements, premium visibility or featured listings to partner companies according to available platform plans or campaigns.",
              "Visibility may depend on listing quality, response rate, account activity and compliance with platform standards.",
            ],
          },
          {
            id: "moderation",
            title: "9. Moderation and Suspension",
            text: [
              "FRYRENT reserves the right to edit, moderate, suspend or remove listings and accounts that violate platform policies, applicable laws or user safety standards.",
              "Serious or repeated violations may result in permanent account suspension.",
            ],
          },
          {
            id: "changes",
            title: "10. Policy Changes",
            text: [
              "FRYRENT may update this Partner Policy periodically. The latest version will always be available on this page.",
            ],
          },
          {
            id: "contact",
            title: "11. Contact",
            text: [
              "For partnership-related questions, companies may contact FRYRENT through the contact page or dedicated support channels.",
            ],
          },
        ],
      }
    : {
        breadcrumb: "Politica Parteneri",
        title: "Politica pentru Companii Partenere",
        intro:
          "Această politică stabilește regulile, responsabilitățile și cerințele aplicabile companiilor de chirie auto care utilizează platforma FRYRENT pentru publicarea ofertelor, primirea solicitărilor de rezervare și promovarea serviciilor.",
        updated: "Ultima actualizare: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Companii partenere",
        sections: [
          {
            id: "eligibilitate",
            title: "1. Eligibilitate",
            text: [
              "Doar companiile de chirie auto care activează legal sau furnizorii autorizați de servicii de închiriere automobile pot deveni parteneri FRYRENT.",
              "FRYRENT poate solicita documente suplimentare pentru verificare, inclusiv date de înregistrare ale companiei, informații de identificare, licențe sau dovezi privind activitatea desfășurată.",
            ],
          },
          {
            id: "conturi",
            title: "2. Conturile companiilor",
            text: [
              "Companiile partenere sunt responsabile pentru menținerea informațiilor corecte privind contul, datele de contact și automobilele listate.",
              "Conturile pot fi verificate manual înainte de activarea publică pentru menținerea calității platformei și siguranței utilizatorilor.",
            ],
          },
          {
            id: "listari",
            title: "3. Listarea automobilelor",
            text: [
              "Companiile trebuie să publice informații corecte și actualizate privind automobilele, inclusiv fotografii, prețuri, disponibilitate, caracteristici tehnice și condiții de închiriere.",
              "Anunțurile false, înșelătoare, duplicate sau neactualizate pot fi suspendate sau eliminate de pe platformă.",
            ],
          },
          {
            id: "preturi",
            title: "4. Prețuri și transparență",
            text: [
              "Prețurile afișate trebuie să reflecte costul real comunicat clienților, cu excepția serviciilor opționale sau garanțiilor specificate clar.",
              "Companiile partenere sunt responsabile pentru informarea clienților privind asigurarea, limita de kilometri, politica de combustibil, garanțiile și eventualele costuri suplimentare înainte de confirmarea rezervării.",
            ],
          },
          {
            id: "solicitari",
            title: "5. Solicitări de rezervare",
            text: [
              "Companiile trebuie să răspundă solicitărilor de rezervare într-un termen rezonabil și să ofere informații clare privind disponibilitatea și condițiile de închiriere.",
              "Ignorarea repetată a solicitărilor sau furnizarea unor informații incorecte poate afecta vizibilitatea listărilor sau statutul contului.",
            ],
          },
          {
            id: "comportament",
            title: "6. Conduită profesională",
            text: [
              "Companiile partenere trebuie să comunice profesional cu utilizatorii și să evite comportamentul abuziv, practicile înșelătoare sau discriminarea.",
              "FRYRENT poate investiga reclamațiile trimise de utilizatori privind activitatea partenerilor pe platformă.",
            ],
          },
          {
            id: "raspundere",
            title: "7. Responsabilitate",
            text: [
              "Companiile partenere sunt pe deplin responsabile pentru starea automobilelor, asigurare, respectarea legislației, contractele de închiriere, plăți, garanții și interacțiunile cu clienții.",
              "FRYRENT acționează exclusiv ca marketplace digital și platformă intermediară.",
            ],
          },
          {
            id: "promovare",
            title: "8. Promovare și vizibilitate",
            text: [
              "FRYRENT poate oferi poziționări promoționale, vizibilitate premium sau listări evidențiate companiilor partenere în funcție de planurile disponibile sau campaniile active.",
              "Vizibilitatea poate depinde de calitatea listărilor, rata de răspuns, activitatea contului și respectarea standardelor platformei.",
            ],
          },
          {
            id: "moderare",
            title: "9. Moderare și suspendare",
            text: [
              "FRYRENT își rezervă dreptul de a edita, modera, suspenda sau elimina listări și conturi care încalcă politicile platformei, legislația aplicabilă sau standardele de siguranță ale utilizatorilor.",
              "Încălcările grave sau repetate pot duce la suspendarea permanentă a contului.",
            ],
          },
          {
            id: "modificari",
            title: "10. Modificarea politicii",
            text: [
              "FRYRENT poate actualiza periodic această Politică pentru Companii Partenere. Cea mai recentă versiune va fi disponibilă pe această pagină.",
            ],
          },
          {
            id: "contact",
            title: "11. Contact",
            text: [
              "Pentru întrebări legate de parteneriate, companiile pot contacta FRYRENT prin pagina de contact sau canalele dedicate de suport.",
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