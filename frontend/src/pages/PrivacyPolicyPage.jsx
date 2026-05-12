import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function PrivacyPolicyPage() {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const content = isEn
    ? {
        breadcrumb: "Privacy Policy",
        title: "Privacy Policy",
        intro:
          "This Privacy Policy explains how FRYRENT collects, uses, stores and protects personal information when users access the platform, create accounts, submit booking requests or interact with partner companies.",
        updated: "Last updated: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Privacy & Data Protection",
        sections: [
          {
            id: "overview",
            title: "1. Overview",
            text: [
              "FRYRENT respects the privacy of its users and is committed to protecting personal data in accordance with applicable laws and best digital practices.",
              "By using the FRYRENT platform, users agree to the collection and processing of personal information as described in this Privacy Policy.",
            ],
          },
          {
            id: "data",
            title: "2. What Data We Collect",
            text: [
              "FRYRENT may collect personal information such as full name, email address, phone number, booking details, rental preferences and communication history.",
              "For company accounts, FRYRENT may collect company name, address, contact information, vehicle listings, images and account management details.",
            ],
          },
          {
            id: "usage",
            title: "3. How We Use Personal Data",
            text: [
              "Personal data is used to operate the platform, process booking requests, connect clients with partner companies and improve user experience.",
              "FRYRENT may also use information for support, moderation, fraud prevention, security monitoring and communication regarding platform updates or services.",
            ],
          },
          {
            id: "sharing",
            title: "4. Sharing Information",
            text: [
              "When a client submits a booking request, the relevant information may be shared with the selected partner company in order to process the rental request.",
              "FRYRENT does not sell personal information to third parties.",
            ],
          },
          {
            id: "cookies",
            title: "5. Cookies and Analytics",
            text: [
              "FRYRENT may use cookies, analytics tools and similar technologies to improve platform performance, understand user behavior and optimize the browsing experience.",
              "Users may disable cookies in their browser settings, although some features of the platform may not function correctly.",
            ],
          },
          {
            id: "security",
            title: "6. Data Security",
            text: [
              "FRYRENT takes reasonable technical and organizational measures to protect personal data against unauthorized access, loss, misuse or disclosure.",
              "Despite these measures, no online platform can guarantee absolute security of transmitted information.",
            ],
          },
          {
            id: "accounts",
            title: "7. Accounts and Company Profiles",
            text: [
              "Users are responsible for maintaining the confidentiality of their account credentials.",
              "FRYRENT may suspend or remove accounts that violate platform rules, submit false information or engage in abusive activity.",
            ],
          },
          {
            id: "rights",
            title: "8. User Rights",
            text: [
              "Users may request access, correction or deletion of their personal information where applicable.",
              "Users may also contact FRYRENT regarding questions related to personal data processing or privacy concerns.",
            ],
          },
          {
            id: "retention",
            title: "9. Data Retention",
            text: [
              "FRYRENT may retain personal information for as long as necessary to provide services, comply with legal obligations, resolve disputes or enforce platform policies.",
            ],
          },
          {
            id: "changes",
            title: "10. Changes to This Policy",
            text: [
              "FRYRENT may update this Privacy Policy from time to time. The updated version will be published on this page.",
            ],
          },
          {
            id: "contact",
            title: "11. Contact",
            text: [
              "For questions regarding this Privacy Policy or personal data processing, users may contact FRYRENT through the contact page available on the platform.",
            ],
          },
        ],
      }
    : {
        breadcrumb: "Politica de Confidențialitate",
        title: "Politica de Confidențialitate",
        intro:
          "Această Politică de Confidențialitate explică modul în care FRYRENT colectează, utilizează, stochează și protejează informațiile personale atunci când utilizatorii accesează platforma, creează conturi, trimit solicitări de rezervare sau interacționează cu companiile partenere.",
        updated: "Ultima actualizare: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Confidențialitate și protecția datelor",
        sections: [
          {
            id: "general",
            title: "1. Informații generale",
            text: [
              "FRYRENT respectă confidențialitatea utilizatorilor săi și se angajează să protejeze datele personale în conformitate cu legislația aplicabilă și bunele practici digitale.",
              "Prin utilizarea platformei FRYRENT, utilizatorii sunt de acord cu colectarea și procesarea informațiilor personale conform acestei Politici de Confidențialitate.",
            ],
          },
          {
            id: "date",
            title: "2. Ce date colectăm",
            text: [
              "FRYRENT poate colecta informații personale precum nume complet, adresă email, număr de telefon, detalii despre rezervări, preferințe de închiriere și istoricul comunicărilor.",
              "Pentru conturile companiilor, FRYRENT poate colecta denumirea companiei, adresa, informații de contact, automobile listate, imagini și date legate de administrarea contului.",
            ],
          },
          {
            id: "utilizare",
            title: "3. Cum folosim datele personale",
            text: [
              "Datele personale sunt utilizate pentru funcționarea platformei, procesarea solicitărilor de rezervare, conectarea clienților cu companiile partenere și îmbunătățirea experienței utilizatorilor.",
              "FRYRENT poate utiliza informațiile și pentru suport, moderare, prevenirea fraudelor, monitorizare de securitate și comunicări privind actualizările platformei sau serviciilor.",
            ],
          },
          {
            id: "partajare",
            title: "4. Distribuirea informațiilor",
            text: [
              "Atunci când un client transmite o solicitare de rezervare, informațiile relevante pot fi partajate cu compania parteneră selectată pentru procesarea cererii.",
              "FRYRENT nu vinde informațiile personale către terți.",
            ],
          },
          {
            id: "cookies",
            title: "5. Cookies și analiză",
            text: [
              "FRYRENT poate utiliza cookies, instrumente de analiză și tehnologii similare pentru îmbunătățirea performanței platformei, înțelegerea comportamentului utilizatorilor și optimizarea experienței de navigare.",
              "Utilizatorii pot dezactiva cookies din setările browserului, însă anumite funcționalități ale platformei pot să nu funcționeze corect.",
            ],
          },
          {
            id: "securitate",
            title: "6. Securitatea datelor",
            text: [
              "FRYRENT adoptă măsuri tehnice și organizaționale rezonabile pentru protejarea datelor personale împotriva accesului neautorizat, pierderii, utilizării abuzive sau divulgării.",
              "Cu toate acestea, nicio platformă online nu poate garanta securitatea absolută a informațiilor transmise prin internet.",
            ],
          },
          {
            id: "conturi",
            title: "7. Conturi și profiluri de companie",
            text: [
              "Utilizatorii sunt responsabili pentru păstrarea confidențialității datelor de autentificare ale contului.",
              "FRYRENT poate suspenda sau elimina conturile care încalcă regulile platformei, furnizează informații false sau desfășoară activități abuzive.",
            ],
          },
          {
            id: "drepturi",
            title: "8. Drepturile utilizatorilor",
            text: [
              "Utilizatorii pot solicita accesul, corectarea sau ștergerea informațiilor personale, acolo unde este aplicabil.",
              "De asemenea, utilizatorii pot contacta FRYRENT pentru întrebări legate de procesarea datelor personale sau confidențialitate.",
            ],
          },
          {
            id: "stocare",
            title: "9. Păstrarea datelor",
            text: [
              "FRYRENT poate păstra informațiile personale atât timp cât este necesar pentru furnizarea serviciilor, respectarea obligațiilor legale, soluționarea disputelor sau aplicarea politicilor platformei.",
            ],
          },
          {
            id: "modificari",
            title: "10. Modificarea politicii",
            text: [
              "FRYRENT poate actualiza periodic această Politică de Confidențialitate. Versiunea actualizată va fi publicată pe această pagină.",
            ],
          },
          {
            id: "contact",
            title: "11. Contact",
            text: [
              "Pentru întrebări privind această Politică de Confidențialitate sau procesarea datelor personale, utilizatorii pot contacta FRYRENT prin pagina de contact disponibilă pe platformă.",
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