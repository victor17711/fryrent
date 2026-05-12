import { Link } from "react-router-dom";
import {
  MapPin,
  Star,
  BadgeCheck,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

import { useI18n } from "../context/I18nContext";

export default function CompanyCard({ company }) {
  const { lang } = useI18n();

  return (
    <Link
      to={`/companies/${company.slug || company.id}`}
      className="group relative overflow-hidden rounded-[22px] border border-black/5 bg-white p-5 shadow-sm transition-all duration-500 hover:-translate-y-1"
      data-testid={`company-card-${company.id}`}
    >
      {/* Glow */}
      <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-lime-400/0 blur-3xl transition-all duration-500 group-hover:bg-lime-400/10" />

      {/* Top */}
      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 flex items-center gap-4">
          {/* Logo */}
          <div className="relative flex h-16 w-[90px] flex-shrink-0 items-center justify-center overflow-hidden rounded-[18px] border border-black/5 bg-zinc-50 px-2 sm:h-[72px] sm:w-[120px]">
            {company.logo_url ? (
              <img
                src={company.logo_url}
                alt={company.name}
                className="max-h-full w-full object-contain transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-lime-300 to-lime-500 font-display text-2xl font-black text-black">
                {company.name?.charAt(0)}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="truncate font-display text-lg font-black tracking-tight text-black">
                {company.name}
              </h3>

              {company.featured && (
                <BadgeCheck className="h-4 w-4 flex-shrink-0 text-lime-500" />
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-zinc-500">
              {company.city && (
                <span className="inline-flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-1 font-medium">
                  <MapPin className="h-3 w-3" />
                  {company.city}
                </span>
              )}

              {company.rating > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full bg-lime-100 px-2.5 py-1 font-bold text-lime-700">
                  <Star className="h-3 w-3 fill-lime-400 text-lime-400" />
                  {company.rating}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-zinc-100 transition-all duration-300 group-hover:bg-lime-400">
          <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-black" />
        </div>
      </div>

      {/* Bottom */}
      <div className="relative mt-5 flex items-center justify-between gap-3 border-t border-zinc-100 pt-4">
        <div className="flex items-center gap-2 text-xs text-zinc-500">
          <ShieldCheck className="h-4 w-4 text-lime-500" />

          <span className="font-medium">
            {lang === "en"
              ? "Verified company"
              : "Companie verificată"}
          </span>
        </div>

        {company.featured && (
          <span className="rounded-full bg-gradient-to-r from-lime-400 to-lime-300 px-3 py-1 text-[10px] font-black tracking-[0.18em] text-black">
            BOOST
          </span>
        )}
      </div>
    </Link>
  );
}