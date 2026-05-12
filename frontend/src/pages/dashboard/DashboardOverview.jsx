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
    },
    {
      label: "Rezervări active",
      value: stats.active_bookings,
      icon: Calendar,
      color: "bg-black text-lime-400",
    },
    {
      label: "Total rezervări",
      value: stats.total_bookings,
      icon: TrendingUp,
      color: "bg-white text-black border border-black/10",
    },
    {
      label: "Venit estimat",
      value: `€${(stats.revenue || 0).toFixed(0)}`,
      icon: Banknote,
      color: "bg-zinc-900 text-white",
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
        {cards.map((c, i) => (
          <div key={i} className={`rounded-[10px] p-6 ${c.color}`}>
            <c.icon className="h-6 w-6 opacity-80" />

            <p className="mt-3 text-xs font-bold uppercase tracking-wider opacity-80">
              {c.label}
            </p>

            <p className="mt-1 font-display text-3xl font-black">
              {c.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-[10px] border border-black/5 bg-white p-6">
        <h2 className="mb-4 font-display text-lg font-bold">
          Rezervări recente
        </h2>

        {recent.length === 0 ? (
          <p className="text-sm text-zinc-500">
            Nicio rezervare încă.
          </p>
        ) : (
          <div className="divide-y divide-black/5">
            {recent.map((b) => (
              <div
                key={b.id}
                className="flex items-center justify-between py-3 text-sm"
              >
                <div>
                  <p className="font-bold">
                    {b.car?.brand} {b.car?.model}{" "}
                    <span className="font-normal text-zinc-400">
                      · {b.full_name}
                    </span>
                  </p>

                  <p className="text-xs text-zinc-500">
                    {b.start_date} → {b.end_date} ({b.days} zile)
                  </p>
                </div>

                <p className="font-mono-custom font-bold text-lime-600">
                  €{b.total_price.toFixed(0)}
                </p>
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
        className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-orange-300 bg-orange-50 px-4 py-2 text-sm font-bold text-orange-700"
        data-testid="status-pending"
      >
        <Clock className="h-4 w-4 flex-shrink-0" />
        <span className="truncate">
          Cont în așteptare
        </span>
      </div>
    );
  }

  if (company.status === "rejected") {
    return (
      <div
        className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-red-300 bg-red-50 px-4 py-2 text-sm font-bold text-red-700"
        data-testid="status-rejected"
      >
        <XCircle className="h-4 w-4 flex-shrink-0" />
        <span className="truncate">
          Cont respins
        </span>
      </div>
    );
  }

  if (company.status === "approved") {
    return (
      <div
        className="inline-flex w-fit max-w-full items-center gap-2 rounded-full border border-lime-300 bg-lime-50 px-4 py-2 text-sm font-bold text-lime-700"
        data-testid="status-approved"
      >
        <CheckCircle className="h-4 w-4 flex-shrink-0" />
        <span className="truncate">
          Cont aprobat · Profil public
        </span>
      </div>
    );
  }

  return null;
}