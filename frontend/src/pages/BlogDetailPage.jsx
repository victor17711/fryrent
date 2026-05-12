import React from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Clock3,
  Car,
} from "lucide-react";

const posts = [
  {
    title: "Cum alegi corect o mașină de închiriat în Moldova",
    slug: "cum-alegi-corect-o-masina-de-inchiriat-in-moldova",
    desc: "Ghid rapid pentru alegerea mașinii potrivite în funcție de buget, traseu, număr de pasageri și durata închirierii.",
    category: "Ghid util",
    date: "11.05.2026",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop",
    content: [
      {
        title: "Alege mașina după scopul călătoriei",
        text: "Pentru deplasări prin oraș, un sedan sau hatchback este de obicei suficient: consum redus, parcare mai ușoară și cost mai accesibil. Pentru familie, drumuri lungi sau bagaje multe, un SUV, universal sau minibus poate fi o alegere mai comodă.",
      },
      {
        title: "Verifică prețul final",
        text: "Înainte de confirmare, întreabă compania dacă prețul include asigurarea, limita de kilometri, livrarea, returnarea, garanția și eventualele taxe suplimentare. Pe FRYRENT poți compara ofertele, dar confirmarea finală se face direct cu compania parteneră.",
      },
      {
        title: "Analizează condițiile de închiriere",
        text: "Verifică vârsta minimă a șoferului, vechimea permisului, documentele necesare, politica de combustibil și condițiile de anulare. Aceste detalii pot fi diferite de la o companie la alta.",
      },
    ],
  },
  {
    title: "Ce trebuie să verifici înainte să închiriezi o mașină",
    slug: "ce-trebuie-sa-verifici-inainte-sa-inchiriezi-o-masina",
    desc: "Documente, garanție, asigurare, kilometraj și alte detalii importante înainte de confirmarea rezervării.",
    category: "Sfaturi",
    date: "08.05.2026",
    readTime: "4 min",
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        title: "Verifică documentele necesare",
        text: "De regulă, ai nevoie de permis de conducere valabil, act de identitate sau pașaport și, în unele cazuri, un card bancar pentru garanție. Confirmă aceste cerințe înainte să mergi la preluarea mașinii.",
      },
      {
        title: "Inspectează mașina la preluare",
        text: "Fă poze sau video la exterior, interior, jante, parbriz și nivelul combustibilului. Dacă observi zgârieturi sau defecte, cere să fie menționate înainte de plecare.",
      },
      {
        title: "Clarifică garanția și asigurarea",
        text: "Întreabă cât este garanția, când se returnează și ce situații pot duce la reținerea acesteia. Verifică și ce tip de asigurare este inclusă în preț.",
      },
    ],
  },
  {
    title: "Avantajele rezervării printr-o platformă marketplace",
    slug: "avantajele-rezervarii-printr-o-platforma-marketplace",
    desc: "De ce este mai simplu să compari companii, prețuri și automobile într-un singur loc.",
    category: "FRYRENT",
    date: "04.05.2026",
    readTime: "5 min",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        title: "Compari ofertele mai rapid",
        text: "În loc să cauți separat fiecare companie, poți vedea mai multe automobile și oferte într-un singur loc. Astfel economisești timp și poți alege mai ușor opțiunea potrivită.",
      },
      {
        title: "Ai acces la mai multe categorii auto",
        text: "Pe o platformă marketplace poți găsi sedanuri, SUV-uri, hatchback-uri, minibusuri și alte categorii, în funcție de disponibilitatea companiilor partenere.",
      },
      {
        title: "Contact direct cu compania",
        text: "FRYRENT facilitează procesul de căutare și solicitare, iar detaliile finale ale rezervării sunt confirmate direct cu compania de chirie auto.",
      },
    ],
  },
  {
    title: "Sedan, SUV sau Minibus: ce alegi pentru călătoria ta?",
    slug: "sedan-suv-sau-minibus-ce-alegi",
    desc: "Alegerea categoriei potrivite poate face diferența între o experiență comodă și una obositoare.",
    category: "Mașini",
    date: "29.04.2026",
    readTime: "7 min",
    image:
      "https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        title: "Sedan pentru oraș și drumuri normale",
        text: "Un sedan este potrivit pentru deplasări zilnice, călătorii de business sau vacanțe scurte. Este confortabil, economic și ușor de condus.",
      },
      {
        title: "SUV pentru confort și drumuri lungi",
        text: "SUV-ul oferă spațiu mai mare, poziție înaltă la volan și confort sporit. Este potrivit pentru familie, bagaje sau drumuri mai dificile.",
      },
      {
        title: "Minibus pentru grupuri",
        text: "Dacă pleci cu mai multe persoane, un minibus poate fi cea mai practică alegere. Costul se împarte între pasageri, iar toți călătoresc împreună.",
      },
    ],
  },
  {
    title: "Închirieri auto pentru Aeroportul Chișinău",
    slug: "inchirieri-auto-pentru-aeroportul-chisinau",
    desc: "Ce trebuie să știi dacă vrei să preiei sau să returnezi mașina direct la aeroport.",
    category: "Aeroport",
    date: "21.04.2026",
    readTime: "3 min",
    image:
      "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        title: "Confirmă locația exactă",
        text: "Dacă vrei preluare de la Aeroportul Chișinău, verifică unde se întâlnește reprezentantul companiei cu tine și dacă există taxe suplimentare pentru livrare.",
      },
      {
        title: "Transmite ora zborului",
        text: "Este util să comunici ora de sosire și numărul zborului, ca partenerul să poată organiza mai bine predarea mașinii.",
      },
      {
        title: "Verifică procedura de returnare",
        text: "Unele companii permit returnarea la aeroport, iar altele pot solicita predarea într-o locație diferită. Confirmă acest lucru înainte de rezervare.",
      },
    ],
  },
  {
    title: "Cum pot companiile să atragă mai mulți clienți",
    slug: "cum-pot-companiile-sa-atraga-mai-multi-clienti",
    desc: "Recomandări pentru companiile de chirie auto care vor listări mai bune și conversii mai mari.",
    category: "Parteneri",
    date: "18.04.2026",
    readTime: "6 min",
    image:
      "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=1200&auto=format&fit=crop",
    content: [
      {
        title: "Folosiți poze clare și reale",
        text: "Fotografiile bune cresc încrederea clienților. Este recomandat ca fiecare automobil să aibă poze clare din exterior, interior și detalii importante.",
      },
      {
        title: "Actualizați prețurile și disponibilitatea",
        text: "Clienții apreciază informațiile corecte. Dacă o mașină nu este disponibilă sau prețul s-a schimbat, actualizarea rapidă ajută la evitarea neînțelegerilor.",
      },
      {
        title: "Răspundeți rapid la solicitări",
        text: "Un răspuns rapid poate face diferența între o rezervare confirmată și un client pierdut. Companiile active au șanse mai mari să obțină conversii.",
      },
    ],
  },
];

export default function BlogDetailPage() {
  const { slug } = useParams();

  const post = posts.find((item) => item.slug === slug);
  const relatedPosts = posts
    .filter((item) => item.slug !== slug)
    .slice(0, 3);

  if (!post) {
    return (
      <main className="min-h-screen bg-zinc-50 px-4 py-20 text-center text-black">
        <h1 className="font-display text-4xl font-black">
          Articolul nu a fost găsit
        </h1>

        <p className="mt-3 text-zinc-500">
          Articolul pe care îl cauți nu există sau a fost mutat.
        </p>

        <Link
          to="/blog"
          className="mt-7 inline-flex items-center gap-2 rounded-[14px] bg-black px-6 py-4 text-sm font-black text-white transition hover:bg-lime-400 hover:text-black"
        >
          <ArrowLeft className="h-4 w-4" />
          Înapoi la blog
        </Link>
      </main>
    );
  }

  return (
    <main className="bg-zinc-50 text-black">
      <section className="relative overflow-hidden bg-black text-white">
        <div className="absolute -right-28 top-10 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1100px] px-4 py-12 md:px-10 lg:py-20">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-black text-zinc-300 transition hover:text-lime-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Înapoi la blog
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-zinc-400">
            <span className="rounded-full bg-lime-400 px-4 py-1.5 text-xs font-black text-black">
              {post.category}
            </span>

            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {post.date}
            </span>

            <span>•</span>

            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-black leading-tight md:text-6xl">
            {post.title}
          </h1>

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-zinc-300 md:text-lg">
            {post.desc}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-4 py-10 md:px-10">
        <article className="overflow-hidden rounded-[32px] border border-black/5 bg-white shadow-[0_15px_60px_rgba(0,0,0,0.06)]">
          <img
            src={post.image}
            alt={post.title}
            className="h-[260px] w-full object-cover md:h-[480px]"
          />

          <div className="p-6 md:p-10">
            <div className="space-y-9">
              {post.content.map((block, index) => (
                <section key={index}>
                  <h2 className="font-display text-2xl font-black md:text-3xl">
                    {block.title}
                  </h2>

                  <p className="mt-3 text-base leading-8 text-zinc-700 md:text-lg">
                    {block.text}
                  </p>
                </section>
              ))}
            </div>

            <div className="mt-10 rounded-[26px] bg-black p-6 text-white md:p-8">
              <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-lime-400 text-black">
                    <Car className="h-6 w-6" />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-black">
                    Ai nevoie de o mașină?
                  </h3>

                  <p className="mt-2 max-w-xl text-sm leading-7 text-zinc-300">
                    Vezi ofertele disponibile pe FRYRENT și contactează direct
                    companiile de chirie auto.
                  </p>
                </div>

                <Link
                  to="/cars"
                  className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-lime-400 px-6 py-4 text-sm font-black text-black transition hover:bg-lime-500"
                >
                  Vezi mașini
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        <div className="mt-12">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
                Alte articole
              </span>
            </div>

            <Link
              to="/blog"
              className="inline-flex w-fit items-center gap-2 text-sm font-black text-black transition hover:text-lime-600"
            >
              Toate articolele
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="group overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.04)] transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(0,0,0,0.08)]"
              >
                <div className="h-[150px] overflow-hidden bg-zinc-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-500">
                    <span className="rounded-full bg-zinc-100 px-3 py-1 font-black text-zinc-700">
                      {item.category}
                    </span>
                    <span>{item.readTime}</span>
                  </div>

                  <h3 className="mt-3 line-clamp-2 font-display text-lg font-black leading-tight">
                    {item.title}
                  </h3>

                  <span className="mt-4 inline-flex items-center gap-2 text-sm font-black text-black transition group-hover:text-lime-600">
                    Citește
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}