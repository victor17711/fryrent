import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import { Users, Eye, Car, BarChart3, Lock } from "lucide-react";

const PLAN_BADGE = {
  basic: { label: "BASIC", className: "bg-zinc-200 text-zinc-700" },
  pro: { label: "PRO", className: "bg-lime-400 text-black" },
  business: { label: "BUSINESS", className: "bg-gradient-to-r from-orange-400 to-pink-500 text-white" },
};

export default function DashboardAnalytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/dashboard/analytics")
      .then((r) => setData(r.data))
      .catch((e) => setError(e.response?.data?.detail || "Eroare"));
  }, []);

  if (error) {
    return (
      <div className="mx-auto max-w-2xl text-center py-16" data-testid="analytics-locked">
        <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-[10px] bg-zinc-100">
          <Lock className="h-6 w-6 text-zinc-400" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-black">Plan Pro/Business necesar</h1>
        <p className="mt-2 text-zinc-600">Analitica vizitatorilor este disponibilă pentru companiile cu plan Pro sau Business. Contactează administratorul pentru upgrade.</p>
      </div>
    );
  }

  if (!data) return <p className="text-zinc-500">Se încarcă...</p>;

  const maxDay = Math.max(1, ...data.daily.map((d) => d.count));

  return (
    <div data-testid="dashboard-analytics">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="font-display text-3xl font-black flex items-center gap-3">
            Analitica vizitatorilor
            <span className={`rounded-[10px] px-2 py-0.5 text-[10px] font-black tracking-widest ${PLAN_BADGE[data.plan].className}`}>{PLAN_BADGE[data.plan].label}</span>
          </h1>
          <p className="mt-1 text-zinc-600">Statistici despre vizitatori și cele mai populare mașini</p>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatBox icon={Eye} label="Vizite (total)" value={data.total_visits} color="bg-black text-lime-400" />
        <StatBox icon={BarChart3} label="Vizite (30 zile)" value={data.visits_30d} color="bg-lime-400 text-black" />
        <StatBox icon={Users} label="Vizitatori unici" value={data.unique_visitors} color="bg-white text-black border border-black/10" />
        <StatBox icon={Car} label="Vizite mașini" value={data.car_visits} color="bg-zinc-900 text-white" />
      </div>

      <div className="mt-8 rounded-[10px] border border-black/5 bg-white p-6">
        <h2 className="font-display text-lg font-bold mb-4">Activitate (ultimele 30 zile)</h2>
        {data.daily.length === 0 ? (
          <p className="text-sm text-zinc-500">Niciun vizitator încă.</p>
        ) : (
          <div className="flex items-end gap-1 h-40">
            {data.daily.map((d) => (
              <div key={d.date} className="flex-1 flex flex-col items-center gap-1 group">
                <div
                  className="w-full bg-lime-400 hover:bg-lime-500 rounded-t-[6px] transition relative"
                  style={{ height: `${(d.count / maxDay) * 100}%` }}
                  title={`${d.date}: ${d.count}`}
                >
                  <span className="absolute -top-6 left-1/2 -translate-x-1/2 hidden group-hover:block text-[10px] font-bold bg-black text-white rounded px-1.5 py-0.5 whitespace-nowrap">
                    {d.count}
                  </span>
                </div>
                <span className="text-[9px] text-zinc-400 -rotate-45 origin-top-left h-3 mt-1">{d.date.slice(5)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 rounded-[10px] border border-black/5 bg-white p-6">
        <h2 className="font-display text-lg font-bold mb-4">Top mașini vizualizate</h2>
        {data.top_cars.length === 0 ? (
          <p className="text-sm text-zinc-500">Nicio mașină vizualizată încă.</p>
        ) : (
          <div className="divide-y divide-black/5">
            {data.top_cars.map((c, i) => (
              <Link to={`/cars/${c.slug || c.id}`} key={c.id} className="flex items-center gap-4 py-3 hover:bg-zinc-50 -mx-2 px-2 rounded-[10px]" data-testid={`top-car-${i}`}>
                <span className="font-display text-2xl font-black text-zinc-300 w-6 text-center">{i + 1}</span>
                <div className="h-12 w-16 overflow-hidden rounded-[10px] bg-zinc-100 flex-shrink-0">
                  {c.images?.[0] && <img src={c.images[0]} alt="" className="h-full w-full object-cover" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold truncate">{c.brand} {c.model}</p>
                  <p className="text-xs text-zinc-500">€{c.price_per_day} / zi · {c.year}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono-custom text-xl font-bold text-lime-600">{c.visits}</p>
                  <p className="text-[10px] text-zinc-400 uppercase">vizite</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ icon: Icon, label, value, color }) {
  return (
    <div className={`rounded-[10px] p-6 ${color}`}>
      <Icon className="h-6 w-6 opacity-80" />
      <p className="mt-3 text-xs font-bold uppercase tracking-wider opacity-80">{label}</p>
      <p className="mt-1 font-display text-3xl font-black">{value}</p>
    </div>
  );
}
