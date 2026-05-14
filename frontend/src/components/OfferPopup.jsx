import { useEffect, useState, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, Sparkles, Users, Settings2, Fuel } from "lucide-react";
import { useI18n } from "../context/I18nContext";
import api from "../lib/api";

const INTERVAL_MS = 2 * 60 * 1000; // 2 minutes
const STORAGE_KEY = "fryrent_offer_seen";

export default function OfferPopup() {
  const location = useLocation();
  const { lang } = useI18n();

  const [offers, setOffers] = useState([]);
  const [current, setCurrent] = useState(null);
  const [visible, setVisible] = useState(false);

  const idxRef = useRef(0);

  const hiddenRoutes = /^\/(dashboard|admin|login|register)(\/|$)/;
  const shouldShow = !hiddenRoutes.test(location.pathname);

  useEffect(() => {
    if (!shouldShow) return;

    api
      .get("/cars/offers")
      .then((r) => setOffers(r.data))
      .catch(() => {});
  }, [shouldShow]);

  useEffect(() => {
    if (!shouldShow || offers.length === 0) return;

    let timer;

    const show = () => {
      const last = parseInt(sessionStorage.getItem(STORAGE_KEY) || "0", 10);

      if (Date.now() - last < 90 * 1000) return;

      const next = offers[idxRef.current % offers.length];

      idxRef.current += 1;

      setCurrent(next);
      setVisible(true);
    };

    timer = setTimeout(() => {
      show();
      timer = setInterval(show, INTERVAL_MS);
    }, 30 * 1000);

    return () => {
      if (timer) {
        clearTimeout(timer);
        clearInterval(timer);
      }
    };
  }, [shouldShow, offers]);

  const close = () => {
    sessionStorage.setItem(STORAGE_KEY, String(Date.now()));
    setVisible(false);
  };

  if (!shouldShow || !visible || !current) return null;

  const img =
    current.images?.[0] ||
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800";

  const transmissionLabel =
    current.transmission === "automatic"
      ? lang === "en"
        ? "Automatic"
        : "Automat"
      : lang === "en"
      ? "Manual"
      : "Manual";

  return (
    <div
      className="fixed bottom-3 right-3 z-[60] w-[calc(100vw-24px)] max-w-[440px] animate-fade-up sm:bottom-4 sm:right-4 sm:w-[360px] sm:max-w-[calc(100vw-32px)]"
      data-testid="offer-popup"
    >
      <div className="relative overflow-hidden rounded-[12px] border border-black/5 bg-white sm:rounded-[10px]">
        <button
          onClick={close}
          aria-label={lang === "en" ? "Close offer popup" : "Închide oferta"}
          className="absolute right-2 top-2 z-20 rounded-full border bg-white/90 p-1.5 backdrop-blur hover:bg-white"
          data-testid="offer-popup-close"
        >
          <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </button>

        <div className="flex flex-row sm:block">
          <div className="relative h-[126px] w-[152px] shrink-0 overflow-hidden bg-zinc-100 sm:h-44 sm:w-full">
            <img
              src={img}
              alt={`${current.brand || ""} ${current.model || ""}`}
              className="h-full w-full object-cover"
            />

            <div className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-[8px] bg-gradient-to-r from-orange-500 to-pink-500 px-2 py-0.5 text-[8px] font-black tracking-widest text-white sm:left-3 sm:top-3 sm:rounded-[10px] sm:px-2.5 sm:py-1 sm:text-[10px]">
              <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
              {lang === "en" ? "OFFER" : "OFERTĂ"}
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col justify-between p-3 pr-8 sm:block sm:p-4">
            <div className="min-w-0">
              <p className="truncate text-[8px] uppercase tracking-widest text-zinc-400 sm:text-[10px]">
                {current.company?.name}
              </p>

              <h3 className="mt-1 line-clamp-2 font-display text-[15px] font-black leading-tight text-black sm:text-lg">
                {current.brand} {current.model}
              </h3>

              <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[9px] text-zinc-600 sm:mt-2 sm:gap-3 sm:text-[11px]">
                <span className="flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-lime-500 sm:h-3 sm:w-3" />
                  {current.seats}
                </span>

                <span className="flex items-center gap-1">
                  <Settings2 className="h-3.5 w-3.5 text-lime-500 sm:h-3 sm:w-3" />
                  {transmissionLabel}
                </span>

                <span className="flex items-center gap-1">
                  <Fuel className="h-3.5 w-3.5 text-lime-500 sm:h-3 sm:w-3" />
                  {current.fuel}
                </span>
              </div>
            </div>

            <div className="mt-2 flex items-end justify-between gap-2 sm:mt-3">
              <div className="flex items-end gap-1">
                <p className="font-mono-custom text-[20px] font-bold leading-none text-red-500 sm:text-2xl">
                  €{current.price_per_day}
                </p>

                <p className="pb-[1px] text-[10px] text-zinc-600 sm:pb-[2px] sm:text-[18px]">
                  {lang === "en" ? "/ day" : "/ zi"}
                </p>
              </div>

              <Link
                to={`/cars/${current.slug || current.id}`}
                onClick={close}
                className="ml-auto shrink-0 rounded-[8px] bg-lime-400 px-2.5 py-1.5 text-[10px] font-bold text-black transition hover:bg-lime-500 sm:ml-0 sm:rounded-[10px] sm:px-4 sm:py-2.5 sm:text-sm"
                data-testid="offer-popup-cta"
              >
                <span className="sm:hidden">
                  {lang === "en" ? "View →" : "Vezi →"}
                </span>
                <span className="hidden sm:inline">
                  {lang === "en" ? "View offer →" : "Vezi oferta →"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}