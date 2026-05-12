import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { formatApiError } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useI18n } from "../context/I18nContext";
import { useSEO } from "../lib/seo";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { toast } from "sonner";
import {
  Upload,
  Calendar,
  ChevronRight,
  User,
  Phone,
  Mail,
  Clock3,
  ShieldCheck,
  Sparkles,
  Car,
} from "lucide-react";

const STATUS_LABEL = {
  pending: { color: "bg-zinc-200 text-zinc-700" },
  confirmed: { color: "bg-lime-400 text-black" },
  completed: { color: "bg-blue-100 text-blue-700" },
  cancelled: { color: "bg-red-100 text-red-700" },
};

function formatDateTime(value) {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${day}.${month}.${year} - ${hours}:${minutes}`;
}

export default function ProfilePage() {
  const { user, refresh } = useAuth();
  const { t, lang } = useI18n();

  useSEO({
    title: lang === "en" ? "My account" : "Contul meu",
    description: "Profil utilizator FRYRENT.",
    path: "/profile",
    lang,
    noindex: true,
  });

  const [form, setForm] = useState({
    name: "",
    phone: "",
    age: "",
    avatar_url: "",
  });

  const [bookings, setBookings] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        phone: user.phone || "",
        age: user.age || "",
        avatar_url: user.avatar_url || "",
      });
    }
  }, [user]);

  useEffect(() => {
    api
      .get("/bookings/me")
      .then((r) => setBookings(r.data))
      .catch(() => {});
  }, []);

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      const payload = { ...form };

      if (payload.age === "" || payload.age == null) {
        delete payload.age;
      } else {
        payload.age = Number(payload.age);
      }

      if (!payload.avatar_url) {
        delete payload.avatar_url;
      }

      await api.put("/users/me", payload);
      toast.success(t("profile.saved"));
      refresh();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);

      const { data } = await api.post("/upload", fd, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      const url = `${process.env.REACT_APP_BACKEND_URL}${data.url}`;

      setForm((f) => ({
        ...f,
        avatar_url: url,
      }));

      toast.success("OK");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail));
    } finally {
      setUploading(false);
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-zinc-50" data-testid="profile-page">
      <div className="mx-auto max-w-[1500px] px-2 md:px-10 lg:px-20 py-10 md:py-10">
        {/* HERO */}
        <section className="relative overflow-hidden rounded-[28px] bg-black p-6 text-white md:p-9">
          <div className="absolute inset-0 bg-gradient-to-br from-lime-400/25 via-transparent to-transparent" />
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-lime-400/20 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="inline-flex items-center gap-2 rounded-[10px] bg-lime-400 px-3 py-1 text-xs font-black tracking-widest text-black">
                <Sparkles className="h-3.5 w-3.5" />
                {lang === "en" ? "MY ACCOUNT" : "CONTUL MEU"}
              </span>

              <h1 className="mt-4 font-display text-3xl font-black md:text-5xl">
                {t("profile.title")}
              </h1>

              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300 md:text-base">
                {t("profile.subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-[16px] bg-white/10 px-4 py-3 backdrop-blur">
                <Car className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-lg font-black text-white">
                  {bookings.length}
                </p>
                <p className="text-xs text-zinc-400">
                  {lang === "en" ? "Bookings" : "Rezervări"}
                </p>
              </div>

              <div className="rounded-[16px] bg-white/10 px-4 py-3 backdrop-blur">
                <ShieldCheck className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-lg font-black text-white">
                  {user.role || "client"}
                </p>
                <p className="text-xs text-zinc-400">
                  {lang === "en" ? "Role" : "Rol"}
                </p>
              </div>

              <div className="hidden rounded-[16px] bg-white/10 px-4 py-3 backdrop-blur sm:block">
                <Clock3 className="h-5 w-5 text-lime-400" />
                <p className="mt-2 text-lg font-black text-white">
                  24/7
                </p>
                <p className="text-xs text-zinc-400">
                  Online
                </p>
              </div>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]">
          {/* PROFILE CARD */}
          <aside>
            <form
              onSubmit={save}
              className="sticky top-24 overflow-hidden rounded-[24px] border border-black/5 bg-white shadow-sm"
            >
              <div className="relative bg-black p-6 text-white">
                <div className="absolute inset-0 bg-gradient-to-br from-lime-400/20 via-transparent to-transparent" />

                <div className="relative flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-lime-400 bg-zinc-100">
                      {form.avatar_url ? (
                        <img
                          src={form.avatar_url}
                          alt="avatar"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-lime-400 font-display text-4xl font-black text-black">
                          {form.name?.charAt(0) || <User className="h-10 w-10" />}
                        </div>
                      )}
                    </div>

                    <label
                      className="absolute -bottom-1 -right-1 cursor-pointer rounded-full bg-white p-2 text-black shadow-lg hover:bg-lime-400"
                      title={t("profile.uploadAvatar")}
                      data-testid="avatar-upload-label"
                    >
                      <Upload className="h-3.5 w-3.5" />

                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleUpload}
                        disabled={uploading}
                      />
                    </label>
                  </div>

                  <p className="mt-4 font-display text-xl font-black">
                    {user.name}
                  </p>

                  <p className="mt-1 text-xs text-zinc-300">
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="p-5 md:p-6">
                <div className="space-y-4">
                  <ProfileInput
                    label={t("common.name")}
                    icon={User}
                    value={form.name}
                    onChange={(value) => setForm({ ...form, name: value })}
                    testid="profile-name-input"
                  />

                  <ProfileInput
                    label={t("common.phone")}
                    icon={Phone}
                    value={form.phone}
                    onChange={(value) => setForm({ ...form, phone: value })}
                    testid="profile-phone-input"
                  />

                  <ProfileInput
                    label={t("profile.age")}
                    value={form.age}
                    type="number"
                    min="16"
                    max="100"
                    onChange={(value) => setForm({ ...form, age: value })}
                    testid="profile-age-input"
                  />

                  <Button
                    type="submit"
                    disabled={saving}
                    className="h-12 w-full rounded-[12px] bg-lime-400 font-black text-black hover:bg-lime-500"
                    data-testid="profile-save-btn"
                  >
                    {saving ? "..." : t("profile.save")}
                  </Button>
                </div>
              </div>
            </form>
          </aside>

          {/* HISTORY */}
<main>
  <div className="mb-5 flex items-center justify-between">
    <div>
      <h2 className="font-display text-2xl font-black">
        {t("profile.history")}
      </h2>
      <p className="mt-1 text-sm text-zinc-500">
        {lang === "en" ? "Your booking history" : "Istoricul rezervărilor tale"}
      </p>
    </div>

    <div className="rounded-full bg-black px-4 py-2 text-sm font-black text-lime-400">
      {bookings.length}
    </div>
  </div>

  {bookings.length === 0 ? (
    <div className="rounded-[22px] border border-dashed border-zinc-300 bg-white p-8 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-[16px] bg-lime-100">
        <Car className="h-7 w-7 text-lime-600" />
      </div>

      <p className="mt-4 text-sm text-zinc-500">
        {t("myBookings.empty.desc")}
      </p>

      <Link
        to="/cars"
        className="mt-4 inline-flex rounded-[10px] bg-lime-400 px-5 py-2.5 text-sm font-bold text-black"
      >
        {t("myBookings.empty.cta")}
      </Link>
    </div>
  ) : (
    <div className="grid gap-4">
      {bookings.map((b) => (
        <div
          key={b.id}
          className="overflow-hidden rounded-[22px] border border-black/5 bg-white shadow-sm transition"
          data-testid={`history-${b.id}`}
        >
          <div className="flex flex-col sm:flex-row">
            <Link
              to={`/cars/${b.car_id}`}
              className="relative h-40 w-full overflow-hidden bg-zinc-100 sm:h-auto sm:w-72 sm:flex-shrink-0"
            >
              {b.car?.images?.[0] ? (
                <img
                  src={b.car.images[0]}
                  alt=""
                  className="h-full w-full object-cover transition duration-500 hover:scale-105"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-zinc-100">
                  <Car className="h-8 w-8 text-zinc-400" />
                </div>
              )}

              <span
                className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-wide ${STATUS_LABEL[b.status]?.color}`}
              >
                {t(`booking.status.${b.status}`)}
              </span>
            </Link>

            <div className="flex min-w-0 flex-1 flex-col p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="line-clamp-1 font-display text-lg font-black text-black">
                    {b.car?.brand} {b.car?.model}
                  </h3>

                  {b.company && (
                    <Link
                      to={`/companies/${b.company.slug || b.company.id}`}
                      className="mt-1 line-clamp-1 text-xs font-semibold text-zinc-500 hover:text-lime-500"
                    >
                      {b.company.name}
                    </Link>
                  )}
                </div>

                <div className="text-right">
                  <p className="font-display text-xl font-black leading-none text-black">
                    €{b.total_price.toFixed(0)}
                  </p>
                  <p className="mt-1 text-[10px] text-zinc-400">
                    {b.days} {t("common.days")}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <div className="rounded-[14px] bg-zinc-50 p-3">
                  <div className="mb-1 flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                    <Calendar className="h-3 w-3 text-lime-500" />
                    {lang === "en" ? "Period" : "Perioada"}
                  </div>

                  <p className="text-xs font-bold text-zinc-800">
                    {formatDateTime(b.start_date)}
                  </p>

                  <p className="mt-1 text-xs font-bold text-zinc-800">
                    {formatDateTime(b.end_date)}
                  </p>
                </div>

                {b.company?.phone && (
                  <a
                    href={`tel:${b.company.phone}`}
                    className="rounded-[14px] bg-zinc-50 p-3 transition hover:bg-lime-50"
                  >
                    <div className="mb-1 flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-zinc-400">
                      <Phone className="h-3 w-3 text-lime-500" />
                      {lang === "en" ? "Phone" : "Telefon"}
                    </div>

                    <p className="truncate text-xs font-bold text-zinc-800">
                      {b.company.phone}
                    </p>
                  </a>
                )}
              </div>

              <div className="mt-4 flex items-center justify-end">
                <Link
                  to={`/cars/${b.car_id}`}
                  className="inline-flex items-center gap-1 rounded-[10px] bg-black px-4 py-2.5 text-xs font-bold text-white transition hover:bg-zinc-800"
                >
                  Vezi mașina
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )}
</main>
        </div>
      </div>
    </div>
  );
}

function ProfileInput({
  label,
  icon: Icon,
  value,
  onChange,
  type = "text",
  min,
  max,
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
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`h-12 border-0 bg-transparent shadow-none focus-visible:ring-0 ${
            Icon ? "pl-10" : "px-3"
          }`}
          data-testid={testid}
        />
      </div>
    </div>
  );
}