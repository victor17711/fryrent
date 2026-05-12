import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Car, Calendar, Banknote, TrendingUp, Clock, CheckCircle, XCircle } from "lucide-react";

export default function DashboardOverview() {
  const [stats, setStats] = useState({ total_cars: 0, active_bookings: 0, total_bookings: 0, revenue: 0 });
  const [recent, setRecent] = useState([]);
  const [company, setCompany] = useState(null);

  useEffect(() => {
    api.get("/dashboard/stats").then((r) => setStats(r.data));
    api.get("/dashboard/bookings").then((r) => setRecent(r.data.slice(0, 5)));
    api.get("/dashboard/company").then((r) => setCompany(r.data));
  }, []);

  const cards = [
    { label: "Total mașini", value: stats.total_cars, icon: Car, color: "bg-lime-400 text-black" },
    { label: "Rezervări active", value: stats.active_bookings, icon: Calendar, color: "bg-black text-lime-400" },
    { label: "Total rezervări", value: stats.total_bookings, icon: TrendingUp, color: "bg-white text-black border border-black/10" },
    { label: "Venit estimat", value: `€${(stats.revenue || 0).toFixed(0)}`, icon: Banknote, color: "bg-zinc-900 text-white" },
  ];

  return (
    <div data-testid="dashboard-overview">
      <h1 className="font-display text-3xl font-black">Privire generală</h1>
      <p className="mt-1 text-zinc-600">Statistici și activitate recentă</p>

      {company && company.status === "pending" && (
        <div className="mt-6 rounded-[10px] border-2 border-orange-400 bg-orange-50 p-5 flex items-start gap-4" data-testid="status-pending">
          <Clock className="h-6 w-6 flex-shrink-0 text-orange-500" />
          <div>
            <h3 className="font-display font-bold">Cont în așteptare</h3>
            <p className="mt-1 text-sm text-zinc-700">Profilul companiei tale este în curs de revizuire de către administrator. După aprobare, mașinile tale vor fi vizibile public.</p>
          </div>
        </div>
      )}
      {company && company.status === "rejected" && (
        <div className="mt-6 rounded-[10px] border-2 border-red-400 bg-red-50 p-5 flex items-start gap-4" data-testid="status-rejected">
          <XCircle className="h-6 w-6 flex-shrink-0 text-red-500" />
          <div>
            <h3 className="font-display font-bold">Cont respins</h3>
            <p className="mt-1 text-sm text-zinc-700">Cererea ta a fost respinsă. Te rugăm să contactezi administratorul pentru detalii.</p>
          </div>
        </div>
      )}
      {company && company.status === "approved" && (
        <div className="mt-6 rounded-[10px] border border-lime-400 bg-lime-50 p-4 flex items-center gap-3" data-testid="status-approved">
          <CheckCircle className="h-5 w-5 text-lime-600" />
          <p className="text-sm font-bold">Cont aprobat · Profilul tău este public</p>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <div key={i} className={`rounded-[10px] p-6 ${c.color}`}>
            <c.icon className="h-6 w-6 opacity-80" />
            <p className="mt-3 text-xs font-bold uppercase tracking-wider opacity-80">{c.label}</p>
            <p className="mt-1 font-display text-3xl font-black">{c.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-[10px] border border-black/5 bg-white p-6">
        <h2 className="font-display text-lg font-bold mb-4">Rezervări recente</h2>
        {recent.length === 0 ? (
          <p className="text-sm text-zinc-500">Nicio rezervare încă.</p>
        ) : (
          <div className="divide-y divide-black/5">
            {recent.map((b) => (
              <div key={b.id} className="flex items-center justify-between py-3 text-sm">
                <div>
                  <p className="font-bold">{b.car?.brand} {b.car?.model} <span className="font-normal text-zinc-400">· {b.full_name}</span></p>
                  <p className="text-xs text-zinc-500">{b.start_date} → {b.end_date} ({b.days} zile)</p>
                </div>
                <p className="font-mono-custom font-bold text-lime-600">€{b.total_price.toFixed(0)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
