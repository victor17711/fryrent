import { Link } from "react-router-dom";
import { Home, Search, ArrowRight, CarFront } from "lucide-react";
import { useI18n } from "../context/I18nContext";

export default function NotFoundPage() {
  const { lang } = useI18n();

  return (
    <div className="relative min-h-screen overflow-hidden bg-zinc-50">
      {/* Blur effects */}
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-lime-300/20 blur-3xl" />
      <div className="absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-zinc-300/30 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-[1500px] items-center px-4 py-20 md:px-10 lg:px-20">
        <div className="grid w-full items-center gap-14 lg:grid-cols-[1fr_480px]">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
              <CarFront className="h-3.5 w-3.5" />
              {lang === "en" ? "Page not found" : "Pagina nu există"}
            </div>

            <h1 className="mt-6 font-display text-6xl font-black leading-none text-black sm:text-7xl md:text-8xl">
              404
            </h1>

            <h2 className="mt-5 max-w-2xl font-display text-3xl font-black leading-tight text-black md:text-5xl">
              {lang === "en"
                ? "Oops... it looks like this page has disappeared."
                : "Ups... se pare că această pagină a dispărut."}
            </h2>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 md:text-lg">
              {lang === "en"
                ? "The accessed link is invalid or the page has been moved. You can return to the homepage or explore the available cars on the platform."
                : "Link-ul accesat este invalid sau pagina a fost mutată. Poți reveni pe pagina principală sau explora automobilele disponibile pe platformă."}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 rounded-[14px] bg-black px-6 py-3 text-sm font-black text-white transition hover:bg-lime-400 hover:text-black"
              >
                <Home className="h-4 w-4" />
                {lang === "en" ? "Homepage" : "Pagina principală"}
              </Link>

              <Link
                to="/cars"
                className="inline-flex items-center gap-2 rounded-[14px] bg-lime-400 px-6 py-3 text-sm font-black text-black transition hover:bg-lime-500"
              >
                {lang === "en"
                  ? "Explore cars"
                  : "Explorează mașinile"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">
            <div className="overflow-hidden rounded-[34px] border border-black/5 bg-white p-6 shadow-[0_20px_80px_rgba(0,0,0,0.08)] md:p-8">
              <div className="relative overflow-hidden rounded-[24px] bg-black p-8 text-white">
                <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-lime-400/20 blur-3xl" />
                <div className="absolute -bottom-10 -left-10 h-44 w-44 rounded-full bg-white/10 blur-3xl" />

                <div className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-[24px] bg-lime-400">
                    <Search className="h-6 w-6 text-black" />
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-black">
                    {lang === "en"
                      ? "Page not found"
                      : "Pagina nu a fost găsită"}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                    {lang === "en"
                      ? "Check if the entered link is correct or return to the platform's main pages."
                      : "Verifică dacă link-ul introdus este corect sau revino către paginile principale ale platformei."}
                  </p>

                  <div className="mt-8 grid gap-3">
                    <div className="rounded-[18px] border border-white/10 bg-white/5 p-4 backdrop-blur">
                      <p className="text-xs font-black uppercase tracking-wider text-lime-400">
                        {lang === "en" ? "Suggestion" : "Sugestie"}
                      </p>

                      <p className="mt-2 text-sm text-zinc-300">
                        {lang === "en"
                          ? "Use the main menu to quickly find the desired company or vehicle."
                          : "Folosește meniul principal pentru a găsi rapid compania sau automobilul dorit."}
                      </p>
                    </div>

                    <div className="rounded-[18px] border border-white/10 bg-white/5 p-4 backdrop-blur">
                      <p className="text-xs font-black uppercase tracking-wider text-lime-400">
                        {lang === "en"
                          ? "Quick navigation"
                          : "Navigare rapidă"}
                      </p>

                      <div className="mt-3 flex flex-wrap gap-2">
                        <Link
                          to="/cars"
                          className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-black transition hover:bg-lime-400"
                        >
                          {lang === "en" ? "Cars" : "Mașini"}
                        </Link>

                        <Link
                          to="/companies"
                          className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-black transition hover:bg-lime-400"
                        >
                          {lang === "en" ? "Companies" : "Companii"}
                        </Link>

                        <Link
                          to="/pricing-plans"
                          className="rounded-full bg-white px-3 py-1.5 text-xs font-bold text-black transition hover:bg-lime-400"
                        >
                          Pricing
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* END RIGHT */}
        </div>
      </div>
    </div>
  );
}