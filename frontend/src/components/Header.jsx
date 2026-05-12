import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Car,
  Menu,
  User,
  LogOut,
  LayoutDashboard,
  X,
  Shield,
  Sparkles,
  LockKeyhole,
  UserPlus,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../context/I18nContext";
import { Button } from "./ui/button";
import LangSwitcher from "./LangSwitcher";
import logo from "../assets/categories/logo.png"

export default function Header() {
  const { user, logout } = useAuth();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative rounded-full px-4 py-2 text-[13px] font-black uppercase tracking-wide transition-all ${
      isActive
        ? "bg-black text-lime-400"
        : "text-zinc-600 hover:bg-zinc-100 hover:text-black"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `flex items-center justify-between rounded-[14px] px-4 py-3 text-sm font-black uppercase tracking-wide transition ${
      isActive
        ? "bg-black text-lime-400"
        : "bg-zinc-50 text-zinc-700 hover:bg-lime-50 hover:text-black"
    }`;

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-black/5 bg-white/85 backdrop-blur-xl"
      data-testid="site-header"
    >
      <div className="mx-auto flex max-w-[1500px] items-center justify-between px-2 md:px-10 lg:px-20 py-4 md:py-[20px]">
        {/* Brand */}
        <Link
  to="/"
  className="group flex items-center gap-3"
  data-testid="brand-link"
>
  <div className="flex items-center justify-center transition">
    <img
      src={logo}
      alt="FRYRENT"
      className="h-12 w-auto object-contain"
    />
  </div>

  {/* <div className="leading-none">
    <span className="block font-display text-xl font-black tracking-tight text-black">
      FRYRENT
    </span>

    <span className="hidden text-[10px] font-bold uppercase tracking-widest text-zinc-400 sm:block">
      Marketplace
    </span>
  </div> */}
</Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-1 rounded-full bg-zinc-50 p-1 lg:flex">
          <NavLink to="/" end className={linkClass} data-testid="nav-home">
            {t("nav.home")}
          </NavLink>

          <NavLink to="/cars" className={linkClass} data-testid="nav-cars">
            {t("nav.cars")}
          </NavLink>

          <NavLink
            to="/companies"
            className={linkClass}
            data-testid="nav-companies"
          >
            {t("nav.companies")}
          </NavLink>

          <NavLink to="/pricing-plans" className={linkClass} data-testid="nav-pricing-plans">
            {t("nav.pricingPlans")}
          </NavLink>

          <NavLink to="/faq" className={linkClass} data-testid="nav-faq">
            {t("nav.faq")}
          </NavLink>

          <NavLink to="/contact" className={linkClass} data-testid="nav-contact">
            {t("nav.contact")}
          </NavLink>
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2 lg:flex">
          <div className="rounded-full bg-zinc-50 p-1 [&_*]:border-0">
            <LangSwitcher />
          </div>

          {user && user !== false ? (
            <>
              {user.role === "admin" && (
                <Button
                  asChild
                  className="h-11 rounded-full bg-black px-4 font-black text-white hover:bg-zinc-800"
                  data-testid="header-admin-btn"
                >
                  <Link to="/admin">
                    <Shield className="mr-2 h-4 w-4 text-lime-400" />
                    {t("nav.admin")}
                  </Link>
                </Button>
              )}

              {user.role === "company" && (
                <Button
                  asChild
                  className="h-11 rounded-full bg-black px-4 font-black text-white hover:bg-zinc-800"
                  data-testid="header-dashboard-btn"
                >
                  <Link to="/dashboard">
                    <LayoutDashboard className="mr-2 h-4 w-4 text-lime-400" />
                    {t("nav.dashboard")}
                  </Link>
                </Button>
              )}

              {user.role === "client" && (
                <Button
                  asChild
                  className="h-11 rounded-full bg-black px-4 font-black text-white hover:bg-zinc-800"
                  data-testid="header-profile-btn"
                >
                  <Link to="/profile">
                    <User className="mr-2 h-4 w-4 text-lime-400" />
                    {t("nav.profile")}
                  </Link>
                </Button>
              )}

              <Button
                onClick={handleLogout}
                variant="outline"
                className="h-11 rounded-full border-2 border-zinc-200 px-4 font-black text-zinc-700 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                data-testid="header-logout-btn"
              >
                <LogOut className="mr-2 h-4 w-4" />
                {t("nav.logout")}
              </Button>
            </>
          ) : (
            <>
              <Button
                asChild
                variant="outline"
                className="h-11 rounded-full border-2 border-zinc-200 px-5 font-black hover:border-black hover:bg-black hover:text-white"
                data-testid="header-login-btn"
              >
                <Link to="/login">
                  <LockKeyhole className="mr-2 h-4 w-4" />
                  {t("nav.login")}
                </Link>
              </Button>

              <Button
                asChild
                className="h-11 rounded-full bg-lime-400 px-5 font-black text-black hover:bg-lime-500"
                data-testid="header-register-btn"
              >
                <Link to="/register">
                  <UserPlus className="mr-2 h-4 w-4" />
                  {t("nav.register")}
                </Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile button */}
        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-zinc-100 text-black transition hover:bg-lime-400 lg:hidden"
          data-testid="mobile-menu-btn"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-black/5 bg-white px-4 py-4 shadow-xl lg:hidden">
          <div className="mx-auto max-w-7xl">
            {/* <div className="mb-4 rounded-[20px] bg-black p-4 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[14px] bg-lime-400">
                  <Sparkles className="h-5 w-5 text-black" />
                </div>

                <div>
                  <p className="font-display text-lg font-black">
                    FRYRENT
                  </p>
                  <p className="text-xs text-zinc-400">
                    Car rental marketplace
                  </p>
                </div>
              </div>
            </div> */}

            <nav className="grid gap-2">
              <NavLink
                to="/"
                end
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {t("nav.home")}
                <ChevronRight className="h-4 w-4" />
              </NavLink>

              <NavLink
                to="/cars"
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {t("nav.cars")}
                <ChevronRight className="h-4 w-4" />
              </NavLink>

              <NavLink
                to="/companies"
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {t("nav.companies")}
                <ChevronRight className="h-4 w-4" />
              </NavLink>

              <NavLink
                to="/pricing-plans"
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {t("nav.pricingPlans")}
                <ChevronRight className="h-4 w-4" />
              </NavLink>

              <NavLink
                to="/faq"
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {t("nav.faq")}
                <ChevronRight className="h-4 w-4" />
              </NavLink>

              <NavLink
                to="/contact"
                onClick={() => setOpen(false)}
                className={mobileLinkClass}
              >
                {t("nav.contact")}
                <ChevronRight className="h-4 w-4" />
              </NavLink>

            </nav>

            <div className="mt-4 rounded-[18px] bg-zinc-50 p-3">
              <LangSwitcher />
            </div>

            <div className="mt-4 grid gap-2 border-t border-black/5 pt-4">
              {user && user !== false ? (
                <>
                  {user.role === "admin" && (
                    <Button
                      asChild
                      className="h-12 rounded-[14px] bg-black font-black text-white hover:bg-zinc-800"
                    >
                      <Link to="/admin" onClick={() => setOpen(false)}>
                        <Shield className="mr-2 h-4 w-4 text-lime-400" />
                        {t("nav.admin")}
                      </Link>
                    </Button>
                  )}

                  {user.role === "company" && (
                    <Button
                      asChild
                      className="h-12 rounded-[14px] bg-black font-black text-white hover:bg-zinc-800"
                    >
                      <Link to="/dashboard" onClick={() => setOpen(false)}>
                        <LayoutDashboard className="mr-2 h-4 w-4 text-lime-400" />
                        {t("nav.dashboard")}
                      </Link>
                    </Button>
                  )}

                  {user.role === "client" && (
                    <Button
                      asChild
                      className="h-12 rounded-[14px] bg-black font-black text-white hover:bg-zinc-800"
                    >
                      <Link to="/profile" onClick={() => setOpen(false)}>
                        <User className="mr-2 h-4 w-4 text-lime-400" />
                        {t("nav.profile")}
                      </Link>
                    </Button>
                  )}

                  <Button
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    variant="outline"
                    className="h-12 rounded-[14px] border-2 border-red-100 font-black text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    {t("nav.logout")}
                  </Button>
                </>
              ) : (
                <>
                  <Button
                    asChild
                    variant="outline"
                    className="h-12 rounded-[14px] border-2 border-black font-black"
                  >
                    <Link to="/login" onClick={() => setOpen(false)}>
                      <LockKeyhole className="mr-2 h-4 w-4" />
                      {t("nav.login")}
                    </Link>
                  </Button>

                  <Button
                    asChild
                    className="h-12 rounded-[14px] bg-lime-400 font-black text-black hover:bg-lime-500"
                  >
                    <Link to="/register" onClick={() => setOpen(false)}>
                      <UserPlus className="mr-2 h-4 w-4" />
                      {t("nav.register")}
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}