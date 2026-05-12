import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { ArrowRight, Search, ShieldCheck, Headphones, Zap, BadgeCheck, Car, MapPin, Star, Building2, Clock3, Sparkles, PhoneCall, CheckCircle2, } from "lucide-react";
import api from "../lib/api";
import CarCard from "../components/CarCard";
import CompanyCard from "../components/CompanyCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { useI18n } from "../context/I18nContext";
import { useSEO, breadcrumbLd, itemListLd, SITE_URL } from "../lib/seo";
import sedanIcon from "../assets/categories/sedan.png";
import suvIcon from "../assets/categories/suv.png";
import hatchbackIcon from "../assets/categories/hatchback.png";
import coupeIcon from "../assets/categories/coupe.png";
import universalIcon from "../assets/categories/universal.png";
import minibusIcon from "../assets/categories/minibus.png";

const HERO_SLIDES_KEY = (t) => [
  {
    image:
      "https://images.unsplash.com/photo-1762170904858-2c300210efac?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxzcG9ydCUyMGNhciUyMHNsZWVrfGVufDB8fHx8MTc3ODMzNjcyMXww&ixlib=rb-4.1.0&q=85",
    eyebrow: t("hero.s1.eyebrow"),
    title: t("hero.s1.title"),
    subtitle: t("hero.s1.subtitle"),
  },
  {
    image:
      "https://images.pexels.com/photos/29755711/pexels-photo-29755711.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    eyebrow: t("hero.s2.eyebrow"),
    title: t("hero.s2.title"),
    subtitle: t("hero.s2.subtitle"),
  },
  {
    image:
      "https://images.unsplash.com/photo-1772908586677-9d73eaf6b0b3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTV8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjYXIlMjBkcml2aW5nJTIwcm9hZHxlbnwwfHx8fDE3NzgzMzY3MjF8MA&ixlib=rb-4.1.0&q=85",
    eyebrow: t("hero.s3.eyebrow"),
    title: t("hero.s3.title"),
    subtitle: t("hero.s3.subtitle"),
  },
];

const CATEGORIES = [
  {
    name: "Sedan",
    icon: sedanIcon,
  },
  {
    name: "SUV",
    icon: suvIcon,
  },
  {
    name: "Hatchback",
    icon: hatchbackIcon,
  },
  {
    name: "Coupe",
    icon: coupeIcon,
  },
  {
    name: "Universal",
    icon: universalIcon,
  },
  {
    name: "Bus",
    icon: minibusIcon,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { t, lang } = useI18n();

  const [companies, setCompanies] = useState([]);
const [normalCars, setNormalCars] = useState([]);
  const [boostedCars, setBoostedCars] = useState([]);
  const [search, setSearch] = useState("");

  const HERO_SLIDES = HERO_SLIDES_KEY(t);

  useSEO({
    title:
      lang === "en"
        ? "Car rental in Moldova — compare 250+ cars from verified companies"
        : "Chirie auto în Moldova — compară 250+ mașini de la companii verificate",
    description:
      lang === "en"
        ? "FRYRENT is Moldova's #1 car rental marketplace. Compare 250+ cars, see real prices and reviews, book online in 60 seconds. Free Chișinău airport delivery."
        : "FRYRENT este marketplace-ul nr. 1 de chirie auto din Moldova. Compară 250+ mașini de la companii verificate, prețuri reale, recenzii și rezervare online în 60 de secunde. Livrare la aeroportul Chișinău.",
    keywords:
      "chirie auto Moldova, rent a car Moldova, închirieri auto Chișinău, chirie mașini Chișinău, rent a car aeroport Chișinău, FRYRENT, închiriere automobil Moldova",
    path: "/",
    lang,
    jsonLd: [
      breadcrumbLd([{ name: "Acasă", url: "/" }]),
      itemListLd(
        (companies || []).slice(0, 10).map((c) => ({
          name: c.name,
          url: `/companies/${c.slug || c.id}`,
        }))
      ),
    ],
  });

  useEffect(() => {
    api.get("/companies").then((r) => setCompanies(r.data)).catch(() => {});
    api
  .get("/cars", { params: { limit: 100, no_boost: true } })
  .then((r) => {
    // 12 normal (non-boosted) random cars
    const normal = r.data.slice(0, 12);
    setNormalCars(normal);
  })
  .catch(() => {});
    api
      .get("/cars/boosted", { params: { limit: 20 } })
      .then((r) => setBoostedCars(r.data))
      .catch(() => {});
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/cars${search ? `?search=${encodeURIComponent(search)}` : ""}`);
  };

  return (
    <div className="overflow-hidden bg-zinc-50" data-testid="home-page">
      {/* HERO SWIPER */}
      <section className="relative" data-testid="hero-section">
        <Swiper
          modules={[Autoplay, Navigation, Pagination, EffectFade]}
          effect="fade"
          autoplay={{ delay: 5500, disableOnInteraction: false }}
          loop
          pagination={{ clickable: true }}
          className="h-[520px] md:h-[620px]"
        >
          {HERO_SLIDES.map((s, i) => (
            <SwiperSlide key={i}>
              <div className="relative h-full w-full">
                <img
                  src={s.image}
                  alt={s.title}
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
                <div className="relative mx-auto flex h-full max-w-[1500px] flex-col justify-center px-2 md:px-10 lg:px-20 py-10 md:py-10">
                  <div className="mx-auto flex max-w-4xl animate-fade-up flex-col items-center text-center">
                    <span className="mb-4 inline-block rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-bold text-black">
                      {s.eyebrow}
                    </span>
                    <h1 className="font-display text-4xl font-black leading-tight text-white sm:text-5xl lg:text-7xl">
                      {s.title}
                    </h1>
                    <p className="mt-5 max-w-2xl text-base text-zinc-200 md:text-lg">
                      {s.subtitle}
                    </p>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                      <Button
                        asChild
                        className="rounded-[10px] bg-lime-400 px-7 py-6 text-base font-bold text-black hover:bg-lime-500"
                        data-testid="hero-cta-cars"
                      >
                        <Link to="/cars">
                          {t("nav.cars")}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                      <Button
                        asChild
                        variant="outline"
                        className="rounded-[10px] border-2 border-white bg-transparent px-7 py-[22px] text-base font-bold text-white hover:bg-white hover:text-black"
                      >
                        <Link to="/companies">{t("nav.companies")}
                        <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Search bar floating */}
        <div className="relative z-10 mx-auto -mt-10 max-w-5xl bg-transparent px-4 lg:px-8">
          <form
            onSubmit={handleSearch}
            className="rounded-[10px] border border-black/5 bg-white p-3 shadow-2xl md:p-4 lg:flex lg:items-center lg:gap-2"
            data-testid="home-search-form"
          >
            <div className="flex-1 lg:flex lg:items-center lg:gap-4">
              <div className="flex flex-1 items-center gap-3 px-3">
                <Search className="h-5 w-5 text-zinc-400" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("home.search.placeholder")}
                  className="border-0 bg-transparent px-0 text-base shadow-none focus-visible:ring-0"
                  data-testid="home-search-input"
                />
              </div>
            </div>
            <Button
              type="submit"
              className="mt-2 w-full rounded-[10px] bg-lime-400 py-6 text-base font-bold text-black hover:bg-lime-500 lg:mt-0 lg:w-auto lg:px-10"
              data-testid="home-search-btn"
            >
              {t("common.search")}
            </Button>
          </form>
        </div>
      </section>

      {/* QUICK TRUST BAR */}
      <section className="relative z-0 mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-0 md:pt-16">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <MiniStat icon={Car} value="250+" label="Mașini disponibile" />
          <MiniStat icon={Building2} value="50+" label="Companii verificate" />
          <MiniStat icon={Clock3} value="24/7" label="Rezervări online" />
          <MiniStat icon={Star} value="4.9" label="Rating mediu" accent />
        </div>
      </section>

            {/* BOOSTED CARS CAROUSEL */}
{boostedCars.length > 0 && (
  <section
    className="relative overflow-hidden bg-zinc-50"
    data-testid="boosted-cars-section"
  >
    <div className="absolute bottom-10 -right-24 h-[420px] w-[420px] rounded-full bg-lime-300/20 blur-3xl" />

    <div className="relative mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-16">
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
            <Zap className="h-3.5 w-3.5" />
            Boost
          </span>

          <h2 className="mt-5 font-display text-4xl font-black tracking-tight text-black md:text-5xl">
            Mașini promovate de companii
          </h2>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            Selecția de mașini boost-uite — vizibilitate maximă, oferte populare.
          </p>
        </div>

        <Link
          to="/cars"
          className="group inline-flex w-fit items-center gap-2 rounded-[16px] bg-lime-400 px-5 py-3 text-sm font-black text-black transition hover:bg-black hover:text-white"
        >
          Vezi toate mașinile

          <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </Link>
      </div>

      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        }}
        loop={boostedCars.length > 4}

        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
        className="boosted-swiper"
        data-testid="boosted-swiper"
      >
        {boostedCars.map((c) => (
          <SwiperSlide key={c.id} className="h-auto pb-2">
            <div className="relative h-full">
              <CarCard car={c} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  </section>
)}

      {/* CARS SECTION */}
      <section
        className="relative overflow-hidden"
        data-testid="featured-cars-section"
      >
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-lime-300/20 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-zinc-300/30 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 pt-5 pb-16">
          <SectionHeader
            eyebrow="Mașini disponibile"
            title="Mașini recomandate pentru orice drum"
            desc="Alege rapid din cele mai populare automobile listate de companiile partenere."
            actionText="Vezi toate mașinile"
            actionLink="/cars"
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {normalCars.map((c) => (
  <CarCard key={c.id} car={c} />
))}
          </div>
        </div>
      </section>

      {/* CATEGORY STRIP */}
      <section className="bg-black text-white">
        <div className="mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-16">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
                Categorii
              </span>
              <h2 className="mt-5 font-display text-4xl font-black md:text-5xl">
                Găsește mașina după stil
              </h2>
            </div>
            <Link
              to="/cars"
              className="inline-flex w-fit items-center gap-2 rounded-[16px] bg-white px-5 py-3 text-sm font-black text-black transition hover:bg-lime-400"
            >
              Explorează catalogul
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:grid-cols-6">
  {CATEGORIES.map((cat) => (
    <Link
      key={cat.name}
      to={`/cars?body_type=${cat.name.toLowerCase()}`}
      className="group rounded-[24px] border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:border-lime-400 hover:bg-lime-400 hover:text-black"
    >
      <img
        src={cat.icon}
        alt={cat.name}
        className="h-12 w-12 object-contain transition duration-300 group-hover:scale-110 group-hover:brightness-0"
      />

      <p className="font-display text-xl font-black">
        {cat.name}
      </p>

      <p className="mt-1 text-xs text-zinc-400 transition group-hover:text-black/70">
        Vezi ofertele
      </p>
    </Link>
  ))}
</div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative bg-white py-10">
        <div className="mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-10">
          <div className="mb-14 text-center">
            <span className="rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
              Cum funcționează
            </span>
            <h2 className="mt-5 font-display text-4xl font-black text-black md:text-5xl">
              Rezervare simplă în 3 pași
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <StepCard
              number="01"
              title="Alege mașina"
              desc="Filtrează după preț, caroserie, combustibil sau companie."
            />
            <StepCard
              number="02"
              title="Trimite cererea"
              desc="Completează datele și compania primește imediat solicitarea."
            />
            <StepCard
              number="03"
              title="Primești confirmarea"
              desc="Compania te contactează direct pentru detalii și preluare."
            />
          </div>
        </div>
      </section>

      {/* BOOSTED COMPANIES */}
      <section
        className="relative overflow-hidden bg-zinc-50 py-10"
        data-testid="featured-companies-section"
      >
        <div className="absolute bottom-20 -right-20 h-96 w-96 rounded-full bg-lime-300/20 blur-3xl" />

        <div className="relative mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-10">
          <SectionHeader
            eyebrow="Premium partners"
            title="Companii verificate și de încredere"
            desc="Colaborăm cu parteneri care oferă transparență, servicii rapide și flotă actualizată."
            actionText="Vezi toate companiile"
            actionLink="/companies"
            darkAction
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {companies.slice(0, 6).map((c) => (
              <CompanyCard key={c.id} company={c} />
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SPLIT */}
      <section className="bg-white py-6" data-testid="why-section">
        <div className="mx-auto grid max-w-[1500px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center px-2 md:px-10 lg:px-20 py-10 md:py-10">
          <div className="relative overflow-hidden rounded-[36px] bg-black p-8 text-white md:p-10">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-400/25 blur-3xl" />
            <div className="relative">
              <span className="rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
                De ce noi
              </span>
              <h2 className="mt-6 font-display text-4xl font-black leading-tight md:text-5xl">
                Tot ce ai nevoie pentru o închiriere sigură
              </h2>
              <p className="mt-5 text-zinc-300">
                Platforma conectează clienții cu companii locale, oferind o
                experiență rapidă, clară și modernă.
              </p>

              <div className="mt-8 grid gap-3">
                <BenefitLine text="Companii verificate" />
                <BenefitLine text="Rezervare fără plată online obligatorie" />
                <BenefitLine text="Contact direct cu operatorul" />
              </div>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <FeatureCard
              icon={ShieldCheck}
              title={t("home.why.title1")}
              desc={t("home.why.desc1")}
            />
            <FeatureCard
              icon={Zap}
              title={t("home.why.title2")}
              desc={t("home.why.desc2")}
            />
            <FeatureCard
              icon={Headphones}
              title={t("home.why.title3")}
              desc={t("home.why.desc3")}
            />
            <FeatureCard
              icon={PhoneCall}
              title="Contact rapid"
              desc="Poți contacta compania prin telefon, email sau mesagerii."
            />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="relative overflow-hidden bg-zinc-50 px-2 md:px-10 lg:px-20 py-10 md:py-10"
        data-testid="cta-companies"
      >
        <div className="mx-auto max-w-[1500px] overflow-hidden rounded-[40px] bg-black p-8 text-white md:p-14">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <span className="rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
                Pentru companii
              </span>
              <h2 className="mt-6 font-display text-4xl font-black leading-tight md:text-5xl">
                Ai o flotă auto? Listează compania ta pe platformă.
              </h2>
              <p className="mt-5 max-w-2xl text-zinc-300">
                Primești vizibilitate, cereri de rezervare și un profil modern
                pentru compania ta.
              </p>
            </div>

            <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur">
              <div className="grid gap-3">
                <CtaItem text="Profil public de companie" />
                <CtaItem text="Administrare flotă auto" />
                <CtaItem text="Cereri de rezervare online" />
              </div>

              <Button
                asChild
                className="mt-6 h-14 w-full rounded-[16px] bg-lime-400 text-base font-black text-black hover:bg-lime-500"
              >
                <Link to="/register?role=company">
                  {t("home.cta.btn")}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  desc,
  actionText,
  actionLink,
  darkAction = false,
}) {
  return (
    <div className="mb-12 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
          <Sparkles className="h-3.5 w-3.5" />
          {eyebrow}
        </span>
        <h2 className="mt-5 font-display text-4xl font-black tracking-tight text-black sm:text-5xl">
          {title}
        </h2>
        <p className="mt-4 text-base leading-relaxed text-zinc-600">{desc}</p>
      </div>

      <Link
        to={actionLink}
        className={`group inline-flex w-fit items-center gap-2 rounded-[16px] px-5 py-3 text-sm font-black transition ${
          darkAction
            ? "bg-lime-400 text-black hover:bg-black hover:text-white"
            : "bg-black text-white hover:bg-lime-400 hover:text-black"
        }`}
      >
        {actionText}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
      </Link>
    </div>
  );
}

function MiniStat({ icon: Icon, value, label, accent }) {
  return (
    <div
      className={`rounded-[24px] border p-5 shadow-sm ${
        accent
          ? "border-lime-400 bg-lime-400 text-black"
          : "border-black/5 bg-white text-black"
      }`}
    >
      <Icon className="h-5 w-5" />
      <p className="mt-4 font-display text-3xl font-black">{value}</p>
      <p className="mt-1 text-xs font-bold uppercase tracking-wider opacity-70">
        {label}
      </p>
    </div>
  );
}

function StepCard({ number, title, desc }) {
  return (
    <div className="group rounded-[30px] border border-black/5 bg-zinc-50 p-7 transition hover:bg-white">
      <span className="font-display text-5xl font-black text-lime-400">
        {number}
      </span>
      <h3 className="mt-5 font-display text-2xl font-black text-black">
        {title}
      </h3>
      <p className="mt-3 leading-relaxed text-zinc-600">{desc}</p>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }) {
  return (
    <div className="group rounded-[28px] border border-black/5 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition duration-300 hover:border-black/10">
      <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-zinc-100 text-lime-500 transition duration-300 group-hover:bg-black group-hover:text-lime-400">
        <Icon className="h-7 w-7" />
      </div>

      <h3 className="mt-5 font-display text-xl font-black tracking-tight text-black">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-zinc-500">
        {desc}
      </p>
    </div>
  );
}

function BenefitLine({ text }) {
  return (
    <div className="flex items-center gap-3 rounded-[16px] bg-white/10 px-4 py-3">
      <CheckCircle2 className="h-5 w-5 text-lime-400" />
      <span className="text-sm font-bold text-white">{text}</span>
    </div>
  );
}

function CtaItem({ text }) {
  return (
    <div className="flex items-center gap-3 rounded-[16px] bg-white/10 px-4 py-3">
      <BadgeCheck className="h-5 w-5 text-lime-400" />
      <span className="text-sm font-bold">{text}</span>
    </div>
  );
}