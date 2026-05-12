import { useState, useEffect } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../context/I18nContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { toast } from "sonner";
import {
  User,
  Building2,
  Clock,
  Sparkles,
  ShieldCheck,
  Car,
  Mail,
  Lock,
  Phone,
  MapPin,
  FileText,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import { useSEO } from "../lib/seo";

export default function RegisterPage() {
  const { register } = useAuth();
  const { t, lang } = useI18n();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  useSEO({
    title: lang === "en" ? "Create account" : "Creare cont",
    description: "Creează cont FRYRENT — client sau companie de chirie auto.",
    path: "/register",
    lang,
    noindex: true,
  });

  const [role, setRole] = useState(
    params.get("role") === "company" ? "company" : "client"
  );
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [pendingMsg, setPendingMsg] = useState(false);

  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    phone: "",
    company_name: "",
    company_address: "",
    company_city: "Chișinău",
    company_description: "",
  });

  useEffect(() => {
    if (params.get("role") === "company") {
      setRole("company");
    }
  }, [params]);

  useEffect(() => {
    setStep(1);
  }, [role]);

  const validateAccountStep = () => {
    if (!form.name.trim()) {
      toast.error(lang === "en" ? "Name is required." : "Numele este obligatoriu.");
      return false;
    }

    if (!form.email.trim()) {
      toast.error(lang === "en" ? "Email is required." : "Emailul este obligatoriu.");
      return false;
    }

    if (!form.password.trim()) {
      toast.error(lang === "en" ? "Password is required." : "Parola este obligatorie.");
      return false;
    }

    if (form.password.length < 6) {
      toast.error(
        lang === "en"
          ? "Password must have at least 6 characters."
          : "Parola trebuie să aibă minim 6 caractere."
      );
      return false;
    }

    return true;
  };

  const handleNext = () => {
    if (!validateAccountStep()) return;
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAccountStep()) return;

    if (role === "company" && !form.company_name.trim()) {
      toast.error(
        lang === "en"
          ? "Company name is required."
          : "Denumirea companiei este obligatorie."
      );
      return;
    }

    setLoading(true);

    const res = await register({
      ...form,
      role,
    });

    setLoading(false);

    if (res.ok) {
      if (role === "company") {
        setPendingMsg(true);
      } else {
        toast.success(t("auth.register.title") + " ✓");
        navigate("/");
      }
    } else {
      toast.error(res.error);
    }
  };

  if (pendingMsg) {
    return (
      <div
        className="relative min-h-screen overflow-hidden bg-black px-4 md:py-12"
        data-testid="register-pending-page"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 via-black to-black" />

        <div className="relative flex min-h-[calc(100vh-96px)] items-center justify-center">
          <div className="w-full max-w-md rounded-[28px] border border-orange-400/20 bg-white p-8 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-[18px] bg-orange-400">
              <Clock className="h-8 w-8 text-white" />
            </div>

            <h1 className="mt-5 font-display text-3xl font-black">
              {t("auth.register.title")} ✓
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600">
              {t("auth.register.pendingMsg")}
            </p>

            <Button
              asChild
              className="mt-7 rounded-[12px] bg-black px-6 py-6 text-white hover:bg-zinc-800"
            >
              <Link to="/dashboard">
                {t("nav.dashboard")}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const isCompanyStep = role === "company" && step === 2;

  return (
    <div
      className="relative min-h-screen overflow-hidden bg-black px-4 py-12"
      data-testid="register-page"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-black to-black" />
      <div className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
      <div className="absolute -right-24 bottom-10 h-96 w-96 rounded-full bg-white/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-[calc(100vh-96px)] max-w-7xl items-center">
        <div className="grid w-full gap-10 lg:grid-cols-[1fr_560px] lg:items-center">
          <div className="hidden lg:block">
            <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
              <Sparkles className="h-3.5 w-3.5" />
              FRYRENT
            </span>

            <h1 className="mt-6 max-w-2xl font-display text-5xl font-black leading-tight text-white">
              {lang === "en"
                ? "Create your account and start your journey."
                : "Creează un cont și începe experiența FRYRENT."}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
              {lang === "en"
                ? "Register as a customer or car rental company and access the modern FRYRENT ecosystem."
                : "Înregistrează-te ca și client sau companie de chirie auto și accesează ecosistemul modern FRYRENT."}
            </p>

            <div className="mt-8 grid max-w-xl gap-4 sm:grid-cols-3">
              <div className="rounded-[18px] bg-white/10 p-4 backdrop-blur">
                <Car className="h-6 w-6 text-lime-400" />
                <p className="mt-3 text-sm font-bold text-white">
                  {lang === "en" ? "Cars" : "Mașini"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {lang === "en" ? "Fast booking" : "Rezervare rapidă"}
                </p>
              </div>

              <div className="rounded-[18px] bg-white/10 p-4 backdrop-blur">
                <Building2 className="h-6 w-6 text-lime-400" />
                <p className="mt-3 text-sm font-bold text-white">
                  {lang === "en" ? "Companies" : "Companii"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {lang === "en" ? "Fleet management" : "Gestionare flotă"}
                </p>
              </div>

              <div className="rounded-[18px] bg-white/10 p-4 backdrop-blur">
                <ShieldCheck className="h-6 w-6 text-lime-400" />
                <p className="mt-3 text-sm font-bold text-white">
                  {lang === "en" ? "Secure" : "Sigur"}
                </p>
                <p className="mt-1 text-xs text-zinc-400">
                  {lang === "en" ? "Protected platform" : "Platformă protejată"}
                </p>
              </div>
            </div>
          </div>

          <div className="w-full">
            <div className="rounded-[28px] border border-white/10 bg-white p-6 shadow-2xl md:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] bg-lime-400">
                  {role === "company" ? (
                    <Building2 className="h-6 w-6 text-black" />
                  ) : (
                    <User className="h-6 w-6 text-black" />
                  )}
                </div>

                <div>
                  <h1 className="font-display text-3xl font-black text-black">
                    {t("auth.register.title")}
                  </h1>

                  <p className="mt-1 text-sm text-zinc-500">
                    {isCompanyStep
                      ? lang === "en"
                        ? "Complete your company details"
                        : "Completează datele companiei"
                      : t("auth.register.subtitle")}
                  </p>
                </div>
              </div>

              <div
                className="mt-6 grid grid-cols-2 gap-2 rounded-[14px] bg-zinc-100 p-1"
                data-testid="register-role-tabs"
              >
                <button
                  type="button"
                  onClick={() => {
                    setRole("client");
                    setStep(1);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-[12px] py-3 text-sm font-black transition-all ${
                    role === "client"
                      ? "bg-white shadow text-black"
                      : "text-zinc-500"
                  }`}
                  data-testid="role-client-btn"
                >
                  <User className="h-4 w-4" />
                  {t("auth.register.client")}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setRole("company");
                    setStep(1);
                  }}
                  className={`flex items-center justify-center gap-2 rounded-[12px] py-3 text-sm font-black transition-all ${
                    role === "company"
                      ? "bg-lime-400 text-black shadow"
                      : "text-zinc-500"
                  }`}
                  data-testid="role-company-btn"
                >
                  <Building2 className="h-4 w-4" />
                  {t("auth.register.company")}
                </button>
              </div>

              {role === "company" && (
                <div className="mt-5">
                  <div className="mb-2 flex items-center justify-between text-xs font-bold text-zinc-500">
                    <span>{lang === "en" ? "Account" : "Date cont"}</span>
                    <span>{lang === "en" ? "Company" : "Date companie"}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        step >= 1 ? "bg-lime-400" : "bg-zinc-200"
                      }`}
                    />
                    <div
                      className={`h-2 rounded-full transition-all duration-500 ${
                        step >= 2 ? "bg-lime-400" : "bg-zinc-200"
                      }`}
                    />
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-7">
                {!isCompanyStep ? (
                  <div className="animate-in fade-in slide-in-from-left-3 duration-300 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormInput
                        label={
                          role === "company"
                            ? t("auth.register.contactName")
                            : t("auth.register.fullName")
                        }
                        icon={User}
                        value={form.name}
                        onChange={(value) => setForm({ ...form, name: value })}
                        required
                        testid="register-name-input"
                      />

                      <FormInput
                        label={t("common.phone")}
                        icon={Phone}
                        value={form.phone}
                        onChange={(value) => setForm({ ...form, phone: value })}
                        testid="register-phone-input"
                      />
                    </div>

                    <FormInput
                      label={t("common.email")}
                      icon={Mail}
                      type="email"
                      value={form.email}
                      onChange={(value) => setForm({ ...form, email: value })}
                      required
                      testid="register-email-input"
                    />

                    <FormInput
                      label={`${t("common.password")} (min 6)`}
                      icon={Lock}
                      type="password"
                      value={form.password}
                      onChange={(value) => setForm({ ...form, password: value })}
                      required
                      minLength={6}
                      testid="register-password-input"
                    />
                  </div>
                ) : (
                  <div className="animate-in fade-in slide-in-from-right-3 duration-300 space-y-5 rounded-[20px] border border-lime-300 bg-lime-50 p-5">
                    <p className="font-display text-lg font-black">
                      {t("auth.register.companyData")}
                    </p>

                    <FormInput
                      label={t("auth.register.companyName")}
                      icon={Building2}
                      value={form.company_name}
                      onChange={(value) =>
                        setForm({ ...form, company_name: value })
                      }
                      required
                      testid="register-company-name"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormInput
                        label={t("common.city")}
                        icon={MapPin}
                        value={form.company_city}
                        onChange={(value) =>
                          setForm({ ...form, company_city: value })
                        }
                        testid="register-company-city"
                      />

                      <FormInput
                        label={t("common.address")}
                        value={form.company_address}
                        onChange={(value) =>
                          setForm({ ...form, company_address: value })
                        }
                        testid="register-company-address"
                      />
                    </div>

                    <div>
                      <Label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
                        {t("common.description")}
                      </Label>

                      <div className="relative rounded-[12px] border border-zinc-200 bg-white transition focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-lime-100">
                        <FileText className="absolute left-3 top-4 h-4 w-4 text-zinc-400" />

                        <Textarea
                          rows={4}
                          value={form.company_description}
                          onChange={(e) =>
                            setForm({
                              ...form,
                              company_description: e.target.value,
                            })
                          }
                          className="min-h-[110px] border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
                          data-testid="register-company-desc"
                        />
                      </div>
                    </div>

                    <div className="rounded-[14px] bg-white p-4 text-xs leading-relaxed text-zinc-600">
                      *{" "}
                      {lang === "en"
                        ? "Company accounts are manually reviewed before public listing."
                        : "Conturile companiilor sunt revizuite manual înainte de listarea publică."}
                    </div>
                  </div>
                )}

                <div className="mt-6 flex gap-3">
                  {isCompanyStep && (
                    <Button
                      type="button"
                      onClick={() => setStep(1)}
                      variant="outline"
                      className="h-14 flex-1 rounded-[12px] border-2 border-black font-black"
                    >
                      <ArrowLeft className="mr-2 h-5 w-5" />
                      {lang === "en" ? "Back" : "Înapoi"}
                    </Button>
                  )}

                  {role === "company" && step === 1 ? (
                    <Button
                      type="button"
                      onClick={handleNext}
                      className="h-14 flex-1 rounded-[12px] bg-lime-400 text-base font-black text-black hover:bg-lime-500"
                    >
                      {lang === "en" ? "Continue" : "Continuă"}
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      disabled={loading}
                      className={`h-14 flex-1 rounded-[12px] text-base font-black ${
                        role === "company"
                          ? "bg-lime-400 text-black hover:bg-lime-500"
                          : "bg-black text-white hover:bg-zinc-800"
                      }`}
                      data-testid="register-submit-btn"
                    >
                      {loading
                        ? "..."
                        : role === "company"
                        ? t("auth.register.submitCompany")
                        : t("auth.register.submitClient")}

                      {!loading && <ArrowRight className="ml-2 h-5 w-5" />}
                    </Button>
                  )}
                </div>
              </form>

              <p className="mt-6 text-center text-sm text-zinc-600">
                {t("auth.register.haveAccount")}{" "}
                <Link
                  to="/login"
                  className="font-black text-black hover:text-lime-500"
                >
                  {t("auth.login.title")}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormInput({
  label,
  icon: Icon,
  type = "text",
  value,
  onChange,
  required = false,
  minLength,
  testid,
}) {
  return (
    <div>
      <Label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
        {label}
      </Label>

      <div className="relative rounded-[12px] border border-zinc-200 bg-white transition focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-lime-100">
        {Icon && (
          <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
        )}

        <Input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          minLength={minLength}
          className={`h-12 border-0 bg-transparent shadow-none focus-visible:ring-0 ${
            Icon ? "pl-10" : "px-3"
          }`}
          data-testid={testid}
        />
      </div>
    </div>
  );
}