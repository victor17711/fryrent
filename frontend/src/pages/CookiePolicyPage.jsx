import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, ShieldCheck } from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function CookiePolicyPage() {
  const { lang } = useI18n();
  const isEn = lang === "en";

  const content = isEn
    ? {
        breadcrumb: "Cookie Policy",
        title: "Cookie Policy",
        intro:
          "This Cookie Policy explains how FRYRENT uses cookies and similar technologies to improve user experience, analyze traffic and optimize platform performance.",
        updated: "Last updated: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Cookie & Tracking",
        sections: [
          {
            id: "what",
            title: "1. What Are Cookie",
            text: [
              "Cookie are small text files stored on your device when you visit a website. They help websites remember information about your session, preferences and activity.",
              "Cookie may be temporary (session cookie) or stored for a longer period of time (persistent cookies).",
            ],
          },
          {
            id: "usage",
            title: "2. How FRYRENT Uses Cookies",
            text: [
              "FRYRENT uses cookies to improve platform functionality, remember user preferences, maintain sessions and optimize website performance.",
              "Cookies may also be used to analyze traffic, detect technical issues and improve user experience across devices.",
            ],
          },
          {
            id: "types",
            title: "3. Types of Cookies We Use",
            text: [
              "Essential cookies are required for the proper functioning of the platform, including login sessions, security and navigation.",
              "Analytics cookies help FRYRENT understand how users interact with the platform in order to improve usability and performance.",
              "Preference cookies may store selected language, settings or user preferences.",
            ],
          },
          {
            id: "thirdparty",
            title: "4. Third-Party Services",
            text: [
              "FRYRENT may use third-party services such as analytics tools, maps, embedded content or advertising integrations that may place their own cookies on user devices.",
              "These third-party services operate according to their own privacy and cookies policies.",
            ],
          },
          {
            id: "manage",
            title: "5. Managing Cookies",
            text: [
              "Users may manage or disable cookies through their browser settings.",
              "Disabling certain cookies may affect the functionality of the platform and some features may not work correctly.",
            ],
          },
          {
            id: "consent",
            title: "6. Cookie Consent",
            text: [
              "By continuing to use the FRYRENT platform, users agree to the use of cookies as described in this policy.",
              "Where legally required, FRYRENT may display a cookie consent banner allowing users to manage preferences.",
            ],
          },
          {
            id: "security",
            title: "7. Security and Data",
            text: [
              "Cookies used by FRYRENT do not intentionally store sensitive financial information such as payment card details.",
              "FRYRENT takes reasonable measures to ensure that cookies and related technologies are used securely.",
            ],
          },
          {
            id: "changes",
            title: "8. Changes to This Policy",
            text: [
              "FRYRENT may update this Cookies Policy periodically. The updated version will be published on this page.",
            ],
          },
          {
            id: "contact",
            title: "9. Contact",
            text: [
              "For questions regarding the use of cookies or this policy, users may contact FRYRENT through the contact page available on the platform.",
            ],
          },
        ],
      }
    : {
        breadcrumb: "Politica Cookies",
        title: "Politica Cookies",
        intro:
          "Această Politică Cookies explică modul în care FRYRENT utilizează cookies și tehnologii similare pentru îmbunătățirea experienței utilizatorilor, analiza traficului și optimizarea performanței platformei.",
        updated: "Ultima actualizare: 11.05.2026",
        sidebarTitle: "FRYRENT",
        sidebarDesc: "Cookies și monitorizare",
        sections: [
          {
            id: "ce-sunt",
            title: "1. Ce sunt cookies",
            text: [
              "Cookies sunt fișiere text de mici dimensiuni stocate pe dispozitivul utilizatorului atunci când acesta accesează un website. Acestea ajută website-urile să rețină informații despre sesiune, preferințe și activitate.",
              "Cookies pot fi temporare (cookies de sesiune) sau stocate pentru o perioadă mai lungă (cookies persistente).",
            ],
          },
          {
            id: "utilizare",
            title: "2. Cum utilizează FRYRENT cookies",
            text: [
              "FRYRENT utilizează cookies pentru îmbunătățirea funcționalității platformei, memorarea preferințelor utilizatorilor, menținerea sesiunilor și optimizarea performanței website-ului.",
              "Cookies pot fi utilizate și pentru analizarea traficului, detectarea problemelor tehnice și îmbunătățirea experienței utilizatorilor pe diferite dispozitive.",
            ],
          },
          {
            id: "tipuri",
            title: "3. Tipuri de cookies utilizate",
            text: [
              "Cookies esențiale sunt necesare pentru funcționarea corectă a platformei, inclusiv autentificare, securitate și navigare.",
              "Cookies de analiză ajută FRYRENT să înțeleagă modul în care utilizatorii interacționează cu platforma pentru îmbunătățirea performanței și utilizabilității.",
              "Cookies de preferințe pot stoca limba selectată, setările sau preferințele utilizatorului.",
            ],
          },
          {
            id: "terti",
            title: "4. Servicii terțe",
            text: [
              "FRYRENT poate utiliza servicii externe precum instrumente de analiză, hărți, conținut integrat sau integrări publicitare care pot plasa propriile cookies pe dispozitivele utilizatorilor.",
              "Aceste servicii externe funcționează conform propriilor politici de confidențialitate și cookies.",
            ],
          },
          {
            id: "gestionare",
            title: "5. Gestionarea cookies",
            text: [
              "Utilizatorii pot gestiona sau dezactiva cookies direct din setările browserului utilizat.",
              "Dezactivarea anumitor cookies poate afecta funcționalitatea platformei și anumite funcții pot să nu mai funcționeze corect.",
            ],
          },
          {
            id: "consimtamant",
            title: "6. Consimțământ",
            text: [
              "Prin continuarea utilizării platformei FRYRENT, utilizatorii sunt de acord cu utilizarea cookies conform acestei politici.",
              "Acolo unde legislația impune acest lucru, FRYRENT poate afișa un banner de consimțământ pentru cookies care permite gestionarea preferințelor utilizatorului.",
            ],
          },
          {
            id: "securitate",
            title: "7. Securitate și date",
            text: [
              "Cookies utilizate de FRYRENT nu sunt destinate stocării informațiilor financiare sensibile precum datele cardurilor bancare.",
              "FRYRENT adoptă măsuri rezonabile pentru utilizarea securizată a cookies și tehnologiilor asociate.",
            ],
          },
          {
            id: "modificari",
            title: "8. Modificarea politicii",
            text: [
              "FRYRENT poate actualiza periodic această Politică Cookies. Versiunea actualizată va fi publicată pe această pagină.",
            ],
          },
          {
            id: "contact",
            title: "9. Contact",
            text: [
              "Pentru întrebări privind utilizarea cookies sau această politică, utilizatorii pot contacta FRYRENT prin pagina de contact disponibilă pe platformă.",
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