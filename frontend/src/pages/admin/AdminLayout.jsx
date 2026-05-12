import { NavLink, Link, Outlet } from "react-router-dom";
import {
  Building2,
  Users,
  LayoutDashboard,
  ArrowLeft,
  MessageSquareMore,
  Crown,
  FileText,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import logo from "../../assets/categories/logo-red.png"
import { useSEO } from "../../lib/seo";

export default function AdminLayout() {
  const { user } = useAuth();

  useSEO({ title: "Admin", description: "Panou administrare FRYRENT.", noindex: true });

  const linkCls = ({ isActive }) =>
    `flex items-center gap-3 rounded-[12px] px-4 py-3 text-sm font-bold transition-all duration-200 ${
      isActive
        ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
        : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
    }`;

  const PoweredBy = () => (
    <div className="border-t border-white/5 p-4">
      <a
        href="https://nextify.md"
        target="_blank"
        rel="noreferrer"
        className="group flex items-center justify-between rounded-[14px] bg-red-600/20 px-4 py-3"
      >
        <div>
          <p className="text-[9px] font-black uppercase tracking-[0.22em] text-white">
            Powered by
          </p>

          <p className="mt-1 font-display text-sm font-black text-white transition group-hover:text-red-400">
            NEXTIFY
          </p>
        </div>

        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-500 text-white">
          <ExternalLink className="h-4 w-4" />
        </div>
      </a>
    </div>
  );

  return (
    <div className="h-screen overflow-hidden bg-zinc-950" data-testid="admin-layout">
      <div className="flex h-full flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="hidden h-screen border-r border-white/5 bg-black text-white lg:flex lg:w-64 lg:flex-col">
          <div className="shrink-0 p-5">
            

            <div className="rounded-[18px] border border-white/10 bg-zinc-950 p-4">

            <Link
              to="/"
              className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs font-bold text-zinc-400 transition hover:bg-red-500 hover:text-white"
            >
              <ArrowLeft className="h-3 w-3" />
              Către site
              <ExternalLink className="h-3 w-3" />
            </Link>

              <img
                src={logo}
                alt="FRYRENT"
                className="h-auto max-h-9 w-auto max-w-[250px] object-contain"
              />

              <p className="mt-3 truncate text-xs text-zinc-500">
                {user?.email}
              </p>

              <span className="mt-3 inline-flex rounded-[10px] bg-red-500 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                Admin panel
              </span>
            </div>
          </div>
          

          <nav className="flex flex-1 flex-col gap-2 px-4 pb-4">
            <NavLink
              to="/admin"
              end
              className={linkCls}
              data-testid="admin-nav-overview"
            >
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </NavLink>

            <NavLink
              to="/admin/companies"
              className={linkCls}
              data-testid="admin-nav-companies"
            >
              <Building2 className="h-4 w-4" />
              Companii
            </NavLink>

            <NavLink
              to="/admin/users"
              className={linkCls}
              data-testid="admin-nav-users"
            >
              <Users className="h-4 w-4" />
              Utilizatori
            </NavLink>

            <NavLink
              to="/admin/contact-messages"
              className={linkCls}
              data-testid="admin-nav-messages"
            >
              <MessageSquareMore className="h-4 w-4" />
              Mesaje
            </NavLink>

            <NavLink
              to="/admin/pricing-plans"
              className={linkCls}
              data-testid="admin-nav-pricing-plans"
            >
              <Crown className="h-4 w-4" />
              Solicitări
            </NavLink>

            <NavLink
              to="/admin/contracts"
              className={linkCls}
              data-testid="admin-nav-contracts"
            >
              <FileText className="h-4 w-4" />
              Contracte
            </NavLink>
          </nav>

          <PoweredBy />
        </aside>

        {/* Mobile header */}
        <div className="shrink-0 border-b border-white/5 bg-black px-4 py-4 text-white lg:hidden">
          <div className="flex items-center justify-between gap-4">
            <img
              src={logo}
              alt="FRYRENT"
              className="h-auto max-h-8 w-auto max-w-[140px] object-contain"
            />

            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs font-bold text-zinc-400 transition hover:bg-red-500 hover:text-white"
            >
              Către site
              <ExternalLink className="h-3 w-3" />
            </Link>
          </div>

          <nav className="mt-4 flex gap-2 overflow-x-auto pb-1">
            <NavLink to="/admin" end className={linkCls}>
              <LayoutDashboard className="h-4 w-4" />
              Overview
            </NavLink>

            <NavLink to="/admin/companies" className={linkCls}>
              <Building2 className="h-4 w-4" />
              Companii
            </NavLink>

            <NavLink to="/admin/users" className={linkCls}>
              <Users className="h-4 w-4" />
              Utilizatori
            </NavLink>

            <NavLink to="/admin/contact-messages" className={linkCls}>
              <MessageSquareMore className="h-4 w-4" />
              Mesaje
            </NavLink>

            <NavLink to="/admin/pricing-plans" className={linkCls}>
              <Crown className="h-4 w-4" />
              Solicitări
            </NavLink>

            <NavLink to="/admin/contracts" className={linkCls}>
              <FileText className="h-4 w-4" />
              Contracte
            </NavLink>
          </nav>
        </div>

        {/* Content only scrolls */}
        <main className="min-h-0 flex-1 overflow-y-auto p-6 text-white lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}