import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../context/I18nContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { toast } from "sonner";
import {
  Car,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Building2,
} from "lucide-react";
import { useSEO } from "../lib/seo";

export default function LoginPage() {
  const { login } = useAuth();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useSEO({
    title: lang === "en" ? "Login" : "Autentificare",
    description: "Acces cont FRYRENT",
    path: "/login",
    lang,
    noindex: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await login(email, password);

    setLoading(false);

    if (res.ok) {
      toast.success("✓");

      const dest =
        res.user.role === "admin"
          ? "/admin"
          : res.user.role === "company"
          ? "/dashboard"
          : location.state?.from || "/";

      navigate(dest);
    } else {
      toast.error(res.error);
    }
  };

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-black px-4 py-4 md:py-12"
      data-testid="login-page"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-black to-black" />
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
      <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-96px)] max-w-6xl items-center">
        <div className="grid w-full gap-10 lg:grid-cols-[1fr_430px] lg:items-center">
          
          {/* Left side */}
          <div className="hidden lg:block">
            <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
              <Sparkles className="h-3.5 w-3.5" />
              FRYRENT
            </span>

            <h1 className="mt-6 max-w-2xl font-display text-5xl font-black leading-tight text-white">
              {lang === "en"
                ? "Sign in and manage your car rental journey."
                : "Autentifică-te și gestionează simplu experiența ta de închiriere."}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
              {lang === "en"
                ? "Access your bookings, manage your company dashboard or control the platform from one modern interface."
                : "Accesează rezervările tale, gestionează dashboard-ul companiei sau administrează platforma dintr-o interfață modernă."}
            </p>

            <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-3">
              <div className="rounded-[18px] bg-white/10 p-4 backdrop-blur">
                <Car className="h-6 w-6 text-lime-400" />
                <p className="mt-3 text-sm font-bold text-white">
                  {lang === "en" ? "Cars" : "Mașini"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {lang === "en" ? "Browse & book" : "Caută și rezervă"}
                </p>
              </div>

              <div className="rounded-[18px] bg-white/10 p-4 backdrop-blur">
                <Building2 className="h-6 w-6 text-lime-400" />
                <p className="mt-3 text-sm font-bold text-white">
                  {lang === "en" ? "Companies" : "Companii"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {lang === "en" ? "Manage fleet" : "Gestionează flota"}
                </p>
              </div>

              <div className="rounded-[18px] bg-white/10 p-4 backdrop-blur">
                <ShieldCheck className="h-6 w-6 text-lime-400" />
                <p className="mt-3 text-sm font-bold text-white">
                  {lang === "en" ? "Secure" : "Sigur"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {lang === "en" ? "Protected access" : "Acces protejat"}
                </p>
              </div>
            </div>
          </div>

          {/* Login card */}
          <div className="w-full">
            <div className="rounded-[28px] border border-white/10 bg-white p-6 shadow-2xl md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-lime-400">
                  <Lock className="h-6 w-6 text-black" />
                </div>

                <div>
                  <h1 className="font-display text-3xl font-black text-black">
                    {t("auth.login.title")}
                  </h1>

                  <p className="mt-1 text-sm text-zinc-500">
                    {t("auth.login.subtitle")}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div>
                  <Label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                    {t("common.email")}
                  </Label>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                    <Input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-12 rounded-[12px] pl-10"
                      data-testid="login-email-input"
                    />
                  </div>
                </div>

                <div>
                  <Label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                    {t("common.password")}
                  </Label>

                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

                    <Input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-12 rounded-[12px] pl-10"
                      data-testid="login-password-input"
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="h-14 w-full rounded-[12px] bg-lime-400 text-base font-black text-black hover:bg-lime-500"
                  data-testid="login-submit-btn"
                >
                  {loading ? "..." : t("auth.login.submit")}
                  {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                </Button>
              </form>

              <p className="mt-6 text-center text-sm text-zinc-600">
                {t("auth.login.noAccount")}{" "}
                <Link
                  to="/register"
                  className="font-black text-black hover:text-lime-500"
                >
                  {t("nav.register")}
                </Link>
              </p>

              {/* <div className="mt-6 rounded-[18px] border border-zinc-100 bg-zinc-50 p-4 text-xs text-zinc-600">
                <p className="mb-2 font-black text-black">Demo:</p>

                <div className="space-y-1.5">
                  <p>
                    Client:{" "}
                    <code className="font-mono-custom">
                      client@fryrent.md
                    </code>{" "}
                    / <code>client123</code>
                  </p>

                  <p>
                    Company:{" "}
                    <code className="font-mono-custom">
                      premium@fryrent.md
                    </code>{" "}
                    / <code>company123</code>
                  </p>

                  <p>
                    Admin:{" "}
                    <code className="font-mono-custom">
                      admin@fryrent.md
                    </code>{" "}
                    / <code>admin123</code>
                  </p>
                </div>
              </div> */}
            </div>

            <p className="mt-5 text-center text-xs text-zinc-500">
              {lang === "en"
                ? "Secure access powered by FRYRENT Marketplace"
                : "Acces securizat prin FRYRENT Marketplace"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}