import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  Search,
} from "lucide-react";
import { useSEO, breadcrumbLd, itemListLd } from "../lib/seo";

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
  },
];

const categories = [
  "Toate",
  "Ghid util",
  "Sfaturi",
  "Mașini",
  "Aeroport",
  "Parteneri",
  "FRYRENT",
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("Toate");
  const [search, setSearch] = useState("");

  useSEO({
    title: "Blog FRYRENT — ghiduri și sfaturi despre chirie auto în Moldova",
    description:
      "Sfaturi utile, ghiduri și actualizări despre chirie auto în Moldova: cum alegi mașina potrivită, asigurări, livrare la aeroport, prețuri și mai mult.",
    keywords: "blog chirie auto, sfaturi rent a car, ghid inchiriere auto Moldova",
    path: "/blog",
    jsonLd: [
      breadcrumbLd([
        { name: "Acasă", url: "/" },
        { name: "Blog", url: "/blog" },
      ]),
      itemListLd(
        posts.slice(0, 10).map((p) => ({
          name: p.title,
          url: `/blog/${p.slug}`,
        }))
      ),
    ],
  });

  const featuredPost = posts[0];
  const sidePosts = posts.slice(1, 5);

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();

    return posts.filter((post) => {
      const categoryMatch =
        activeCategory === "Toate" || post.category === activeCategory;

      const searchMatch =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.desc.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, search]);

  return (
    <main className="bg-zinc-50 text-black">
      <section className="relative overflow-hidden bg-black text-white">
        <div className="absolute -right-28 top-10 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -left-28 bottom-0 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-4 py-14 md:px-10 lg:px-20 lg:py-20">
          <span className="inline-flex rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
            Blog FRYRENT
          </span>

          <div className="mt-6 grid gap-7 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <h1 className="max-w-4xl font-display text-4xl font-black leading-tight md:text-6xl">
                Ghiduri și sfaturi despre închirieri auto
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
                Informații utile pentru clienți și companii: rezervări,
                garanții, categorii auto, aeroport și recomandări practice.
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-[18px] border border-white/10 bg-white/10 px-4 py-3 backdrop-blur">
              <Search className="h-5 w-5 shrink-0 text-zinc-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Caută articole..."
                className="w-full border-0 bg-transparent text-sm text-white outline-none ring-0 placeholder:text-zinc-500 focus:border-0 focus:outline-none focus:ring-0 focus-visible:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-4 py-8 md:px-10 lg:px-20">
        <div className="flex gap-3 overflow-x-auto pb-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setActiveCategory(item)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-black transition ${
                activeCategory === item
                  ? "bg-black text-white"
                  : "bg-white text-zinc-600 shadow-sm hover:bg-lime-400 hover:text-black"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* FIRST BLOG SECTION */}
        <div className="mt-7 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <Link
            to={`/blog/${featuredPost.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-black/5 bg-white shadow-[0_15px_60px_rgba(0,0,0,0.06)]"
          >
            <div className="relative h-[260px] overflow-hidden bg-zinc-100 md:h-[360px]">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <span className="absolute left-5 top-5 rounded-full bg-lime-400 px-4 py-1.5 text-xs font-black text-black">
                Articol recomandat
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 md:p-8">
              <PostMeta post={featuredPost} />

              <h2 className="mt-4 font-display text-3xl font-black leading-tight md:text-5xl">
                {featuredPost.title}
              </h2>

              <p className="mt-4 line-clamp-3 text-base leading-relaxed text-zinc-600">
                {featuredPost.desc}
              </p>

              <span className="mt-6 inline-flex w-fit items-center gap-2 rounded-[14px] bg-black px-6 py-4 text-sm font-black text-white transition group-hover:bg-lime-400 group-hover:text-black">
                Citește articolul
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <div className="grid gap-4 sm:grid-cols-2">
            {sidePosts.map((post) => (
              <MiniBlogCard key={post.slug} post={post} />
            ))}
          </div>
        </div>

        {/* RECENT POSTS */}
        <div className="mt-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
              Articole recente
            </span>

            <h2 className="mt-4 font-display text-3xl font-black md:text-5xl">
              Ultimele postări
            </h2>
          </div>

          <p className="text-sm font-semibold text-zinc-500">
            {filteredPosts.length} articole găsite
          </p>
        </div>

        {filteredPosts.length > 0 ? (
          <div className="mt-7 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="mt-7 rounded-[28px] border border-black/5 bg-white p-8 text-center shadow-[0_10px_40px_rgba(0,0,0,0.04)]">
            <h3 className="font-display text-2xl font-black">
              Nu am găsit articole
            </h3>
            <p className="mt-2 text-sm text-zinc-500">
              Încearcă alt cuvânt sau selectează altă categorie.
            </p>
          </div>
        )}

        <div className="mt-14 overflow-hidden rounded-[34px] bg-black p-7 text-white md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="inline-flex rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
                Pentru companii
              </span>

              <h2 className="mt-5 max-w-3xl font-display text-3xl font-black md:text-5xl">
                Ai o companie de chirie auto?
              </h2>

              <p className="mt-4 max-w-2xl text-zinc-300">
                Listează automobilele pe FRYRENT și primește solicitări de la
                clienți care caută rapid o mașină de închiriat.
              </p>
            </div>

            <Link
              to="/register?role=company"
              className="inline-flex items-center justify-center gap-2 rounded-[16px] bg-lime-400 px-7 py-4 text-sm font-black text-black transition hover:bg-lime-500"
            >
              Devino partener
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function MiniBlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-[0_10px_35px_rgba(0,0,0,0.04)]"
    >
      <div className="h-[145px] overflow-hidden bg-zinc-100">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <PostMeta post={post} compact />

        <h3 className="mt-3 line-clamp-2 font-display text-lg font-black leading-tight">
          {post.title}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-zinc-600">
          {post.desc}
        </p>
      </div>
    </Link>
  );
}

function BlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-black/5 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
    >
      <div className="h-[220px] overflow-hidden bg-zinc-100">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <PostMeta post={post} />

        <h3 className="mt-4 font-display text-2xl font-black leading-tight">
          {post.title}
        </h3>

        <p className="mt-3 line-clamp-3 text-sm leading-7 text-zinc-600">
          {post.desc}
        </p>

        <span className="mt-5 inline-flex items-center gap-2 text-sm font-black text-black transition group-hover:text-lime-600">
          Citește mai mult
          <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}

function PostMeta({ post, compact = false }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 text-zinc-500 ${
        compact ? "text-[11px]" : "text-xs"
      }`}
    >
      <span className="rounded-full bg-zinc-100 px-3 py-1 font-black text-zinc-700">
        {post.category}
      </span>

      <span className="inline-flex items-center gap-1">
        <CalendarDays className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />
        {post.date}
      </span>

      <span>•</span>

      <span className="inline-flex items-center gap-1">
        <Clock3 className={compact ? "h-3 w-3" : "h-3.5 w-3.5"} />
        {post.readTime}
      </span>
    </div>
  );
}