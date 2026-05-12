import { useEffect, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import {
  Sparkles,
  Lock,
  ImageIcon,
  Calendar,
  Euro,
  CheckCircle,
  XCircle,
  RefreshCcw,
} from "lucide-react";
import { toast } from "sonner";

export default function DashboardOffers() {
  const [cars, setCars] = useState([]);
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const load = () => {
    setLoading(true);

    Promise.all([
      api.get("/dashboard/cars"),
      api.get("/dashboard/company"),
    ])
      .then(([c, co]) => {
        setCars(c.data || []);
        setCompany(co.data || null);
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  const toggle = async (car, on) => {
    try {
      setUpdatingId(car.id);

      await api.put(`/dashboard/cars/${car.id}/offer`, null, {
        params: { on_offer: on },
      });

      toast.success(
        on
          ? `${car.brand} ${car.model} adăugată la ofertă`
          : `${car.brand} ${car.model} scoasă din ofertă`
      );

      setCars((prev) =>
        prev.map((item) =>
          item.id === car.id ? { ...item, on_offer: on } : item
        )
      );
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-5" data-testid="dashboard-offers-loading">
        <div className="h-28 animate-pulse rounded-[22px] bg-white" />
        <div className="h-96 animate-pulse rounded-[22px] bg-white" />
      </div>
    );
  }

  const plan = company?.plan || "basic";

  if (plan === "basic") {
    return (
      <div
        className="mx-auto max-w-2xl rounded-[24px] border border-black/5 bg-white px-6 py-16 text-center shadow-sm"
        data-testid="offers-locked"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[18px] bg-zinc-100">
          <Lock className="h-7 w-7 text-zinc-400" />
        </div>

        <h1 className="mt-5 font-display text-3xl font-black text-black">
          Plan Pro/Business necesar
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-600">
          Adăugarea de mașini la ofertă, cu popup automat pe site, este
          disponibilă pentru companiile cu plan Pro sau Business.
        </p>
      </div>
    );
  }

  const inOffer = cars.filter((c) => c.on_offer);
  const availableCars = cars.filter((c) => c.available !== false);
  const inactiveCars = cars.filter((c) => !c.on_offer);

  return (
    <div data-testid="dashboard-offers">
      {/* Header */}
      <div className="rounded-[24px] border border-black/5 bg-white p-5 shadow-sm md:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-[16px] bg-orange-100">
              <Sparkles className="h-7 w-7 text-orange-500" />
            </div>

            <div>
              <h1 className="font-display text-3xl font-black text-black">
                Oferte speciale
              </h1>

              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-600">
                Mașinile marcate ca ofertă apar într-un popup periodic pe site,
                o dată la 2 minute, în ordine aleatorie.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={load}
            className="inline-flex h-11 items-center justify-center rounded-[12px] bg-black px-5 text-sm font-black text-white transition hover:bg-zinc-800"
          >
            <RefreshCcw className="mr-2 h-4 w-4" />
            Reîncarcă
          </button>
        </div>

        {/* Stats */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <StatBox
            label="Total mașini"
            value={cars.length}
            icon={ImageIcon}
          />
          <StatBox
            label="Disponibile"
            value={availableCars.length}
            icon={CheckCircle}
          />
          <StatBox
            label="La ofertă"
            value={inOffer.length}
            icon={Sparkles}
            active
          />
        </div>
      </div>

      {/* Table */}
      <div className="mt-6 overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-sm">
        <div className="flex flex-col gap-2 border-b border-zinc-100 p-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-xl font-black text-black">
              Administrare oferte
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Activează sau dezactivează rapid ofertele pentru mașinile tale.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-orange-100 px-4 py-2 text-xs font-black text-orange-700">
            <Sparkles className="h-4 w-4" />
            {inOffer.length} active
          </div>
        </div>

        {cars.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[18px] bg-zinc-100">
              <ImageIcon className="h-8 w-8 text-zinc-400" />
            </div>

            <h3 className="mt-4 text-xl font-black text-black">
              Nu ai mașini adăugate
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Adaugă mașini în flotă pentru a le putea marca drept ofertă.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[900px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-zinc-100 bg-zinc-50 text-xs uppercase tracking-wider text-zinc-500">
                    <th className="px-5 py-4 font-black">Mașină</th>
                    <th className="px-5 py-4 font-black">An</th>
                    <th className="px-5 py-4 font-black">Preț/zi</th>
                    <th className="px-5 py-4 font-black">Disponibilitate</th>
                    <th className="px-5 py-4 font-black">Status ofertă</th>
                    <th className="px-5 py-4 text-right font-black">
                      Acțiune
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-zinc-100">
                  {cars.map((car) => (
                    <OfferTableRow
                      key={car.id}
                      car={car}
                      onToggle={toggle}
                      updating={updatingId === car.id}
                    />
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="grid gap-3 p-4 lg:hidden">
              {cars.map((car) => (
                <OfferMobileCard
                  key={car.id}
                  car={car}
                  onToggle={toggle}
                  updating={updatingId === car.id}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function StatBox({ label, value, icon: Icon, active = false }) {
  return (
    <div
      className={`rounded-[18px] border p-4 ${
        active
          ? "border-orange-200 bg-orange-50"
          : "border-zinc-100 bg-zinc-50"
      }`}
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            {label}
          </p>

          <p className="mt-1 font-display text-3xl font-black text-black">
            {value}
          </p>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-[14px] ${
            active ? "bg-orange-500 text-white" : "bg-white text-lime-500"
          }`}
        >
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

function OfferTableRow({ car, onToggle, updating }) {
  const active = !!car.on_offer;
  const available = car.available !== false;

  return (
    <tr
      className={`transition hover:bg-zinc-50 ${
        active ? "bg-orange-50/40" : "bg-white"
      }`}
      data-testid={`offer-row-${car.id}`}
    >
      <td className="px-5 py-4">
        <div className="flex items-center gap-3">
          <CarImage car={car} />

          <div className="min-w-0">
            <p className="truncate font-display text-base font-black text-black">
              {car.brand}{" "}
              <span className="text-zinc-500">{car.model}</span>
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              {car.body_type || "—"} · {car.seats || "—"} locuri
            </p>
          </div>
        </div>
      </td>

      <td className="px-5 py-4">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-zinc-700">
          <Calendar className="h-4 w-4 text-zinc-400" />
          {car.year}
        </div>
      </td>

      <td className="px-5 py-4">
        <div className="inline-flex items-center gap-1 font-mono-custom text-sm font-black text-black">
          <Euro className="h-4 w-4 text-lime-500" />
          {car.price_per_day}
          <span className="font-sans text-xs font-medium text-zinc-400">
            /zi
          </span>
        </div>
      </td>

      <td className="px-5 py-4">
        <AvailabilityBadge available={available} />
      </td>

      <td className="px-5 py-4">
        <OfferStatusBadge active={active} />
      </td>

      <td className="px-5 py-4 text-right">
        <OfferButton
          active={active}
          disabled={updating || !available}
          onClick={() => onToggle(car, !active)}
          updating={updating}
        />
      </td>
    </tr>
  );
}

function OfferMobileCard({ car, onToggle, updating }) {
  const active = !!car.on_offer;
  const available = car.available !== false;

  return (
    <div
      className={`rounded-[20px] border p-4 ${
        active ? "border-orange-300 bg-orange-50" : "border-zinc-100 bg-white"
      }`}
      data-testid={`offer-row-${car.id}`}
    >
      <div className="flex gap-3">
        <CarImage car={car} />

        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-base font-black text-black">
            {car.brand} <span className="text-zinc-500">{car.model}</span>
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            {car.year} · €{car.price_per_day}/zi
          </p>

          <div className="mt-3 flex flex-wrap gap-2">
            <AvailabilityBadge available={available} />
            <OfferStatusBadge active={active} />
          </div>
        </div>
      </div>

      <OfferButton
        active={active}
        disabled={updating || !available}
        onClick={() => onToggle(car, !active)}
        updating={updating}
        full
      />
    </div>
  );
}

function CarImage({ car }) {
  return (
    <div className="flex h-16 w-24 flex-shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-zinc-100">
      {car.images?.[0] ? (
        <img
          src={car.images[0]}
          alt={`${car.brand} ${car.model}`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <ImageIcon className="h-6 w-6 text-zinc-400" />
      )}
    </div>
  );
}

function AvailabilityBadge({ available }) {
  return available ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-100 px-3 py-1 text-xs font-black text-lime-700">
      <CheckCircle className="h-3.5 w-3.5" />
      Disponibilă
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-black text-zinc-500">
      <XCircle className="h-3.5 w-3.5" />
      Indisponibilă
    </span>
  );
}

function OfferStatusBadge({ active }) {
  return active ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-pink-500 px-3 py-1 text-xs font-black text-white">
      <Sparkles className="h-3.5 w-3.5" />
      La ofertă
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1 text-xs font-black text-zinc-500">
      Fără ofertă
    </span>
  );
}

function OfferButton({ active, disabled, onClick, updating, full = false }) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`${full ? "mt-4 w-full" : ""} inline-flex h-10 items-center justify-center rounded-[12px] px-4 text-sm font-black transition disabled:cursor-not-allowed disabled:opacity-50 ${
        active
          ? "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
          : "bg-orange-500 text-white hover:bg-orange-600"
      }`}
    >
      {updating
        ? "Se actualizează..."
        : active
        ? "Scoate din ofertă"
        : "+ Adaugă la ofertă"}
    </button>
  );
}