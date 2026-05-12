import { NavLink, Link, Outlet } from "react-router-dom";
import {
  Shield,
  Building2,
  Users,
  LayoutDashboard,
  ArrowLeft,
  MessageSquareMore,
  Crown,
  FileText,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function AdminLayout() {
  const { user } = useAuth();

  const linkCls = ({ isActive }) =>
    `flex items-center gap-3 rounded-[12px] px-4 py-3 text-sm font-bold transition-all duration-200 ${
      isActive
        ? "bg-red-500 text-white shadow-lg shadow-red-500/20"
        : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
    }`;

  return (
    <div className="min-h-screen bg-zinc-950" data-testid="admin-layout">
      <div className="flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="border-r border-white/5 bg-black text-white lg:min-h-screen lg:w-64">
          <div className="p-6">
            <Link
              to="/"
              className="mb-6 inline-flex items-center gap-2 text-xs text-zinc-400 transition hover:text-red-400"
            >
              <ArrowLeft className="h-3 w-3" />
              Site
            </Link>

            <div className="mb-1 flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-[12px] bg-red-500 shadow-lg shadow-red-500/20">
                <Shield className="h-4 w-4 text-white" />
              </div>

              <h2 className="font-display text-lg font-black tracking-wide text-red-400">
                ADMIN
              </h2>
            </div>

            <p className="truncate text-xs text-zinc-500">
              {user?.email}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-2 px-4 pb-6 lg:flex-col">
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
        </aside>

        {/* Content */}
        <main className="flex-1 p-6 text-white lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}