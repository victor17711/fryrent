import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd, faqLd } from "../lib/seo";

export default function FAQPage() {
  const { lang } = useI18n();
  const [openIndex, setOpenIndex] = useState(0);

  const FAQ_ITEMS =
    lang === "en"
      ? [
          {
            question: "How can I book a car?",
            answer:
              "To book a car, go to the catalog page, choose the desired vehicle, select pickup and return dates, choose the location, and complete the booking form. After submitting, the rental company will contact you for confirmation.",
          },
          {
            question: "Is online payment required?",
            answer:
              "No. The platform does not require online payment. After the booking is submitted, the rental company will contact you directly to confirm the reservation and payment details.",
          },
          {
            question: "Can I cancel a booking?",
            answer:
              "Yes, bookings can be canceled. To cancel, contact the rental company directly or check your reservations inside your account if you are logged in.",
          },
          {
            question: "What documents are required?",
            answer:
              "Usually you need an ID card or passport, a valid driving license, and sometimes a security deposit. Requirements may vary depending on the rental company.",
          },
          {
            question: "Can I choose pickup and return locations?",
            answer:
              "Yes. If the company offers multiple locations, you can select the pickup and return points directly in the booking form.",
          },
          {
            question: "Does the displayed price include all taxes?",
            answer:
              "The base price is calculated automatically depending on the selected period. Additional costs such as insurance or custom pickup locations may be added separately.",
          },
          {
            question: "Do I need an account to book?",
            answer:
              "No, you can submit a booking without creating an account. However, having an account gives you access to your reservation history and additional features.",
          },
          {
            question: "How long does confirmation take?",
            answer:
              "Most companies respond within a short time after the booking request is sent, depending on working hours and availability.",
          },
        ]
      : [
          {
            question: "Cum pot rezerva o mașină?",
            answer:
              "Pentru a rezerva o mașină, intră pe pagina de catalog, alege automobilul dorit, selectează data preluării, data returnării, locația și completează formularul de rezervare. După trimitere, compania te va contacta pentru confirmare.",
          },
          {
            question: "Este necesară plata online?",
            answer:
              "Nu. Platforma nu solicită plată online. După rezervare, compania de închirieri te contactează direct pentru confirmare și pentru stabilirea detaliilor de plată.",
          },
          {
            question: "Pot anula o rezervare?",
            answer:
              "Da, rezervarea poate fi anulată. Pentru anulare, trebuie să contactezi compania de la care ai rezervat mașina sau să verifici rezervările tale din cont, dacă ești autentificat.",
          },
          {
            question: "Ce documente sunt necesare pentru închiriere?",
            answer:
              "De obicei sunt necesare buletinul sau pașaportul, permisul de conducere valabil și, în unele cazuri, o garanție. Cerințele exacte pot depinde de fiecare companie.",
          },
          {
            question: "Pot alege locul de preluare și returnare?",
            answer:
              "Da. Dacă firma oferă mai multe locații, poți selecta locul de preluare și locul de returnare direct în formularul de rezervare.",
          },
          {
            question: "Prețul afișat include toate taxele?",
            answer:
              "Prețul de bază este calculat automat în funcție de perioada selectată. Costurile suplimentare precum asigurarea sau locațiile speciale de preluare pot fi adăugate separat.",
          },
          {
            question: "Este necesar un cont pentru rezervare?",
            answer:
              "Nu. Poți trimite o rezervare și fără cont. Totuși, un cont îți oferă acces la istoricul rezervărilor și la funcționalități suplimentare.",
          },
          {
            question: "Cât durează confirmarea unei rezervări?",
            answer:
              "Majoritatea companiilor răspund într-un timp scurt după trimiterea cererii, în funcție de programul de lucru și disponibilitate.",
          },
        ];

  useSEO({
    title:
      lang === "en"
        ? "FAQ — Car rental in Moldova"
        : "Întrebări frecvente despre chirie auto în Moldova",
    description:
      lang === "en"
        ? "Frequently asked questions about car rental in Moldova: how to book, required documents, cancellation, prices and online payment."
        : "Întrebări frecvente despre chirie auto Moldova: cum rezervi, documente necesare, anulare, prețuri, plată online și livrare aeroport.",
    keywords: "faq chirie auto, intrebari rent a car Moldova, conditii inchiriere auto",
    path: "/faq",
    lang,
    jsonLd: [
      breadcrumbLd([
        { name: "Acasă", url: "/" },
        { name: "FAQ", url: "/faq" },
      ]),
      faqLd(FAQ_ITEMS.map((it) => ({ q: it.question, a: it.answer }))),
    ],
  });

  return (
    <div
      className="min-h-screen bg-zinc-50"
      data-testid="faq-page"
    >
      {/* Hero */}
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-transparent to-transparent" />

        <div className="relative mx-auto max-w-5xl px-4 py-20 text-center lg:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[20px] bg-lime-400">
            <HelpCircle className="h-8 w-8 text-black" strokeWidth={2.5} />
          </div>

          <h1 className="mt-6 font-display text-4xl font-black text-white md:text-6xl">
            {lang === "en"
              ? "Frequently Asked Questions"
              : "Întrebări Frecvente"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-300 md:text-lg">
            {lang === "en"
              ? "Find answers to the most common questions about bookings, payments, companies and car rentals."
              : "Găsește rapid răspunsuri la cele mai comune întrebări despre rezervări, plăți, companii și închirieri auto."}
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14 lg:px-8">
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden rounded-[16px] border border-black/5 bg-white shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex(isOpen ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-zinc-50"
                  data-testid={`faq-item-${index}`}
                >
                  <span className="font-display text-base font-bold text-black md:text-lg">
                    {item.question}
                  </span>

                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-zinc-100 transition ${
                      isOpen ? "rotate-180 bg-lime-400 text-black" : ""
                    }`}
                  >
                    <ChevronDown className="h-5 w-5" />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-zinc-100 px-5 py-5">
                      <p className="text-sm leading-relaxed text-zinc-600 md:text-base">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}