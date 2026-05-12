import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, FileText, ShieldCheck } from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function TermsPage() {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const content = isEn
    ? {
        breadcrumb: "Terms and Conditions",
        badge: "FRYRENT",
        title: "Terms and Conditions",
        intro:
          "These Terms and Conditions govern the use of the FRYRENT platform, a digital marketplace where car rental companies can list their vehicles and clients can search, compare and send booking requests.",
        updated: "Last updated: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Legal document",
        sections: [
          {
            id: "platform",
            title: "1. About FRYRENT",
            text: [
              "FRYRENT is an online platform that connects users with car rental companies. The platform allows clients to browse available vehicles, compare offers, send booking requests and contact partner companies.",
              "FRYRENT is not the owner of the listed vehicles, unless expressly stated otherwise. Vehicles, prices, availability and rental conditions are provided by partner companies.",
            ],
          },
          {
            id: "acceptance",
            title: "2. Acceptance of Terms",
            text: [
              "By accessing or using the FRYRENT website, you agree to these Terms and Conditions. If you do not agree with these terms, please stop using the platform.",
              "Users must use the platform lawfully, responsibly and without attempting to damage, overload or manipulate the website.",
            ],
          },
          {
            id: "users",
            title: "3. User Responsibilities",
            text: [
              "Users are responsible for providing correct and complete information when submitting a booking request, including name, phone number, email, rental period and any other required details.",
              "It is prohibited to submit false requests, use another person’s identity, send abusive messages, attempt fraud or use the platform in a way that may affect other users or partner companies.",
            ],
          },
          {
            id: "bookings",
            title: "4. Booking Requests",
            text: [
              "A booking request submitted through FRYRENT does not automatically represent a final confirmed rental. Final confirmation depends on the availability of the vehicle and the approval of the partner company.",
              "The partner company may contact the client to confirm details, rental period, required documents, deposit, insurance, payment method and other rental conditions.",
            ],
          },
          {
            id: "companies",
            title: "5. Partner Companies",
            text: [
              "Partner companies are responsible for the accuracy of the information they provide, including vehicle descriptions, photos, prices, availability, rental conditions and contact details.",
              "FRYRENT may review, moderate or remove listings that appear incomplete, misleading, outdated or contrary to the platform’s rules.",
            ],
          },
          {
            id: "prices",
            title: "6. Prices and Payments",
            text: [
              "Prices displayed on the platform may vary depending on the rental period, vehicle category, availability, season, additional services, deposit, insurance and the policies of each partner company.",
              "Unless FRYRENT expressly provides an online payment feature, payments, deposits, refunds and fiscal documents are handled directly between the client and the partner company.",
            ],
          },
          {
            id: "rental",
            title: "7. General Rental Conditions",
            text: [
              "Rental conditions may include minimum driver age, valid driving license, identity documents, deposit, mileage limits, fuel policy, insurance, late return fees and other rules established by the partner company.",
              "Clients must carefully check all rental conditions before confirming the rental directly with the partner company.",
            ],
          },
          {
            id: "liability",
            title: "8. Limitation of Liability",
            text: [
              "FRYRENT acts as a digital intermediary between clients and car rental companies. FRYRENT is not responsible for vehicle condition, delays, cancellations, price changes, unavailability, accidents, penalties or disputes between clients and partner companies.",
              "FRYRENT does not guarantee that all information displayed on the website is always complete, updated or error-free, although we may take measures to verify and moderate content.",
            ],
          },
          {
            id: "account",
            title: "9. Accounts and Company Listings",
            text: [
              "Companies may create accounts to list vehicles, manage offers and receive client requests. FRYRENT may approve, reject, suspend or remove company accounts if the information is incorrect, abusive or violates platform rules.",
              "Company accounts may be manually reviewed before public listing in order to protect users and maintain the quality of the platform.",
            ],
          },
          {
            id: "ip",
            title: "10. Intellectual Property",
            text: [
              "The FRYRENT name, website design, platform structure, texts, graphics and interface elements belong to FRYRENT or its partners, where applicable.",
              "Copying, distributing or using the platform content without permission is prohibited, except where allowed by law.",
            ],
          },
          {
            id: "changes",
            title: "11. Changes to These Terms",
            text: [
              "FRYRENT may update these Terms and Conditions at any time. The updated version will be published on this page and will apply from the moment of publication.",
            ],
          },
          {
            id: "contact",
            title: "12. Contact",
            text: [
              "For questions regarding these Terms and Conditions, users can contact FRYRENT through the contact page available on the website.",
            ],
          },
        ],
      }
    : {
        breadcrumb: "Termeni și Condiții",
        badge: "FRYRENT",
        title: "Termeni și Condiții",
        intro:
          "Acești Termeni și Condiții reglementează utilizarea platformei FRYRENT, un marketplace digital unde companiile de chirie auto își pot lista automobilele, iar clienții pot căuta, compara și trimite solicitări de rezervare.",
        updated: "Ultima actualizare: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Document legal",
        sections: [
          {
            id: "platforma",
            title: "1. Despre FRYRENT",
            text: [
              "FRYRENT este o platformă online care conectează utilizatorii cu companii de închirieri auto. Platforma permite clienților să vizualizeze automobile disponibile, să compare oferte, să trimită solicitări de rezervare și să contacteze companiile partenere.",
              "FRYRENT nu este proprietarul automobilelor listate pe platformă, cu excepția cazurilor în care acest lucru este menționat expres. Automobilele, prețurile, disponibilitatea și condițiile de închiriere sunt oferite de companiile partenere.",
            ],
          },
          {
            id: "acceptare",
            title: "2. Acceptarea termenilor",
            text: [
              "Prin accesarea sau utilizarea website-ului FRYRENT, acceptați acești Termeni și Condiții. Dacă nu sunteți de acord cu acești termeni, vă rugăm să încetați utilizarea platformei.",
              "Utilizatorii trebuie să folosească platforma în mod legal, responsabil și fără tentative de a afecta, suprasolicita sau manipula website-ul.",
            ],
          },
          {
            id: "utilizatori",
            title: "3. Responsabilitățile utilizatorilor",
            text: [
              "Utilizatorii sunt responsabili pentru furnizarea informațiilor corecte și complete atunci când trimit o solicitare de rezervare, inclusiv nume, telefon, email, perioada de închiriere și alte date necesare.",
              "Este interzisă transmiterea de solicitări false, folosirea identității altei persoane, trimiterea de mesaje abuzive, tentativa de fraudă sau utilizarea platformei într-un mod care poate afecta alți utilizatori ori companiile partenere.",
            ],
          },
          {
            id: "rezervari",
            title: "4. Solicitări de rezervare",
            text: [
              "O solicitare de rezervare transmisă prin FRYRENT nu reprezintă automat o rezervare final confirmată. Confirmarea finală depinde de disponibilitatea automobilului și de aprobarea companiei partenere.",
              "Compania parteneră poate contacta clientul pentru confirmarea detaliilor, perioadei de închiriere, documentelor necesare, garanției, asigurării, metodei de plată și altor condiții de închiriere.",
            ],
          },
          {
            id: "companii",
            title: "5. Companii partenere",
            text: [
              "Companiile partenere sunt responsabile pentru corectitudinea informațiilor furnizate, inclusiv descrieri auto, fotografii, prețuri, disponibilitate, condiții de închiriere și date de contact.",
              "FRYRENT poate verifica, modera sau elimina anunțurile care par incomplete, înșelătoare, neactualizate sau contrare regulilor platformei.",
            ],
          },
          {
            id: "preturi",
            title: "6. Prețuri și plăți",
            text: [
              "Prețurile afișate pe platformă pot varia în funcție de perioada de închiriere, categoria automobilului, disponibilitate, sezon, servicii suplimentare, garanție, asigurare și politicile fiecărei companii partenere.",
              "Dacă FRYRENT nu oferă în mod expres o funcționalitate de plată online, plățile, garanțiile, rambursările și documentele fiscale sunt gestionate direct între client și compania parteneră.",
            ],
          },
          {
            id: "inchiriere",
            title: "7. Condiții generale de închiriere",
            text: [
              "Condițiile de închiriere pot include vârsta minimă a șoferului, permis de conducere valabil, acte de identitate, garanție, limită de kilometri, politică de combustibil, asigurare, taxe pentru întârziere și alte reguli stabilite de compania parteneră.",
              "Clienții trebuie să verifice cu atenție toate condițiile înainte de confirmarea închirierii direct cu compania parteneră.",
            ],
          },
          {
            id: "raspundere",
            title: "8. Limitarea răspunderii",
            text: [
              "FRYRENT acționează ca intermediar digital între clienți și companiile de chirie auto. FRYRENT nu este responsabil pentru starea automobilului, întârzieri, anulări, modificări de preț, indisponibilitate, accidente, penalități sau dispute între clienți și companiile partenere.",
              "FRYRENT nu garantează că toate informațiile afișate pe website sunt permanent complete, actualizate sau lipsite de erori, deși poate lua măsuri pentru verificarea și moderarea conținutului.",
            ],
          },
          {
            id: "conturi",
            title: "9. Conturi și listări ale companiilor",
            text: [
              "Companiile pot crea conturi pentru a lista automobile, a administra oferte și a primi solicitări de la clienți. FRYRENT poate aproba, respinge, suspenda sau elimina conturile companiilor dacă informațiile sunt incorecte, abuzive sau încalcă regulile platformei.",
              "Conturile companiilor pot fi verificate manual înainte de listarea publică, pentru protecția utilizatorilor și menținerea calității platformei.",
            ],
          },
          {
            id: "proprietate",
            title: "10. Proprietate intelectuală",
            text: [
              "Denumirea FRYRENT, designul website-ului, structura platformei, textele, elementele grafice și interfața aparțin FRYRENT sau partenerilor săi, după caz.",
              "Copierea, distribuirea sau utilizarea conținutului platformei fără acord este interzisă, cu excepția cazurilor permise de lege.",
            ],
          },
          {
            id: "modificari",
            title: "11. Modificarea termenilor",
            text: [
              "FRYRENT poate actualiza acești Termeni și Condiții în orice moment. Versiunea actualizată va fi publicată pe această pagină și se va aplica din momentul publicării.",
            ],
          },
          {
            id: "contact",
            title: "12. Contact",
            text: [
              "Pentru întrebări privind acești Termeni și Condiții, utilizatorii pot contacta FRYRENT prin pagina de contact disponibilă pe website.",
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
                <p className="text-xs text-zinc-500">{content.sidebarDesc}</p>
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

          {/* <div className="mt-12 rounded-[24px] border border-lime-200 bg-lime-50 p-6">
            <p className="text-sm leading-7 text-zinc-700">
              {isEn
                ? "Note: This page is a general template for platform terms. For full legal compliance, FRYRENT may adapt it according to its company data, payment flow, privacy policy and applicable legislation."
                : "Notă: Această pagină este un model general de termeni pentru platformă. Pentru conformitate juridică completă, FRYRENT o poate adapta conform datelor companiei, fluxului de plată, politicii de confidențialitate și legislației aplicabile."}
            </p>
          </div> */}
        </div>
      </section>
    </main>
  );
}