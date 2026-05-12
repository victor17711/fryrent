import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";
import {
  Calendar,
  Phone,
  ChevronRight,
  Car,
  Building2,
  Clock3,
} from "lucide-react";
import { useSEO } from "../lib/seo";

const STATUS_LABEL = {
  pending: { label: "În așteptare", color: "bg-zinc-200 text-zinc-700" },
  confirmed: { label: "Confirmată", color: "bg-lime-400 text-black" },
  completed: { label: "Finalizată", color: "bg-blue-100 text-blue-700" },
  cancelled: { label: "Anulată", color: "bg-red-100 text-red-700" },
};

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useSEO({
    title: "Rezervările mele",
    description: "Vezi și gestionează rezervările tale FRYRENT.",
    path: "/my-bookings",
    noindex: true,
  });

  useEffect(() => {
    api
      .get("/bookings/me")
      .then((r) => setBookings(r.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div
      className="min-h-screen bg-zinc-50"
      data-testid="my-bookings-page"
    >
      <div className="mx-auto max-w-5xl px-4 py-10 lg:px-8">
        {/* Header */}
        <div className="relative overflow-hidden rounded-[24px] bg-black p-6 text-white md:p-8">
          <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-lime-400/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-52 w-52 rounded-full bg-white/10 blur-3xl" />

          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
              <Clock3 className="h-3.5 w-3.5" />
              ISTORIC
            </span>

            <h1 className="mt-4 font-display text-3xl font-black md:text-5xl">
              Rezervările mele
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
              Toate rezervările tale de pe FRYRENT, într-un format simplu și ușor de urmărit.
            </p>
          </div>
        </div>

        {loading ? (
          <div className="mt-8 space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-[190px] animate-pulse rounded-[22px] bg-white md:h-[130px]"
              />
            ))}
          </div>
        ) : bookings.length === 0 ? (
          <div className="mt-8 rounded-[22px] border border-dashed border-zinc-300 bg-white p-10 text-center md:p-16">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[16px] bg-lime-100">
              <Car className="h-7 w-7 text-lime-600" />
            </div>

            <p className="mt-4 font-display text-xl font-black">
              Nu ai încă rezervări
            </p>

            <p className="mt-2 text-sm text-zinc-500">
              Caută o mașină și fă prima ta rezervare.
            </p>

            <Link
              to="/cars"
              className="mt-5 inline-flex rounded-[10px] bg-lime-400 px-6 py-3 text-sm font-black text-black hover:bg-lime-500"
            >
              Caută mașini
            </Link>
          </div>
        ) : (
          <div className="mt-8 space-y-4">
            {bookings.map((b) => {
              const status = STATUS_LABEL[b.status] || {
                label: b.status,
                color: "bg-zinc-200 text-zinc-700",
              };

              return (
                <div
                  key={b.id}
                  className="overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
                  data-testid={`booking-${b.id}`}
                >
                  <div className="flex flex-col md:flex-row">
                    {/* Image */}
                    <Link
                      to={`/cars/${b.car_id}`}
                      className="relative block h-48 w-full overflow-hidden bg-zinc-100 md:h-auto md:w-44 md:flex-shrink-0"
                    >
                      {b.car?.images?.[0] ? (
                        <img
                          src={b.car.images[0]}
                          alt={`${b.car?.brand || ""} ${b.car?.model || ""}`}
                          className="h-full w-full object-cover transition duration-500 hover:scale-105"
                          loading="lazy"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-zinc-100">
                          <Car className="h-8 w-8 text-zinc-400" />
                        </div>
                      )}

                      <span
                        className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-black ${status.color}`}
                      >
                        {status.label}
                      </span>
                    </Link>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-4 md:p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="truncate font-display text-xl font-black text-black">
                            {b.car?.brand} {b.car?.model}
                          </h3>

                          {b.company && (
                            <Link
                              to={`/companies/${b.company.slug || b.company.id}`}
                              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-zinc-500 hover:text-lime-500"
                            >
                              <Building2 className="h-3.5 w-3.5" />
                              {b.company.name}
                            </Link>
                          )}
                        </div>

                        <div className="hidden text-right md:block">
                          <p className="font-mono-custom text-2xl font-black text-black">
                            €{Number(b.total_price || 0).toFixed(0)}
                          </p>

                          <p className="text-xs text-zinc-500">
                            total
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 grid gap-2 text-sm text-zinc-600 sm:grid-cols-2">
                        <div className="flex items-start gap-2 rounded-[12px] bg-zinc-50 p-3">
                          <Calendar className="mt-0.5 h-4 w-4 flex-shrink-0 text-lime-500" />

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                              Perioada
                            </p>

                            <p className="mt-0.5 font-semibold text-zinc-800">
                              {b.start_date} → {b.end_date}
                            </p>

                            <p className="text-xs text-zinc-500">
                              {b.days} zile
                            </p>
                          </div>
                        </div>

                        {b.company?.phone && (
                          <a
                            href={`tel:${b.company.phone}`}
                            className="flex items-start gap-2 rounded-[12px] bg-zinc-50 p-3 transition hover:bg-lime-50"
                          >
                            <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-lime-500" />

                            <div>
                              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                                Telefon companie
                              </p>

                              <p className="mt-0.5 font-semibold text-zinc-800">
                                {b.company.phone}
                              </p>
                            </div>
                          </a>
                        )}
                      </div>

                      {/* Mobile price + CTA */}
                      <div className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-4 md:hidden">
                        <div>
                          <p className="text-xs text-zinc-500">
                            Total
                          </p>

                          <p className="font-mono-custom text-2xl font-black text-black">
                            €{Number(b.total_price || 0).toFixed(0)}
                          </p>
                        </div>

                        <Link
                          to={`/cars/${b.car_id}`}
                          className="inline-flex items-center gap-1 rounded-[10px] bg-black px-4 py-2.5 text-sm font-bold text-white hover:bg-zinc-800"
                        >
                          Vezi
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>

                      {/* Desktop CTA */}
                      <div className="mt-auto hidden justify-end pt-4 md:flex">
                        <Link
                          to={`/cars/${b.car_id}`}
                          className="inline-flex items-center gap-1 text-sm font-bold text-zinc-500 hover:text-lime-500"
                        >
                          Vezi mașina
                          <ChevronRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}