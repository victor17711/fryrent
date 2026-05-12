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
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import api from "../../lib/api";

const PLAN_BADGE = {
  basic: {
    label: "BASIC",
    className: "bg-zinc-700 text-zinc-300 border border-zinc-600",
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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    api
      .get("/dashboard/company")
      .then((r) => setPlan(r.data?.plan || "basic"))
      .catch(() => {});
  }, []);

  const linkCls = ({ isActive }) =>
    `flex items-center gap-3 rounded-[10px] px-4 py-3 text-sm font-bold transition ${
      isActive
        ? "bg-lime-400 text-black"
        : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
    }`;

  const lockedCls =
    "flex items-center gap-3 rounded-[10px] px-4 py-3 text-sm font-bold text-zinc-500 cursor-not-allowed";

  const proLocked = !(plan === "pro" || plan === "business");
  const businessLocked = plan !== "business";
  const badge = PLAN_BADGE[plan] || PLAN_BADGE.basic;

  const NavContent = () => (
    <nav className="px-4 pb-6 flex lg:flex-col gap-2 flex-wrap">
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

      <div className="w-full pt-3 mt-1 border-t border-white/5">
        <p className="px-4 mb-1 text-[10px] uppercase tracking-widest text-zinc-500">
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

      <div className="w-full pt-3 mt-1 border-t border-white/5">
        <p className="px-4 mb-1 text-[10px] uppercase tracking-widest text-zinc-500">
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
              Prețuri sărbători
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
              Prețuri sărbători
            </NavLink>
          </>
        )}
      </div>

      <div className="w-full pt-3 mt-1 border-t border-white/5">
        <NavLink
          to="/dashboard/company"
          onClick={() => setMobileOpen(false)}
          className={linkCls}
        >
          <Building2 className="h-4 w-4" />
          Profil companie
        </NavLink>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="dashboard-layout">
      <div className="flex flex-col lg:flex-row">
        {/* Mobile header */}
        <div className="sticky top-0 z-50 bg-black text-white lg:hidden">
          <div className="flex items-center justify-between px-4 py-4">
            <div>
              <h2 className="font-display text-lg font-black">Dashboard</h2>
              <div className="mt-1 flex items-center gap-2">
                <p className="max-w-[160px] truncate text-xs text-zinc-400">
                  {user?.name}
                </p>
                <span
                  className={`rounded-[10px] px-2 py-0.5 text-[10px] font-black tracking-widest ${badge.className}`}
                >
                  {badge.label}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-white/10 text-white"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          <div
            className={`overflow-hidden border-t border-white/10 transition-all duration-300 ${
              mobileOpen ? "max-h-[720px] opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-4 pt-4">
              <Link
                to="/"
                onClick={() => setMobileOpen(false)}
                className="mb-4 inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-lime-400"
              >
                <ArrowLeft className="h-3 w-3" />
                Către site
              </Link>
            </div>

            <NavContent />
          </div>
        </div>

        {/* Desktop sidebar */}
        <aside
          className="hidden lg:block lg:w-64 lg:min-h-screen bg-black text-white"
          data-testid="dashboard-sidebar"
        >
          <div className="p-6">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs text-zinc-400 hover:text-lime-400 mb-6"
            >
              <ArrowLeft className="h-3 w-3" />
              Către site
            </Link>

            <h2 className="font-display text-lg font-black mb-1">
              Dashboard
            </h2>

            <p className="text-xs text-zinc-400 truncate">{user?.name}</p>

            <span
              className={`mt-2 inline-block rounded-[10px] px-2 py-0.5 text-[10px] font-black tracking-widest ${badge.className}`}
              data-testid="plan-badge"
            >
              {badge.label}
            </span>
          </div>

          <NavContent />
        </aside>

        <main className="flex-1 p-4 md:p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}