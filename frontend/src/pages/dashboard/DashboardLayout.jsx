import { useEffect, useState } from "react";
import { NavLink, Link, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  Calendar,
  Building2,
  ArrowLeft,
  Wallet,
  BarChart3,
  Sparkles,
  FileText,
  CalendarRange,
  Lock,
  Menu,
  X,
  Crown,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import api from "../../lib/api";
import { useSEO } from "../../lib/seo";

const PLAN_BADGE = {
  basic: {
    label: "BASIC",
    className: "bg-zinc-800 text-zinc-300 border border-white/10",
  },
  pro: {
    label: "PRO",
    className: "bg-lime-400 text-black",
  },
  business: {
    label: "BUSINESS",
    className: "bg-gradient-to-r from-orange-400 to-pink-500 text-white",
  },
};

export default function DashboardLayout() {
  const { user } = useAuth();
  const [plan, setPlan] = useState("basic");
  const [company, setCompany] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useSEO({
    title: "Dashboard",
    description: "Panou de control companie FRYRENT.",
    noindex: true,
  });

  useEffect(() => {
    api
      .get("/dashboard/company")
      .then((r) => {
        setCompany(r.data || null);
        setPlan(r.data?.plan || "basic");
      })
      .catch(() => {});
  }, []);

  const linkCls = ({ isActive }) =>
    `flex items-center gap-3 rounded-[10px] px-4 py-2.5 text-sm font-bold transition ${
      isActive
        ? "bg-lime-400 text-black"
        : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
    }`;

  const lockedCls =
    "flex items-center gap-3 rounded-[10px] px-4 py-2.5 text-sm font-bold text-zinc-500 cursor-not-allowed";

  const proLocked = !(plan === "pro" || plan === "business");
  const businessLocked = plan !== "business";
  const badge = PLAN_BADGE[plan] || PLAN_BADGE.basic;
  const companyName = company?.name || user?.name || "Companie";

  const HeaderCard = ({ mobile = false }) => (
    <div
      className={`relative overflow-hidden rounded-[18px] border border-white/10 bg-zinc-950 p-3 ${
        mobile ? "mx-4 mb-4" : "mb-4"
      }`}
    >
      <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-lime-400/20 blur-3xl" />

      <Link
        to="/"
        onClick={() => setMobileOpen(false)}
        className="relative mb-3 inline-flex items-center gap-2 rounded-full bg-white/5 px-2.5 py-1.5 text-[10px] font-bold text-zinc-300 transition hover:bg-lime-400 hover:text-black"
      >
        <ArrowLeft className="h-3 w-3" />
        Către site
        <ExternalLink className="h-3 w-3" />
      </Link>

      <div className="relative flex items-center gap-2.5">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-[14px] bg-lime-400 text-black">
          <Building2 className="h-5 w-5" />
        </div>

        <div className="min-w-0 flex-1">
          <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-500">
            Dashboard
          </p>

          <h2 className="mt-0.5 truncate font-display text-[15px] font-black text-white">
            {companyName}
          </h2>
        </div>
      </div>

      <div className="relative mt-3 flex items-center justify-between gap-2 rounded-[14px] bg-white/5 px-3 py-2.5">
        <div className="flex items-center gap-1.5">
          <Crown className="h-3.5 w-3.5 text-lime-400" />
          <span className="text-[11px] font-bold text-zinc-400">
            Plan activ
          </span>
        </div>

        <span
          className={`rounded-[8px] px-2.5 py-1 text-[9px] font-black tracking-widest ${badge.className}`}
          data-testid="plan-badge"
        >
          {badge.label}
        </span>
      </div>
    </div>
  );

  const NavContent = () => (
    <nav className="flex flex-wrap gap-1.5 px-4 pb-4 lg:flex-col">
      <p className="px-4 text-[10px] uppercase tracking-widest text-zinc-500">
          Basic
        </p>
      <NavLink
        to="/dashboard"
        end
        onClick={() => setMobileOpen(false)}
        className={linkCls}
      >
        <LayoutDashboard className="h-4 w-4" />
        Privire generală
      </NavLink>

      <NavLink
        to="/dashboard/cars"
        onClick={() => setMobileOpen(false)}
        className={linkCls}
      >
        <Car className="h-4 w-4" />
        Mașini
      </NavLink>

      <NavLink
        to="/dashboard/bookings"
        onClick={() => setMobileOpen(false)}
        className={linkCls}
      >
        <Calendar className="h-4 w-4" />
        Rezervări
      </NavLink>

      <NavLink
        to="/dashboard/wallet"
        onClick={() => setMobileOpen(false)}
        className={linkCls}
      >
        <Wallet className="h-4 w-4" />
        Portofel
      </NavLink>

      <NavLink
        to="/dashboard/company"
        onClick={() => setMobileOpen(false)}
        className={linkCls}
      >
        <Building2 className="h-4 w-4" />
        Profil companie
      </NavLink>

      <div className="mt-1 w-full border-t border-white/5 pt-2">
        <p className="mb-1 px-4 text-[10px] uppercase tracking-widest text-zinc-500">
          Pro
        </p>

        {proLocked ? (
          <>
            <div className={lockedCls}>
              <Lock className="h-3.5 w-3.5" />
              Analitică
            </div>
            <div className={lockedCls}>
              <Lock className="h-3.5 w-3.5" />
              Oferte
            </div>
          </>
        ) : (
          <>
            <NavLink
              to="/dashboard/analytics"
              onClick={() => setMobileOpen(false)}
              className={linkCls}
            >
              <BarChart3 className="h-4 w-4" />
              Analitică
            </NavLink>

            <NavLink
              to="/dashboard/offers"
              onClick={() => setMobileOpen(false)}
              className={linkCls}
            >
              <Sparkles className="h-4 w-4" />
              Oferte
            </NavLink>
          </>
        )}
      </div>

      <div className="mt-1 w-full border-t border-white/5 pt-2">
        <p className="mb-1 px-4 text-[10px] uppercase tracking-widest text-zinc-500">
          Business
        </p>

        {businessLocked ? (
          <>
            <div className={lockedCls}>
              <Lock className="h-3.5 w-3.5" />
              Contracte
            </div>
            <div className={lockedCls}>
              <Lock className="h-3.5 w-3.5" />
              Prețuri anticipate
            </div>
          </>
        ) : (
          <>
            <NavLink
              to="/dashboard/contract"
              onClick={() => setMobileOpen(false)}
              className={linkCls}
            >
              <FileText className="h-4 w-4" />
              Contracte
            </NavLink>

            <NavLink
              to="/dashboard/holiday-pricing"
              onClick={() => setMobileOpen(false)}
              className={linkCls}
            >
              <CalendarRange className="h-4 w-4" />
              Prețuri anticipate
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );

  const PoweredBy = () => (
    <div className="border-t border-white/5 p-4">
      <a
        href="https://nextify.md"
        target="_blank"
        rel="noreferrer"
        className="group flex items-center justify-between rounded-[14px] bg-lime-600/40 px-4 py-3"
      >
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-white">
            Powered by
          </p>

          <p className="mt-1 font-display text-sm font-black text-white transition group-hover:text-lime-400">
            NEXTIFY
          </p>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-400 text-black">
          <ExternalLink className="h-4 w-4" />
        </div>
      </a>
    </div>
  );

  return (
    <div
      className="h-screen overflow-hidden bg-zinc-50"
      data-testid="dashboard-layout"
    >
      <div className="flex h-full flex-col lg:flex-row">
        {/* Mobile header */}
        <div className="shrink-0 bg-black text-white lg:hidden">
          <div className="flex items-center justify-between px-4 py-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-500">
                Dashboard
              </p>

              <p className="mt-1 max-w-[190px] truncate font-display text-lg font-black">
                {companyName}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/10 text-white"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>

          <div
            className={`overflow-hidden border-t border-white/10 transition-all duration-300 ${
              mobileOpen
                ? "max-h-[calc(100vh-80px)] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="max-h-[calc(100vh-80px)] overflow-y-auto pt-4">
              <HeaderCard mobile />
              <NavContent />
              <PoweredBy />
            </div>
          </div>
        </div>

        {/* Desktop sidebar */}
        <aside
          className="hidden h-screen bg-black text-white lg:flex lg:w-72 lg:flex-col"
          data-testid="dashboard-sidebar"
        >
          <div className="shrink-0 p-4 pb-2">
            <HeaderCard />
          </div>

          <div className="flex-1">
            <NavContent />
          </div>

          <div className="shrink-0">
            <PoweredBy />
          </div>
        </aside>

        {/* Scrollable page content */}
        <main className="min-h-0 flex-1 overflow-y-auto p-4 md:p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}