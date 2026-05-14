import { useEffect, useState } from "react";
import api from "../../lib/api";
import {
  Car,
  Calendar,
  Banknote,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    total_cars: 0,
    active_bookings: 0,
    total_bookings: 0,
    revenue: 0,
  });
  const [recent, setRecent] = useState([]);
  const [company, setCompany] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((r) => setStats(r.data));
    api.get("/dashboard/bookings").then((r) => setRecent(r.data.slice(0, 5)));
    api.get("/dashboard/company").then((r) => setCompany(r.data));
  }, []);

  const cards = [
    {
      label: "Total mașini",
      value: stats.total_cars,
      icon: Car,
      color: "bg-lime-400 text-black",
      iconBox: "bg-black text-white",
      helper: "Flota ta listată",
    },
    {
      label: "Rezervări active",
      value: stats.active_bookings,
      icon: Calendar,
      color: "bg-black text-white",
      iconBox: "bg-lime-400 text-black",
      helper: "Cereri în desfășurare",
    },
    {
      label: "Total rezervări",
      value: stats.total_bookings,
      icon: TrendingUp,
      color: "bg-white text-black",
      iconBox: "bg-black text-lime-400",
      helper: "Rezervări primite",
    },
    {
      label: "Venit estimat",
      value: `€${(stats.revenue || 0).toFixed(0)}`,
      icon: Banknote,
      color: "bg-zinc-950 text-white",
      iconBox: "bg-white/10 text-lime-400",
      helper: "Total calculat",
    },
  ];

  return (
    <div data-testid="dashboard-overview">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <h1 className="font-display text-3xl font-black">
            Privire generală
          </h1>

          <p className="mt-1 text-zinc-600">
            Statistici și activitate recentă
          </p>
        </div>

        {company && <CompanyStatusBadge company={company} />}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => {
          const Icon = c.icon;

          return (
            <div
              key={i}
              className={`relative overflow-hidden rounded-[22px] border border-black/5 p-5 ${c.color}`}
            >
              <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-lime-400/10 blur-2xl" />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.18em] opacity-60">
                    {c.label}
                  </p>

                  <p className="mt-4 font-display text-4xl font-black leading-none">
                    {c.value}
                  </p>

                  <p className="mt-3 text-xs font-semibold opacity-60">
                    {c.helper}
                  </p>
                </div>

                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-[16px] ${c.iconBox}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 overflow-hidden rounded-[24px] border border-black/5 bg-white">
        <div className="flex items-center justify-between border-b border-black/5 px-5 py-4">
          <div>
            <h2 className="font-display text-xl font-black">
              Rezervări recente
            </h2>

            <p className="mt-1 text-xs font-semibold text-zinc-500">
              Ultimele cereri primite de compania ta
            </p>
          </div>

          <div className="hidden h-10 w-10 items-center justify-center rounded-[14px] bg-lime-100 md:flex">
            <Calendar className="h-5 w-5 text-lime-700" />
          </div>
        </div>

        {recent.length === 0 ? (
          <div className="p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[18px] bg-zinc-100">
              <Calendar className="h-7 w-7 text-zinc-400" />
            </div>

            <h3 className="mt-4 font-display text-xl font-black">
              Nicio rezervare încă
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
              Când clienții vor trimite cereri pentru mașinile tale, acestea
              vor apărea aici.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-black/5">
            {recent.map((b) => (
              <div
                key={b.id}
                className="grid gap-4 px-5 py-4 text-sm md:grid-cols-[1fr_auto] md:items-center"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[15px] bg-black text-lime-400">
                    <Car className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-black text-black">
                      {b.car?.brand} {b.car?.model}
                    </p>

                    <p className="mt-1 text-xs font-semibold text-zinc-500">
                      {b.full_name}
                    </p>

                    <p className="mt-1 text-xs text-zinc-400">
                      {b.start_date} → {b.end_date} · {b.days} zile
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 md:justify-end">
                  <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-black text-lime-700">
                    Rezervare
                  </span>

                  <p className="font-mono-custom text-xl font-black text-black">
                    €{b.total_price.toFixed(0)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function CompanyStatusBadge({ company }) {
  if (company.status === "pending") {
    return (
      <div
        className="inline-flex w-fit max-w-full items-center gap-2 rounded-[14px] border border-orange-200 bg-orange-50 px-4 py-2 text-sm font-black text-orange-700"
        data-testid="status-pending"
      >
        <Clock className="h-4 w-4 flex-shrink-0" />
        <span className="truncate">Cont în așteptare</span>
      </div>
    );
  }

  if (company.status === "rejected") {
    return (
      <div
        className="inline-flex w-fit max-w-full items-center gap-2 rounded-[14px] border border-red-200 bg-red-50 px-4 py-2 text-sm font-black text-red-700"
        data-testid="status-rejected"
      >
        <XCircle className="h-4 w-4 flex-shrink-0" />
        <span className="truncate">Cont respins</span>
      </div>
    );
  }

  if (company.status === "approved") {
    return (
      <div
        className="inline-flex w-fit max-w-full items-center gap-2 rounded-[14px] border border-lime-300 bg-lime-400 px-4 py-2 text-sm font-black text-black"
        data-testid="status-approved"
      >
        <CheckCircle className="h-4 w-4 flex-shrink-0" />
        <span className="truncate">Profil public activ</span>
      </div>
    );
  }

  return null;
}