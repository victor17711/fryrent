import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Building2, Users, Car, Clock, Star, Sparkles, MessageSquare } from "lucide-react";

export default function AdminOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/admin/stats").then((r) => setStats(r.data)).catch(() => setStats(null));
  }, []);

  if (!stats) return <p className="text-zinc-400">Se încarcă...</p>;

  const cards = [
    { label: "Utilizatori", value: stats.total_users, icon: Users, color: "bg-zinc-900" },
    { label: "Clienți", value: stats.total_clients, icon: Users, color: "bg-zinc-900" },
    { label: "Companii (total)", value: stats.total_companies, icon: Building2, color: "bg-zinc-900" },
    { label: "Aprobate", value: stats.approved_companies, icon: Building2, color: "bg-lime-400 text-black" },
    { label: "În așteptare", value: stats.pending_companies, icon: Clock, color: "bg-orange-500" },
    { label: "Respinse", value: stats.rejected_companies, icon: Building2, color: "bg-red-500" },
    { label: "Featured (Boost)", value: stats.featured_companies, icon: Sparkles, color: "bg-zinc-900" },
    { label: "Mașini", value: stats.total_cars, icon: Car, color: "bg-zinc-900" },
    { label: "Rezervări", value: stats.total_bookings, icon: Clock, color: "bg-zinc-900" },
    { label: "Recenzii", value: stats.total_reviews, icon: MessageSquare, color: "bg-zinc-900" },
  ];

  return (
    <div data-testid="admin-overview">
      <h1 className="font-display text-3xl font-black">Admin Overview</h1>
      <p className="mt-1 text-zinc-400">Privire generală asupra platformei</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {cards.map((c, i) => (
          <div key={i} className={`rounded-[10px] p-5 ${c.color}`}>
            <c.icon className="h-5 w-5 opacity-80" />
            <p className="mt-2 text-xs font-bold uppercase tracking-wider opacity-80">{c.label}</p>
            <p className="mt-1 font-display text-3xl font-black">{c.value}</p>
          </div>
        ))}
      </div>

      {stats.pending_companies > 0 && (
        <div className="mt-10 rounded-[10px] bg-orange-500/10 border border-orange-500 p-6">
          <div className="flex items-center gap-3">
            <Clock className="h-5 w-5 text-orange-400" />
            <p className="font-display text-lg font-bold">Ai {stats.pending_companies} compani{stats.pending_companies === 1 ? "e" : "i"} în așteptare</p>
          </div>
          <p className="mt-2 text-sm text-zinc-400">Revizuiește-le și aprobă/respinge la secțiunea Companii.</p>
        </div>
      )}
    </div>
  );
}
