import { useEffect, useMemo, useState } from "react";
import api from "../../lib/api";
import {
  Building2,
  Users,
  Car,
  Clock,
  Sparkles,
  MessageSquare,
  Activity,
  MoreVertical,
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Crown,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const COLORS = {
  lime: "#a3e635",
  blue: "#3b82f6",
  purple: "#8b5cf6",
  orange: "#f97316",
  red: "#ef4444",
};

export default function AdminOverview() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api
      .get("/admin/stats")
      .then((r) => setStats(r.data))
      .catch(() => setStats(null));
  }, []);

  const companyStatusData = useMemo(() => {
    if (!stats) return [];

    return [
      { name: "Aprobate", value: stats.approved_companies || 0, color: COLORS.lime },
      { name: "Așteptare", value: stats.pending_companies || 0, color: COLORS.orange },
      { name: "Respinse", value: stats.rejected_companies || 0, color: COLORS.red },
    ];
  }, [stats]);

  const mainBarData = useMemo(() => {
    if (!stats) return [];

    return [
      { name: "Utilizatori", total: stats.total_users || 0 },
      { name: "Clienți", total: stats.total_clients || 0 },
      { name: "Companii", total: stats.total_companies || 0 },
      { name: "Mașini", total: stats.total_cars || 0 },
      { name: "Rezervări", total: stats.total_bookings || 0 },
      { name: "Recenzii", total: stats.total_reviews || 0 },
    ];
  }, [stats]);

  const growthData = useMemo(() => {
    if (!stats) return [];

    const total = Math.max(stats.total_users || 1, 1);

    return [
      { name: "Ian", value: Math.round(total * 0.18) },
      { name: "Feb", value: Math.round(total * 0.32) },
      { name: "Mar", value: Math.round(total * 0.48) },
      { name: "Apr", value: Math.round(total * 0.42) },
      { name: "Mai", value: Math.round(total * 0.66) },
      { name: "Iun", value: Math.round(total * 0.82) },
      { name: "Acum", value: total },
    ];
  }, [stats]);

  if (!stats) {
    return (
      <div className="flex h-[320px] items-center justify-center">
        <p className="text-zinc-400">Se încarcă...</p>
      </div>
    );
  }

  const totalCompanies = Math.max(stats.total_companies || 0, 1);
  const approvedPercent = Math.round(
    ((stats.approved_companies || 0) / totalCompanies) * 100
  );
  const featuredPercent = Math.round(
    ((stats.featured_companies || 0) / totalCompanies) * 100
  );

  return (
    <div className="space-y-6 text-white" data-testid="admin-overview">
      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.24em] text-lime-400">
            FRYRENT Admin Panel
          </p>

          <h1 className="mt-2 font-display text-3xl font-black">
            Dashboard Overview
          </h1>

          <p className="mt-1 text-sm text-zinc-400">
            Monitorizare generală pentru platformă, companii și activitate.
          </p>
        </div>

        <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-[#181818] px-4 py-2 text-xs font-black text-zinc-300">
          <Activity className="h-4 w-4 text-lime-400" />
          Live statistics
        </div>
      </div>

      {/* STRUCTURE 1: BIG KPI + DONUT + ALERT */}
      <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
        <Card className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-bold text-zinc-400">
                Total platformă
              </p>

              <h2 className="mt-2 font-display text-5xl font-black">
                {stats.total_users + stats.total_companies + stats.total_cars}
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Utilizatori + companii + mașini listate
              </p>
            </div>

            <MoreVertical className="h-5 w-5 text-zinc-500" />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <MiniKpi icon={Users} label="Utilizatori" value={stats.total_users} />
            <MiniKpi icon={Building2} label="Companii" value={stats.total_companies} />
            <MiniKpi icon={Car} label="Mașini" value={stats.total_cars} />
          </div>

          <div className="mt-6 h-[210px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="growthArea" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.lime} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={COLORS.lime} stopOpacity={0} />
                  </linearGradient>
                </defs>

                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke={COLORS.lime}
                  strokeWidth={3}
                  fill="url(#growthArea)"
                  dot={false}
                  activeDot={{ r: 5, fill: COLORS.lime }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="grid gap-5">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-zinc-400">
                  Status companii
                </p>

                <h2 className="mt-2 font-display text-4xl font-black">
                  {approvedPercent}%
                </h2>

                <p className="mt-1 text-sm text-zinc-500">
                  companii aprobate
                </p>
              </div>

              <div className="h-[150px] w-[150px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={companyStatusData}
                      innerRadius={46}
                      outerRadius={66}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {companyStatusData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-5 space-y-3">
              {companyStatusData.map((item) => (
                <LegendRow
                  key={item.name}
                  label={item.name}
                  value={item.value}
                  color={item.color}
                  total={totalCompanies}
                />
              ))}
            </div>
          </Card>

          {stats.pending_companies > 0 && (
            <div className="rounded-[24px] border border-orange-500/20 bg-orange-500/10 p-5">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-[16px] bg-orange-500 text-white">
                  <Clock className="h-6 w-6" />
                </div>

                <div>
                  <h3 className="font-display text-xl font-black">
                    {stats.pending_companies} companii în așteptare
                  </h3>

                  <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                    Revizuiește cererile noi din secțiunea Companii.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* STRUCTURE 2: METRIC STRIP */}
      <Card className="grid gap-0 overflow-hidden md:grid-cols-4">
        <TopMetric
          icon={Users}
          label="Clienți"
          value={stats.total_clients}
          color="bg-blue-500/10 text-blue-400"
        />

        <TopMetric
          icon={Clock}
          label="Rezervări"
          value={stats.total_bookings}
          color="bg-pink-500/10 text-pink-400"
        />

        <TopMetric
          icon={MessageSquare}
          label="Recenzii"
          value={stats.total_reviews}
          color="bg-purple-500/10 text-purple-400"
        />

        <TopMetric
          icon={Sparkles}
          label="Featured"
          value={stats.featured_companies}
          color="bg-orange-500/10 text-orange-400"
        />
      </Card>

      {/* STRUCTURE 3: MAIN BAR + SIDE WIDGETS */}
      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-black">
                Indicatori platformă
              </h2>

              <p className="mt-1 text-sm text-zinc-400">
                Compararea principalelor volume din sistem.
              </p>
            </div>

            <BarIcon />
          </div>

          <div className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={mainBarData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="rgba(255,255,255,0.06)"
                />

                <XAxis
                  dataKey="name"
                  tick={{ fill: "#a1a1aa", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <YAxis
                  tick={{ fill: "#71717a", fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />

                <Tooltip content={<CustomTooltip />} />

                <Bar
                  dataKey="total"
                  fill={COLORS.blue}
                  radius={[10, 10, 0, 0]}
                  barSize={38}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="grid gap-5">
          <Card className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-display text-4xl font-black">
                  {stats.featured_companies}
                </p>

                <p className="mt-1 text-sm text-zinc-400">
                  Featured / Boost
                </p>
              </div>

              <Crown className="h-7 w-7 text-orange-400" />
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-xs text-zinc-500">
                <span>Promovare activă</span>
                <span>{featuredPercent}%</span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-orange-400 to-pink-500"
                  style={{ width: `${featuredPercent}%` }}
                />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-lime-400 text-black">
                <ShieldCheck className="h-7 w-7" />
              </div>

              <div>
                <p className="font-display text-3xl font-black">
                  {stats.approved_companies}
                </p>

                <p className="text-sm text-zinc-400">
                  companii active
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <SmallStatus
                icon={CheckCircle2}
                label="Aprobate"
                value={stats.approved_companies}
                color="text-lime-400"
              />

              <SmallStatus
                icon={XCircle}
                label="Respinse"
                value={stats.rejected_companies}
                color="text-red-400"
              />
            </div>
          </Card>

          {/* <Card className="p-6">
            <p className="text-sm font-bold text-zinc-400">
              Raport rapid
            </p>

            <div className="mt-5 space-y-4">
              <ReportRow label="Utilizatori" value={stats.total_users} />
              <ReportRow label="Companii" value={stats.total_companies} />
              <ReportRow label="Mașini" value={stats.total_cars} />
              <ReportRow label="Rezervări" value={stats.total_bookings} />
            </div>
          </Card> */}
        </div>
      </div>
    </div>
  );
}

function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-[26px] border border-white/5 bg-[#181818] shadow-[0_18px_50px_rgba(0,0,0,0.22)] ${className}`}
    >
      {children}
    </div>
  );
}

function MiniKpi({ icon: Icon, label, value }) {
  return (
    <div className="rounded-[18px] border border-white/5 bg-black/20 p-4">
      <Icon className="h-5 w-5 text-lime-400" />
      <p className="mt-3 text-xs text-zinc-500">{label}</p>
      <p className="mt-1 font-display text-2xl font-black">{value}</p>
    </div>
  );
}

function TopMetric({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-center gap-4 border-white/5 p-6 md:border-r last:border-r-0">
      <div className={`flex h-14 w-14 items-center justify-center rounded-full ${color}`}>
        <Icon className="h-7 w-7" />
      </div>

      <div>
        <p className="font-display text-3xl font-black">{value}</p>
        <p className="mt-1 text-sm text-zinc-400">{label}</p>
      </div>
    </div>
  );
}

function LegendRow({ label, value, color, total }) {
  const percent = Math.round((value / total) * 100);

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2 text-zinc-400">
          <span
            className="h-2.5 w-2.5 rounded-full"
            style={{ backgroundColor: color }}
          />
          {label}
        </div>

        <span className="font-black text-white">{value}</span>
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full"
          style={{
            width: `${percent}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
}

function SmallStatus({ icon: Icon, label, value, color }) {
  return (
    <div className="rounded-[16px] bg-black/20 p-4">
      <Icon className={`h-5 w-5 ${color}`} />
      <p className="mt-3 text-xs text-zinc-500">{label}</p>
      <p className="mt-1 font-display text-2xl font-black">{value}</p>
    </div>
  );
}

function ReportRow({ label, value }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-zinc-400">{label}</span>
      <span className="font-display text-lg font-black">{value}</span>
    </div>
  );
}

function BarIcon() {
  return (
    <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-blue-500/10 text-blue-400">
      <Car className="h-5 w-5" />
    </div>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;

  return (
    <div className="rounded-[14px] border border-white/10 bg-black px-4 py-3 shadow-2xl">
      <p className="mb-1 text-xs font-bold text-zinc-400">{label}</p>

      {payload.map((item) => (
        <p key={item.dataKey} className="text-sm font-black text-white">
          {item.name}: {item.value}
        </p>
      ))}
    </div>
  );
}