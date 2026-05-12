import { Link } from "react-router-dom";
import {
  Users,
  Fuel,
  Settings2,
  Zap,
} from "lucide-react";

import { useI18n } from "../context/I18nContext";

export default function CarCard({ car }) {
  const { lang } = useI18n();

  const img =
    car.images && car.images[0]
      ? car.images[0]
      : "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=800&fit=crop";

  const isBoost = !!(
    car.boost_until &&
    new Date(car.boost_until) > new Date()
  );

  return (
    <Link
      to={`/cars/${car.slug || car.id}`}
      className="car-card group relative block overflow-hidden rounded-[10px] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-500 hover:-translate-y-0.5"
      data-testid={`car-card-${car.id}`}
    >
      {/* IMAGE */}
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        <img
          src={img}
          alt={`${car.brand} ${car.model}`}
          className="car-card-image h-full w-full object-cover"
          loading="lazy"
        />

        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent opacity-60" />

        {/* BOOST */}
        {isBoost && (
          <div
            className="absolute -left-1 top-3 flex items-center gap-1 rounded-r-[10px] bg-gradient-to-r from-orange-500 to-pink-500 px-3 py-1 pr-4 text-[10px] font-black tracking-widest text-white shadow-lg"
            data-testid={`car-boost-${car.id}`}
          >
            <Zap className="h-3 w-3 fill-white" />
            BOOST
          </div>
        )}

        {/* YEAR */}
        <div className="absolute right-3 top-3 rounded-[10px] bg-white/90 px-2.5 py-1 text-[11px] font-bold text-black backdrop-blur-md">
          {car.year}
        </div>

        {/* COMPANY LOGO */}
        {car.company?.logo_url && (
          <div className="absolute bottom-3 right-3 inline-flex w-auto max-w-[110px] items-center justify-center overflow-hidden p-px">
            <img
              src={car.company.logo_url}
              alt={car.company.name}
              className="h-auto max-h-4 w-auto max-w-[100px] object-contain"
            />
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          {/* LEFT */}
          <div className="min-w-0 flex-1">
            <h3
              className="font-display text-lg font-black leading-tight tracking-tight"
              data-testid="car-name"
            >
              {car.brand}{" "}
              <span className="font-bold text-zinc-400">
                {car.model}
              </span>
            </h3>

            {car.company?.name && (
              <p className="mt-0.5 truncate text-xs text-zinc-500">
                {car.company.name}
              </p>
            )}
          </div>

          {/* PRICE */}
          <div className="text-right">
            <div className="font-mono-custom text-2xl font-black leading-none">
              €{car.price_per_day}
            </div>

            <div className="mt-0.5 text-[10px] text-zinc-400">
              {lang === "en" ? "/day" : "/zi"}
            </div>
          </div>
        </div>

        {/* SPECS */}
        <div className="mt-4 flex items-center gap-3 text-[11px] text-zinc-600">
          <span className="flex items-center gap-1">
            <Users className="h-3 w-3 text-lime-500" />
            {car.seats}
          </span>

          <span className="text-zinc-300">·</span>

          <span className="flex items-center gap-1">
            <Settings2 className="h-3 w-3 text-lime-500" />
            {car.transmission === "automatic"
              ? lang === "en"
                ? "Automatic"
                : "Auto"
              : lang === "en"
              ? "Manual"
              : "Manual"}
          </span>

          <span className="text-zinc-300">·</span>

          <span className="flex items-center gap-1">
            <Fuel className="h-3 w-3 text-lime-500" />
            {fuelLabel(car.fuel, lang)}
          </span>
        </div>

        {/* FOOTER */}
        <div className="mt-4 -mb-1 flex items-center justify-between border-t border-dashed border-zinc-200 pt-3 transition-colors group-hover:border-lime-300">
          <span className="text-[10px] uppercase tracking-widest text-lime-600">
            {lang === "en" ? "Available" : "Disponibilă"}
          </span>

          <span className="text-xs font-bold text-zinc-500 transition-all group-hover:translate-x-1 group-hover:text-lime-600">
            {lang === "en"
              ? "View details →"
              : "Vezi detalii →"}
          </span>
        </div>
      </div>
    </Link>
  );
}

function fuelLabel(f, lang) {
  if (lang === "en") {
    return {
      petrol: "Petrol",
      diesel: "Diesel",
      hybrid: "Hybrid",
      electric: "Electric",
    }[f] || f;
  }

  return {
    petrol: "Benzină",
    diesel: "Diesel",
    hybrid: "Hibrid",
    electric: "Electric",
  }[f] || f;
}