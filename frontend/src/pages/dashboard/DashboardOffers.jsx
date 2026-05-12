import { useEffect, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { Sparkles, Lock } from "lucide-react";
import { toast } from "sonner";

export default function DashboardOffers() {
  const [cars, setCars] = useState([]);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([
      api.get("/dashboard/cars"),
      api.get("/dashboard/company"),
    ]).then(([c, co]) => { setCars(c.data); setCompany(co.data); })
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const toggle = async (car, on) => {
    try {
      await api.put(`/dashboard/cars/${car.id}/offer`, null, { params: { on_offer: on } });
      toast.success(on ? `${car.brand} ${car.model} adăugată la ofertă` : "Scoasă din ofertă");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  if (loading) return <p className="text-zinc-500">Se încarcă...</p>;

  const plan = company?.plan || "basic";
  if (plan === "basic") {
    return (
      <div className="mx-auto max-w-2xl text-center py-16" data-testid="offers-locked">
        <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-[10px] bg-zinc-100">
          <Lock className="h-6 w-6 text-zinc-400" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-black">Plan Pro/Business necesar</h1>
        <p className="mt-2 text-zinc-600">Adăugarea de mașini la ofertă (cu popup automat pe site) este disponibilă pentru companiile cu plan Pro sau Business.</p>
      </div>
    );
  }

  const inOffer = cars.filter((c) => c.on_offer);
  const others = cars.filter((c) => !c.on_offer);

  return (
    <div data-testid="dashboard-offers">
      <div className="flex items-center gap-3">
        <Sparkles className="h-7 w-7 text-orange-500" />
        <div>
          <h1 className="font-display text-3xl font-black">Oferte speciale</h1>
          <p className="text-zinc-600">Mașinile marcate ca ofertă apar într-un popup periodic pe site (o dată la 2 min, aleatoriu).</p>
        </div>
      </div>

      {inOffer.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 font-display text-lg font-bold flex items-center gap-2">
            <span className="rounded-[10px] bg-gradient-to-r from-orange-500 to-pink-500 px-2 py-0.5 text-xs font-black text-white">LA OFERTĂ</span>
            <span className="text-zinc-500 text-base font-normal">({inOffer.length})</span>
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {inOffer.map((c) => <OfferCarCard key={c.id} car={c} onToggle={toggle} active />)}
          </div>
        </section>
      )}

      <section className="mt-8">
        <h2 className="mb-3 font-display text-lg font-bold">Restul mașinilor <span className="text-zinc-500 text-base font-normal">({others.length})</span></h2>
        {others.length === 0 ? (
          <p className="text-sm text-zinc-500">Toate mașinile tale sunt la ofertă.</p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((c) => <OfferCarCard key={c.id} car={c} onToggle={toggle} />)}
          </div>
        )}
      </section>
    </div>
  );
}

function OfferCarCard({ car, onToggle, active }) {
  return (
    <div className={`relative overflow-hidden rounded-[10px] border bg-white transition ${active ? "border-orange-400 shadow-[0_8px_24px_rgba(249,115,22,0.15)]" : "border-black/5"}`} data-testid={`offer-row-${car.id}`}>
      {active && (
        <div className="absolute top-2 left-2 z-10 rounded-[10px] bg-gradient-to-r from-orange-500 to-pink-500 px-2 py-0.5 text-[10px] font-black tracking-widest text-white">
          ✦ ACTIVĂ
        </div>
      )}
      <div className="aspect-[16/9] overflow-hidden bg-zinc-100">
        {car.images?.[0] && <img src={car.images[0]} alt="" className="h-full w-full object-cover" />}
      </div>
      <div className="p-4">
        <p className="font-display font-bold">{car.brand} {car.model}</p>
        <p className="text-xs text-zinc-500">€{car.price_per_day}/zi · {car.year}</p>
        <button
          onClick={() => onToggle(car, !active)}
          className={`mt-3 w-full rounded-[10px] py-2 text-sm font-bold transition ${active ? "bg-zinc-100 text-zinc-700 hover:bg-zinc-200" : "bg-orange-500 text-white hover:bg-orange-600"}`}
          data-testid={`offer-toggle-${car.id}`}
        >
          {active ? "Scoate din ofertă" : "+ Adaugă la ofertă"}
        </button>
      </div>
    </div>
  );
}
