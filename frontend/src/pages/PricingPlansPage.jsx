import { useEffect, useState } from "react";
import {
  CheckCircle,
  Sparkles,
  Crown,
  Rocket,
  ShieldCheck,
  ArrowRight,
  X,
  User,
  Building2,
  Phone,
  Loader2,
} from "lucide-react";
import api from "../lib/api";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { useI18n } from "../context/I18nContext";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { useSEO, breadcrumbLd } from "../lib/seo";

export default function PricingPlansPage() {
  const { lang } = useI18n();

  useSEO({
    title:
      lang === "en"
        ? "Pricing plans for car rental companies"
        : "Planuri tarifare pentru companii de chirie auto",
    description:
      lang === "en"
        ? "Choose the FRYRENT plan that fits your company: Basic, Pro or Business. Analytics, contract generator, holiday pricing and more."
        : "Alege planul FRYRENT potrivit companiei tale: Basic, Pro sau Business. Analitică, generator contracte, prețuri sărbători și multe altele.",
    keywords: "pret listare companie chirie auto, parteneri FRYRENT, plan business chirie auto Moldova",
    path: "/pricing",
    lang,
    jsonLd: breadcrumbLd([
      { name: "Acasă", url: "/" },
      { name: lang === "en" ? "Pricing" : "Prețuri", url: "/pricing" },
    ]),
  });

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    contactName: "",
    companyName: "",
    phone: "",
  });

  const plans =
    lang === "en"
      ? [
          {
            name: "Basic",
            price: "149",
            period: "month",
            icon: ShieldCheck,
            badge: "START",
            desc: "Perfect for companies that want to list their fleet and start receiving booking requests.",
            features: [
              "Company profile",
              "Unlimited cars listed",
              "Booking requests",
              "Basic dashboard",
              "Email support",
            ],
            cta: "Choose Basic",
            highlighted: false,
          },
          {
            name: "Pro",
            price: "249",
            period: "month",
            icon: Rocket,
            badge: "POPULAR",
            desc: "Best choice for active rental companies that want more visibility and advanced tools.",
            features: [
              "Everything in Basic",
              "Visitor reports in dashboard",
              "Special offer prices for cars",
              "300 monthly Points included",
              "Priority placement",
              "Fast approval of requests",
              "Priority support",
            ],
            cta: "Choose Pro",
            highlighted: true,
          },
          {
            name: "Business",
            price: "349",
            period: "month",
            icon: Crown,
            badge: "PREMIUM",
            desc: "For companies that need maximum visibility, automation tools and premium support.",
            features: [
              "Everything in Pro",
              "Contract generator",
              "Phone support",
              "500 points included monthly",
              "Random social media posts",
              "Set expected prices",
              "Early access to new features",
            ],
            cta: "Choose Business",
            highlighted: false,
          },
        ]
      : [
          {
            name: "Basic",
            price: "149",
            period: "lună",
            icon: ShieldCheck,
            badge: "START",
            desc: "Ideal pentru companiile care vor să își listeze flota și să înceapă să primească rezervări.",
            features: [
              "Profil de companie",
              "Mașini nelimitate listate",
              "Cereri de rezervare",
              "Dashboard de bază",
              "Suport prin email",
            ],
            cta: "Alege Basic",
            highlighted: false,
          },
          {
            name: "Pro",
            price: "249",
            period: "lună",
            icon: Rocket,
            badge: "POPULAR",
            desc: "Cea mai bună alegere pentru companiile active care vor mai multă vizibilitate și instrumente avansate.",
            features: [
              "Tot ce include Basic",
              "Rapoarte cu vizitatori direct în dashboard",
              "Prețuri la ofertă pentru mașini",
              "300 Points incluse lunar",
              "Poziționare prioritară",
              "Aprobare rapidă a cererii",
              "Suport prioritar",
            ],
            cta: "Alege Pro",
            highlighted: true,
          },
          {
            name: "Business",
            price: "349",
            period: "lună",
            icon: Crown,
            badge: "PREMIUM",
            desc: "Pentru companiile care au nevoie de vizibilitate maximă, automatizări și suport premium.",
            features: [
              "Tot ce include Pro",
              "Generator de contract",
              "Suport prin telefon",
              "500 Points incluse lunar",
              "Postări aleatorii pe rețele sociale",
              "Setare prețuri anticipate",
              "Acces timpuriu la funcții noi",
            ],
            cta: "Alege Business",
            highlighted: false,
          },
        ];

        useEffect(() => {
  const stopPageScroll = (e) => {
    const dropdown = e.target.closest(".react-tel-input .country-list");

    if (dropdown) {
      e.stopPropagation();
    }
  };

  document.addEventListener("wheel", stopPageScroll, { passive: false });
  document.addEventListener("touchmove", stopPageScroll, { passive: false });

  return () => {
    document.removeEventListener("wheel", stopPageScroll);
    document.removeEventListener("touchmove", stopPageScroll);
  };
}, []);

  const openPopup = (plan) => {
    setSelectedPlan(plan);
    setSuccess(false);

    setTimeout(() => {
      setIsPopupVisible(true);
    }, 10);
  };

  const closePopup = () => {
    setIsPopupVisible(false);

    setTimeout(() => {
      setSelectedPlan(null);
      setSuccess(false);
      setForm({
        contactName: "",
        companyName: "",
        phone: "",
      });
    }, 250);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedPlan) return;

    setIsSending(true);

    try {
      await api.post("/pricing-plan-requests", {
        contactName: form.contactName,
        companyName: form.companyName,
        phone: form.phone,
        planName: selectedPlan.name,
        planPrice: selectedPlan.price,
        planPeriod: selectedPlan.period,
      });

      setSuccess(true);

      setTimeout(() => {
        closePopup();
      }, 1800);
    } catch (error) {
      console.error(error);
      alert(
        lang === "en"
          ? "Error sending request."
          : "Eroare la trimiterea solicitării."
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="pricing-page">
      <section className="relative overflow-hidden bg-black">
        <div className="absolute inset-0 bg-gradient-to-br from-lime-400/25 via-transparent to-transparent" />
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 text-center lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
            <Sparkles className="h-3.5 w-3.5" />
            {lang === "en" ? "PRICING PLANS" : "PLANURI DE PREȚ"}
          </span>

          <h1 className="mx-auto mt-5 max-w-3xl font-display text-4xl font-black leading-tight text-white md:text-6xl">
            {lang === "en"
              ? "Choose the plan that fits your company"
              : "Alege planul potrivit pentru compania ta"}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-300 md:text-lg">
            {lang === "en"
              ? "Flexible plans for car rental companies that want more visibility, better management and more bookings."
              : "Planuri flexibile pentru companiile de chirii auto care vor mai multă vizibilitate, administrare mai ușoară și mai multe rezervări."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1500px] px-2 py-10 md:px-10 md:py-10 lg:px-20">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const Icon = plan.icon;

            return (
              <div
                key={plan.name}
                className={`relative overflow-hidden rounded-[28px] border p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                  plan.highlighted
                    ? "border-lime-300 bg-black text-white"
                    : "border-black/5 bg-white text-black"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime-400/25 blur-3xl" />
                )}

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <div
                      className={`flex h-14 w-14 items-center justify-center rounded-[18px] ${
                        plan.highlighted ? "bg-lime-400" : "bg-lime-100"
                      }`}
                    >
                      <Icon
                        className={`h-7 w-7 ${
                          plan.highlighted ? "text-black" : "text-lime-600"
                        }`}
                      />
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-black tracking-widest ${
                        plan.highlighted
                          ? "bg-lime-400 text-black"
                          : "bg-black text-lime-400"
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-3xl font-black">
                    {plan.name}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      plan.highlighted ? "text-zinc-300" : "text-zinc-500"
                    }`}
                  >
                    {plan.desc}
                  </p>

                  <div className="mt-7 flex items-end gap-2">
                    <span className="font-display text-5xl font-black">
                      €{plan.price}
                    </span>

                    <span
                      className={`pb-2 text-sm font-semibold ${
                        plan.highlighted ? "text-zinc-300" : "text-zinc-500"
                      }`}
                    >
                      / {plan.period}
                    </span>
                  </div>

                  <Button
                    type="button"
                    onClick={() => openPopup(plan)}
                    className={`mt-7 h-13 w-full rounded-[12px] py-6 text-base font-black ${
                      plan.highlighted
                        ? "bg-lime-400 text-black hover:bg-lime-500"
                        : "bg-black text-white hover:bg-zinc-800"
                    }`}
                  >
                    {plan.cta}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>

                  <div
                    className={`mt-7 border-t pt-6 ${
                      plan.highlighted ? "border-white/10" : "border-zinc-100"
                    }`}
                  >
                    <ul className="space-y-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <CheckCircle
                            className={`mt-0.5 h-5 w-5 flex-shrink-0 ${
                              plan.highlighted
                                ? "text-lime-400"
                                : "text-lime-500"
                            }`}
                          />

                          <span
                            className={`text-sm font-medium ${
                              plan.highlighted
                                ? "text-zinc-200"
                                : "text-zinc-700"
                            }`}
                          >
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-[22px] border border-black/5 bg-white p-6 text-center shadow-sm">
          <p className="text-sm font-bold leading-relaxed text-red-600">
            {lang === "en"
              ? "*You can upgrade, downgrade or cancel your plan anytime. For custom enterprise solutions, contact the FRYRENT team."
              : "*Poți schimba sau anula planul oricând. Pentru soluții personalizate pentru companii mari, contactează echipa FRYRENT."}
          </p>
        </div>
      </section>

      {selectedPlan && (
        <div
          className={`fixed inset-0 z-[9999] flex items-center justify-center px-4 transition duration-300 ${
            isPopupVisible
              ? "pointer-events-auto bg-black/60 opacity-100 backdrop-blur-sm"
              : "pointer-events-none bg-black/0 opacity-0"
          }`}
          onClick={closePopup}
        >
          <div
            className={`relative w-full max-w-[520px] rounded-[30px] border border-white/10 bg-white p-6 shadow-2xl transition duration-300 md:p-8 ${
              isPopupVisible
                ? "translate-y-0 scale-100 opacity-100"
                : "translate-y-4 scale-95 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closePopup}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-black transition hover:bg-black hover:text-white"
              aria-label="Close popup"
            >
              <X className="h-5 w-5" />
            </button>

            {success ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime-400">
                  <CheckCircle className="h-11 w-11 text-black" />
                </div>

                <h2 className="mt-6 font-display text-3xl font-black text-black">
                  {lang === "en" ? "Request sent" : "Solicitarea a fost trimisă"}
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                  {lang === "en"
                    ? "Our team will contact you shortly."
                    : "Echipa noastră te va contacta în curând."}
                </p>
              </div>
            ) : (
              <>
                <div className="pr-10">
                  <span className="inline-flex rounded-full bg-lime-400 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.2em] text-black">
                    {selectedPlan.name} Plan
                  </span>

                  <h2 className="mt-5 font-display text-3xl font-black text-black">
                    {lang === "en"
                      ? "Leave your company details"
                      : "Lasă datele companiei"}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                    {lang === "en"
                      ? "Our team will contact you shortly to activate the selected plan."
                      : "Echipa noastră te va contacta în scurt timp pentru activarea planului selectat."}
                  </p>
                </div>

                <div className="mt-6 rounded-[20px] bg-zinc-50 p-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-black text-black">
                        {selectedPlan.name}
                      </p>

                      <p className="text-xs text-zinc-500">
                        €{selectedPlan.price} / {selectedPlan.period}
                      </p>
                    </div>

                    {(() => {
                      const SelectedIcon = selectedPlan.icon;
                      return <SelectedIcon className="h-6 w-6 text-lime-500" />;
                    })()}
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <FormInput
                    label={lang === "en" ? "Contact name" : "Nume de contact"}
                    icon={User}
                    value={form.contactName}
                    onChange={(value) =>
                      setForm({ ...form, contactName: value })
                    }
                    required
                  />

                  <FormInput
                    label={lang === "en" ? "Company name" : "Nume companie"}
                    icon={Building2}
                    value={form.companyName}
                    onChange={(value) =>
                      setForm({ ...form, companyName: value })
                    }
                    required
                  />

                  <div>
  <Label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
    {lang === "en" ? "Phone number" : "Număr de telefon"}
  </Label>

  <div className="phone-input-wrapper">
    <PhoneInput
  country={"md"}
  value={form.phone}
  onChange={(value) => setForm({ ...form, phone: value })}
  enableSearch={false}
  countryCodeEditable={false}
  inputProps={{
    required: true,
  }}
  containerClass="!w-full"
  inputClass="!w-full"
  buttonClass="!border-0 !bg-transparent"
  dropdownClass="phone-country-dropdown"
/>
  </div>
</div>

                  <Button
                    type="submit"
                    disabled={isSending}
                    className="mt-2 h-14 w-full rounded-[14px] bg-black text-base font-black text-white hover:bg-lime-400 hover:text-black disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {isSending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {lang === "en" ? "Sending..." : "Se trimite..."}
                      </>
                    ) : (
                      <>
                        {lang === "en" ? "Send request" : "Trimite solicitarea"}
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function FormInput({ label, icon: Icon, value, onChange, required = false }) {
  return (
    <div>
      <Label className="mb-2 block text-xs font-bold uppercase tracking-wider text-zinc-500">
        {label}
      </Label>

      <div className="relative rounded-[14px] border border-zinc-200 bg-white transition focus-within:border-lime-400 focus-within:ring-2 focus-within:ring-lime-100">
        <Icon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />

        <Input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          className="h-12 border-0 bg-transparent pl-10 shadow-none focus-visible:ring-0"
        />
      </div>
    </div>
  );
}