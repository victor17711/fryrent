import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../lib/api";
import {
  Users,
  Eye,
  Car,
  BarChart3,
  Lock,
  TrendingUp,
  Activity,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";

const PLAN_BADGE = {
  basic: { label: "BASIC", className: "bg-zinc-200 text-zinc-700" },
  pro: { label: "PRO", className: "bg-lime-400 text-black" },
  business: {
    label: "BUSINESS",
    className: "bg-gradient-to-r from-orange-400 to-pink-500 text-white",
  },
};

export default function DashboardAnalytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/dashboard/analytics")
      .then((r) => setData(r.data))
      .catch((e) => setError(e.response?.data?.detail || "Eroare"));
  }, []);

  const chartData = useMemo(() => {
    if (!data?.daily) return [];
    return normalizeLast30Days(data.daily);
  }, [data]);

  if (error) {
    return (
      <div
        className="mx-auto max-w-2xl rounded-[24px] border border-black/5 bg-white px-6 py-16 text-center shadow-sm"
        data-testid="analytics-locked"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[18px] bg-zinc-100">
          <Lock className="h-7 w-7 text-zinc-400" />
        </div>

        <h1 className="mt-5 font-display text-3xl font-black text-black">
          Plan Pro/Business necesar
        </h1>

        <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-zinc-600">
          Analitica vizitatorilor este disponibilă pentru companiile cu plan Pro
          sau Business. Contactează administratorul pentru upgrade.
        </p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="space-y-5" data-testid="analytics-loading">
        <div className="h-28 animate-pulse rounded-[24px] bg-white" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-[22px] bg-white" />
          ))}
        </div>
        <div className="h-96 animate-pulse rounded-[24px] bg-white" />
      </div>
    );
  }

  const plan = PLAN_BADGE[data.plan] || PLAN_BADGE.basic;
  const maxDay = Math.max(1, ...chartData.map((d) => d.count));
  const bestDay = chartData.reduce(
    (best, item) => (item.count > best.count ? item : best),
    { count: 0, date: "-" }
  );

  return (
    <div data-testid="dashboard-analytics">
      {/* Header */}
      <div className="relative overflow-hidden rounded-[28px] bg-black p-6 text-white shadow-2xl">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-black">
              <Activity className="h-4 w-4" />
              Analitică
            </div>

            <h1 className="mt-5 flex flex-wrap items-center gap-3 font-display text-3xl font-black md:text-4xl">
              Analitica vizitatorilor
              <span
                className={`rounded-[10px] px-3 py-1 text-[10px] font-black tracking-widest ${plan.className}`}
              >
                {plan.label}
              </span>
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
              Monitorizează vizitele, activitatea în ultimele 30 de zile și cele
              mai populare mașini din flota ta.
            </p>
          </div>

          <div className="rounded-[22px] border border-white/10 bg-white/5 p-5 backdrop-blur">
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
              Cea mai activă zi
            </p>

            <p className="mt-2 font-display text-2xl font-black text-lime-400">
              {bestDay.count} vizite
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              {formatDate(bestDay.date)}
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatBox
          icon={Eye}
          label="Vizite totale"
          value={data.total_visits}
          desc="Toate vizitele înregistrate"
          className="bg-black text-white"
          iconClass="bg-lime-400 text-black"
        />

        <StatBox
          icon={BarChart3}
          label="Vizite 30 zile"
          value={data.visits_30d}
          desc="Activitate recentă"
          className="bg-lime-400 text-black"
          iconClass="bg-black text-lime-400"
        />

        <StatBox
          icon={Users}
          label="Vizitatori unici"
          value={data.unique_visitors}
          desc="Persoane distincte"
          className="bg-white text-black"
          iconClass="bg-zinc-100 text-black"
        />

        <StatBox
          icon={Car}
          label="Vizite mașini"
          value={data.car_visits}
          desc="Vizualizări pe automobile"
          className="bg-white text-black"
          iconClass="bg-zinc-100 text-lime-600"
        />
      </div>

      {/* Main grid */}
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        {/* Activity */}
        <div className="rounded-[28px] border border-black/5 bg-white p-5 shadow-sm md:p-6">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
              <h2 className="font-display text-2xl font-black text-black">
                Activitate în ultimele 30 zile
              </h2>

              <p className="mt-1 text-sm text-zinc-500">
                Evoluția vizitelor zilnice în platformă.
              </p>
            </div>

            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-lime-100 px-4 py-2 text-xs font-black text-lime-700">
              <TrendingUp className="h-4 w-4" />
              {data.visits_30d} vizite
            </div>
          </div>

          {chartData.every((d) => d.count === 0) ? (
            <EmptyState text="Niciun vizitator în ultimele 30 zile." />
          ) : (
            <>
              <AreaChart data={chartData} maxValue={maxDay} />

              <div className="mt-7">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-black uppercase tracking-wider text-zinc-500">
                    Distribuție pe zile
                  </p>

                  <p className="text-xs text-zinc-400">
                    Hover/click pe bare pentru detalii
                  </p>
                </div>

                <BarChart data={chartData} maxValue={maxDay} />
              </div>
            </>
          )}
        </div>

        {/* Side stats */}
        <div className="space-y-6">
          <div className="rounded-[28px] border border-black/5 bg-white p-6 shadow-sm">
            <h2 className="font-display text-xl font-black text-black">
              Rezumat rapid
            </h2>

            <div className="mt-5 space-y-3">
              <MiniMetric
                icon={Eye}
                label="Vizite profil"
                value={data.profile_visits}
              />
              <MiniMetric
                icon={Car}
                label="Vizite mașini"
                value={data.car_visits}
              />
              <MiniMetric
                icon={Users}
                label="Vizitatori unici"
                value={data.unique_visitors}
              />
              <MiniMetric
                icon={CalendarDays}
                label="Ultimele 30 zile"
                value={data.visits_30d}
              />
            </div>
          </div>

          <div className="rounded-[28px] bg-black p-6 text-white shadow-2xl">
            <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-lime-400 text-black">
              <TrendingUp className="h-6 w-6" />
            </div>

            <h3 className="mt-5 font-display text-2xl font-black">
              Recomandare
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Urmărește mașinile cu cele mai multe vizite și aplică boost sau
              ofertă specială pentru a crește șansele de rezervare.
            </p>
          </div>
        </div>
      </div>

      {/* Top cars */}
      <div className="mt-6 rounded-[28px] border border-black/5 bg-white p-5 shadow-sm md:p-6">
        <div className="mb-5 flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-black text-black">
              Top mașini vizualizate
            </h2>

            <p className="mt-1 text-sm text-zinc-500">
              Automobilele care atrag cel mai mult trafic.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-xs font-black text-zinc-700">
            <Car className="h-4 w-4" />
            {data.top_cars.length} mașini
          </div>
        </div>

        {data.top_cars.length === 0 ? (
          <EmptyState text="Nicio mașină vizualizată încă." />
        ) : (
          <div className="overflow-hidden rounded-[22px] border border-zinc-100">
            <div className="hidden bg-zinc-50 px-5 py-3 text-xs font-black uppercase tracking-wider text-zinc-500 md:grid md:grid-cols-[70px_1fr_120px_120px]">
              <div>#</div>
              <div>Mașină</div>
              <div>Preț</div>
              <div className="text-right">Vizite</div>
            </div>

            <div className="divide-y divide-zinc-100">
              {data.top_cars.map((car, index) => (
                <TopCarRow key={car.id} car={car} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function StatBox({ icon: Icon, label, value, desc, className, iconClass }) {
  return (
    <div
      className={`rounded-[24px] border border-black/5 p-5 shadow-sm ${className}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-black uppercase tracking-wider opacity-60">
            {label}
          </p>

          <p className="mt-2 font-display text-4xl font-black">
            {value}
          </p>

          <p className="mt-2 text-xs opacity-60">
            {desc}
          </p>
        </div>

        <div className={`flex h-12 w-12 items-center justify-center rounded-[16px] ${iconClass}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}

function AreaChart({ data, maxValue }) {
  const width = 800;
  const height = 220;
  const padding = 18;

  const points = data.map((d, index) => {
    const x = padding + (index / Math.max(1, data.length - 1)) * (width - padding * 2);
    const y =
      height -
      padding -
      (d.count / maxValue) * (height - padding * 2);

    return { x, y, ...d };
  });

  const linePath = points
    .map((p, index) => `${index === 0 ? "M" : "L"} ${p.x} ${p.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${width - padding} ${height - padding} L ${padding} ${height - padding} Z`;

  return (
    <div className="relative overflow-hidden rounded-[24px] bg-zinc-950 p-4">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-[260px] w-full">
        <defs>
          <linearGradient id="limeArea" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#a3e635" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#a3e635" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {[0, 1, 2, 3].map((line) => {
          const y = padding + (line / 3) * (height - padding * 2);
          return (
            <line
              key={line}
              x1={padding}
              x2={width - padding}
              y1={y}
              y2={y}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
          );
        })}

        <path d={areaPath} fill="url(#limeArea)" />
        <path
          d={linePath}
          fill="none"
          stroke="#a3e635"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {points.map((p, index) => (
          <g key={p.date}>
            <circle
              cx={p.x}
              cy={p.y}
              r={index === points.length - 1 ? 5 : 3.5}
              fill="#a3e635"
            />
            <title>
              {p.date}: {p.count} vizite
            </title>
          </g>
        ))}
      </svg>
    </div>
  );
}

function BarChart({ data, maxValue }) {
  return (
    <div className="flex h-40 items-end gap-1 rounded-[20px] bg-zinc-50 p-3">
      {data.map((day) => {
        const height = Math.max(8, (day.count / maxValue) * 100);

        return (
          <div
            key={day.date}
            className="group flex h-full flex-1 flex-col items-center justify-end gap-1"
          >
            <div
              className="relative w-full rounded-t-[8px] bg-lime-400 transition hover:bg-lime-500"
              style={{ height: `${height}%` }}
            >
              <span className="absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-black px-2 py-1 text-[10px] font-bold text-white group-hover:block">
                {day.count} vizite
              </span>
            </div>

            <span className="hidden text-[9px] text-zinc-400 sm:block">
              {day.date.slice(8)}
            </span>
          </div>
        );
      })}
    </div>
  );
}

function MiniMetric({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center justify-between rounded-[18px] bg-zinc-50 p-4">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-white text-lime-600">
          <Icon className="h-5 w-5" />
        </div>

        <span className="text-sm font-bold text-zinc-700">
          {label}
        </span>
      </div>

      <span className="font-display text-xl font-black text-black">
        {value}
      </span>
    </div>
  );
}

function TopCarRow({ car, index }) {
  return (
    <Link
      to={`/cars/${car.slug || car.id}`}
      className="grid gap-4 px-4 py-4 transition hover:bg-zinc-50 md:grid-cols-[70px_1fr_120px_120px] md:items-center md:px-5"
      data-testid={`top-car-${index}`}
    >
      <div className="hidden font-display text-3xl font-black text-zinc-300 md:block">
        {index + 1}
      </div>

      <div className="flex min-w-0 items-center gap-4">
        <div className="h-16 w-24 flex-shrink-0 overflow-hidden rounded-[14px] bg-zinc-100">
          {car.images?.[0] && (
            <img
              src={car.images[0]}
              alt={`${car.brand} ${car.model}`}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          )}
        </div>

        <div className="min-w-0">
          <p className="truncate font-display text-base font-black text-black">
            {car.brand}{" "}
            <span className="text-zinc-500">{car.model}</span>
          </p>

          <p className="mt-1 text-xs text-zinc-500">
            {car.year}
          </p>
        </div>
      </div>

      <div className="text-sm font-black text-black">
        €{car.price_per_day}
        <span className="ml-1 text-xs font-medium text-zinc-400">
          / zi
        </span>
      </div>

      <div className="flex items-center justify-between gap-3 md:justify-end">
        <div className="text-right">
          <p className="font-mono-custom text-2xl font-black text-lime-600">
            {car.visits}
          </p>

          <p className="text-[10px] uppercase tracking-wider text-zinc-400">
            vizite
          </p>
        </div>

        <ArrowUpRight className="h-5 w-5 text-zinc-400" />
      </div>
    </Link>
  );
}

function EmptyState({ text }) {
  return (
    <div className="rounded-[20px] bg-zinc-50 px-5 py-12 text-center">
      <p className="text-sm font-medium text-zinc-500">{text}</p>
    </div>
  );
}

function normalizeLast30Days(daily = []) {
  const map = new Map(daily.map((d) => [d.date, d.count]));

  const result = [];

  for (let i = 29; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    const key = date.toISOString().slice(0, 10);

    result.push({
      date: key,
      count: map.get(key) || 0,
    });
  }

  return result;
}

function formatDate(date) {
  if (!date || date === "-") return "-";

  return new Date(date).toLocaleDateString("ro-RO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}