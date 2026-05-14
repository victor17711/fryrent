import { useEffect, useMemo, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import {
  Upload,
  Plus,
  Trash2,
  MapPin,
  ShieldCheck,
  Clock3,
  Moon,
  Copy,
  CalendarClock,
} from "lucide-react";

const newId = () => Math.random().toString(36).slice(2, 10);

const WEEK_DAYS = [
  { key: "0", label: "Luni", short: "Lun" },
  { key: "1", label: "Marți", short: "Mar" },
  { key: "2", label: "Miercuri", short: "Mie" },
  { key: "3", label: "Joi", short: "Joi" },
  { key: "4", label: "Vineri", short: "Vin" },
  { key: "5", label: "Sâmbătă", short: "Sâm" },
  { key: "6", label: "Duminică", short: "Dum" },
];

const DEFAULT_WORKING_HOURS = WEEK_DAYS.reduce((acc, day) => {
  acc[day.key] = {
    open: "09:00",
    close: "18:00",
    closed: false,
  };
  return acc;
}, {});

const normalizeWorkingHours = (workingHours) => {
  const source =
    workingHours && typeof workingHours === "object" ? workingHours : {};

  return WEEK_DAYS.reduce((acc, day) => {
    const item = source[day.key] || {};

    acc[day.key] = {
      open: item.open || "09:00",
      close: item.close || "18:00",
      closed: Boolean(item.closed),
    };

    return acc;
  }, {});
};

const toMoneyNumber = (value) => {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export default function DashboardCompany() {
  const [company, setCompany] = useState(null);
  const [form, setForm] = useState({});
  const [uploading, setUploading] = useState({ logo: false, cover: false });

  useEffect(() => {
    api.get("/dashboard/company").then((r) => {
      setCompany(r.data);
      setForm({
        ...r.data,
        pickup_locations: r.data.pickup_locations || [],
        insurance_options: r.data.insurance_options || [],
        working_hours: normalizeWorkingHours(r.data.working_hours),
        after_hours_pickup_fee: r.data.after_hours_pickup_fee ?? 0,
        after_hours_return_fee: r.data.after_hours_return_fee ?? 0,
      });
    });
  }, []);

  const workingHoursPreview = useMemo(() => {
    const workingHours = normalizeWorkingHours(form.working_hours);
    const openDays = WEEK_DAYS.filter((day) => !workingHours[day.key]?.closed);

    if (!openDays.length) return "Toate zilele sunt marcate ca închise";

    const first = workingHours[openDays[0].key];
    const sameSchedule = openDays.every((day) => {
      const item = workingHours[day.key];
      return item.open === first.open && item.close === first.close;
    });

    if (sameSchedule && openDays.length === 7) {
      return `Zilnic ${first.open} - ${first.close}`;
    }

    if (sameSchedule) {
      return `${openDays.map((day) => day.short).join(", ")} · ${first.open} - ${first.close}`;
    }

    return "Program personalizat pe zile";
  }, [form.working_hours]);

  const save = async (e) => {
    e.preventDefault();

    try {
      const payload = {
        ...form,
        pickup_locations: form.pickup_locations || [],
        insurance_options: form.insurance_options || [],
        working_hours: normalizeWorkingHours(form.working_hours),
        after_hours_pickup_fee: toMoneyNumber(form.after_hours_pickup_fee),
        after_hours_return_fee: toMoneyNumber(form.after_hours_return_fee),
      };

      const { data } = await api.put("/dashboard/company", payload);

      setCompany(data);
      setForm({
        ...data,
        pickup_locations: data.pickup_locations || [],
        insurance_options: data.insurance_options || [],
        working_hours: normalizeWorkingHours(data.working_hours),
        after_hours_pickup_fee: data.after_hours_pickup_fee ?? 0,
        after_hours_return_fee: data.after_hours_return_fee ?? 0,
      });

      toast.success("Profilul companiei a fost actualizat");
    } catch (e) {
      toast.error(
        formatApiError(e.response?.data?.detail) ||
          "Nu am putut salva modificările"
      );
    }
  };

  const handleUpload = async (file, field) => {
    setUploading((prev) => ({ ...prev, [field]: true }));

    try {
      const fd = new FormData();
      fd.append("file", file);

      const { data } = await api.post("/upload", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const url = `${process.env.REACT_APP_BACKEND_URL}${data.url}`;

      setForm((f) => ({
        ...f,
        [field === "logo" ? "logo_url" : "cover_url"]: url,
      }));

      toast.success("Imagine încărcată");
    } catch (e) {
      toast.error(
        formatApiError(e.response?.data?.detail) ||
          "Nu am putut încărca imaginea"
      );
    } finally {
      setUploading((prev) => ({ ...prev, [field]: false }));
    }
  };

  // Locations CRUD (in-memory until save)
  const addLocation = () =>
    setForm((f) => ({
      ...f,
      pickup_locations: [
        ...(f.pickup_locations || []),
        { id: newId(), name: "", address: "", price: 0 },
      ],
    }));

  const updateLocation = (id, key, value) =>
    setForm((f) => ({
      ...f,
      pickup_locations: (f.pickup_locations || []).map((l) =>
        l.id === id ? { ...l, [key]: value } : l
      ),
    }));

  const removeLocation = (id) =>
    setForm((f) => ({
      ...f,
      pickup_locations: (f.pickup_locations || []).filter((l) => l.id !== id),
    }));

  // Insurance CRUD
  const addInsurance = () =>
    setForm((f) => ({
      ...f,
      insurance_options: [
        ...(f.insurance_options || []),
        { id: newId(), name: "", description: "", price_per_day: 0 },
      ],
    }));

  const updateInsurance = (id, key, value) =>
    setForm((f) => ({
      ...f,
      insurance_options: (f.insurance_options || []).map((i) =>
        i.id === id ? { ...i, [key]: value } : i
      ),
    }));

  const removeInsurance = (id) =>
    setForm((f) => ({
      ...f,
      insurance_options: (f.insurance_options || []).filter(
        (i) => i.id !== id
      ),
    }));

  // Working hours
  const updateWorkingDay = (dayKey, key, value) =>
    setForm((f) => {
      const workingHours = normalizeWorkingHours(f.working_hours);

      return {
        ...f,
        working_hours: {
          ...workingHours,
          [dayKey]: {
            ...workingHours[dayKey],
            [key]: value,
          },
        },
      };
    });

  const toggleClosedDay = (dayKey) =>
    setForm((f) => {
      const workingHours = normalizeWorkingHours(f.working_hours);
      const current = workingHours[dayKey];

      return {
        ...f,
        working_hours: {
          ...workingHours,
          [dayKey]: {
            ...current,
            closed: !current.closed,
          },
        },
      };
    });

  const applyMondayToAll = () =>
    setForm((f) => {
      const workingHours = normalizeWorkingHours(f.working_hours);
      const monday = workingHours["0"] || DEFAULT_WORKING_HOURS["0"];

      return {
        ...f,
        working_hours: WEEK_DAYS.reduce((acc, day) => {
          acc[day.key] = { ...monday };
          return acc;
        }, {}),
      };
    });

  const resetWorkingHours = () =>
    setForm((f) => ({
      ...f,
      working_hours: normalizeWorkingHours(DEFAULT_WORKING_HOURS),
    }));

  if (!company) return <p className="text-zinc-500">Se încarcă...</p>;

  return (
    <div data-testid="dashboard-company">
      <h1 className="font-display text-3xl font-black">Profilul companiei</h1>
      <p className="mt-1 text-zinc-600">Informațiile vizibile clienților</p>

      <form onSubmit={save} className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* General info */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <h2 className="mb-4 font-display font-bold">
              Informații generale
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <Label className="text-xs font-bold">Nume companie</Label>
                <Input
                  value={form.name || ""}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="rounded-[10px]"
                  data-testid="company-name-input"
                />
              </div>

              <div>
                <Label className="text-xs font-bold">Email</Label>
                <Input
                  type="email"
                  value={form.email || ""}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="contact@firma.md"
                  className="rounded-[10px]"
                  data-testid="company-email-input"
                />
              </div>

              <div>
                <Label className="text-xs font-bold">Telefon</Label>
                <Input
                  value={form.phone || ""}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="rounded-[10px]"
                />
              </div>

              <div>
                <Label className="text-xs font-bold">Oraș</Label>
                <Input
                  value={form.city || ""}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="rounded-[10px]"
                />
              </div>

              <div>
                <Label className="text-xs font-bold">Adresă</Label>
                <Input
                  value={form.address || ""}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                  className="rounded-[10px]"
                />
              </div>

              <div className="sm:col-span-2">
                <Label className="text-xs font-bold">Descriere</Label>
                <Textarea
                  rows={4}
                  value={form.description || ""}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="rounded-[10px]"
                  data-testid="company-desc-input"
                />
              </div>
            </div>
          </div>

          {/* Messengers */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <h2 className="mb-1 font-display font-bold">Mesageri</h2>
            <p className="mb-4 text-xs text-zinc-500">
              Numere/handler-uri pentru WhatsApp, Telegram, Viber. Lasă gol
              pentru a ascunde butonul.
            </p>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label className="flex items-center gap-1 text-xs font-bold">
                  <span className="text-[#25D366]">●</span> WhatsApp
                </Label>
                <Input
                  value={form.whatsapp || ""}
                  onChange={(e) =>
                    setForm({ ...form, whatsapp: e.target.value })
                  }
                  placeholder="+37369123456"
                  className="rounded-[10px]"
                  data-testid="whatsapp-input"
                />
              </div>

              <div>
                <Label className="flex items-center gap-1 text-xs font-bold">
                  <span className="text-[#229ED9]">●</span> Telegram
                </Label>
                <Input
                  value={form.telegram || ""}
                  onChange={(e) =>
                    setForm({ ...form, telegram: e.target.value })
                  }
                  placeholder="@username"
                  className="rounded-[10px]"
                  data-testid="telegram-input"
                />
              </div>

              <div>
                <Label className="flex items-center gap-1 text-xs font-bold">
                  <span className="text-[#7360F2]">●</span> Viber
                </Label>
                <Input
                  value={form.viber || ""}
                  onChange={(e) => setForm({ ...form, viber: e.target.value })}
                  placeholder="+37369123456"
                  className="rounded-[10px]"
                  data-testid="viber-input"
                />
              </div>
            </div>
          </div>

          {/* Working hours + after-hours fees */}
<div className="overflow-hidden rounded-[12px] border border-black/5 bg-white shadow-sm">
  <div className="flex items-center justify-between bg-black px-4 py-3 text-white">
    <div>
      <h2 className="flex items-center gap-2 font-display text-base font-black">
        <CalendarClock className="h-4 w-4 text-lime-400" />
        Program & taxe extra
      </h2>

      <p className="mt-0.5 text-[11px] text-zinc-400">
        Taxe automate pentru rezervări în afara programului.
      </p>
    </div>

    <div className="rounded-full border border-white/10 bg-white/10 px-2.5 py-1 text-[10px] font-black text-lime-300">
      {workingHoursPreview}
    </div>
  </div>

  <div className="space-y-4 p-4">
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-[10px] border border-zinc-200 bg-zinc-50 p-3">
        <Label className="mb-1.5 flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-zinc-500">
          <Moon className="h-3.5 w-3.5 text-lime-500" />
          Taxă preluare (€)
        </Label>

        <Input
          type="number"
          min="0"
          step="0.01"
          value={form.after_hours_pickup_fee ?? 0}
          onChange={(e) =>
            setForm({
              ...form,
              after_hours_pickup_fee: toMoneyNumber(e.target.value),
            })
          }
          className="h-9 rounded-[9px] border-zinc-200 bg-white text-sm font-bold"
          data-testid="after-hours-pickup-fee-input"
        />
      </div>

      <div className="rounded-[10px] border border-zinc-200 bg-zinc-50 p-3">
        <Label className="mb-1.5 flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-zinc-500">
          <Moon className="h-3.5 w-3.5 text-lime-500" />
          Taxă predare (€)
        </Label>

        <Input
          type="number"
          min="0"
          step="0.01"
          value={form.after_hours_return_fee ?? 0}
          onChange={(e) =>
            setForm({
              ...form,
              after_hours_return_fee: toMoneyNumber(e.target.value),
            })
          }
          className="h-9 rounded-[9px] border-zinc-200 bg-white text-sm font-bold"
          data-testid="after-hours-return-fee-input"
        />
      </div>
    </div>

    <div className="flex flex-wrap gap-2">
      <Button
        type="button"
        onClick={applyMondayToAll}
        variant="outline"
        size="sm"
        className="h-8 rounded-[9px] border-black bg-white px-3 text-[11px] font-black text-black hover:bg-black hover:text-white"
      >
        <Copy className="mr-1 h-3 w-3" />
        Copiază luni
      </Button>

      <Button
        type="button"
        onClick={resetWorkingHours}
        variant="outline"
        size="sm"
        className="h-8 rounded-[9px] border-zinc-200 bg-white px-3 text-[11px] font-black text-zinc-700 hover:bg-zinc-100"
      >
        Reset 09-18
      </Button>
    </div>

    <div className="space-y-1.5">
      {WEEK_DAYS.map((day) => {
        const current =
          normalizeWorkingHours(form.working_hours)[day.key] ||
          DEFAULT_WORKING_HOURS[day.key];

        return (
          <div
            key={day.key}
            className={`grid gap-2 rounded-[10px] border p-2.5 transition md:grid-cols-[90px_1fr_1fr_90px] md:items-center ${
              current.closed
                ? "border-zinc-200 bg-zinc-50 opacity-70"
                : "border-zinc-200 bg-white hover:border-lime-300"
            }`}
          >
            <div>
              <p className="text-sm font-black text-black">
                {day.label}
              </p>
            </div>

            <Input
              type="time"
              value={current.open}
              disabled={current.closed}
              onChange={(e) =>
                updateWorkingDay(day.key, "open", e.target.value)
              }
              className="h-9 rounded-[9px] bg-zinc-50 text-sm font-bold disabled:opacity-50"
              data-testid={`working-hours-${day.key}-open`}
            />

            <Input
              type="time"
              value={current.close}
              disabled={current.closed}
              onChange={(e) =>
                updateWorkingDay(day.key, "close", e.target.value)
              }
              className="h-9 rounded-[9px] bg-zinc-50 text-sm font-bold disabled:opacity-50"
              data-testid={`working-hours-${day.key}-close`}
            />

            <label
              className={`flex h-9 cursor-pointer items-center justify-center gap-1 rounded-[9px] border px-2 text-[11px] font-black transition ${
                current.closed
                  ? "border-red-200 bg-red-50 text-red-600"
                  : "border-lime-200 bg-lime-50 text-lime-700 hover:bg-lime-100"
              }`}
            >
              <input
                type="checkbox"
                checked={current.closed}
                onChange={() => toggleClosedDay(day.key)}
                className="h-3 w-3 accent-lime-500"
                data-testid={`working-hours-${day.key}-closed`}
              />
              Închis
            </label>
          </div>
        );
      })}
    </div>
  </div>
</div>

          {/* Pickup locations */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-display font-bold">
                  <MapPin className="h-4 w-4 text-lime-500" /> Locuri
                  preluare/retur
                </h2>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Setează locațiile și prețul per locație. Clientul va alege la
                  rezervare.
                </p>
              </div>

              <Button
                type="button"
                onClick={addLocation}
                size="sm"
                className="rounded-[10px] bg-black text-white"
                data-testid="add-location-btn"
              >
                <Plus className="mr-1 h-3 w-3" /> Adaugă
              </Button>
            </div>

            <div className="space-y-3">
              {(form.pickup_locations || []).length === 0 && (
                <p className="text-sm italic text-zinc-400">
                  Nicio locație configurată. Adaugă cel puțin una (ex: oficiu).
                </p>
              )}

              {(form.pickup_locations || []).map((loc) => (
                <div
                  key={loc.id}
                  className="grid items-end gap-2 sm:grid-cols-[1fr_1fr_120px_40px]"
                  data-testid={`location-${loc.id}`}
                >
                  <div>
                    <Label className="text-[10px] font-bold uppercase">
                      Nume
                    </Label>
                    <Input
                      value={loc.name}
                      onChange={(e) =>
                        updateLocation(loc.id, "name", e.target.value)
                      }
                      placeholder="ex: Aeroport KIV"
                      className="rounded-[10px]"
                    />
                  </div>

                  <div>
                    <Label className="text-[10px] font-bold uppercase">
                      Adresă
                    </Label>
                    <Input
                      value={loc.address || ""}
                      onChange={(e) =>
                        updateLocation(loc.id, "address", e.target.value)
                      }
                      placeholder="adresă"
                      className="rounded-[10px]"
                    />
                  </div>

                  <div>
                    <Label className="text-[10px] font-bold uppercase">
                      Preț (€)
                    </Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={loc.price}
                      onChange={(e) =>
                        updateLocation(
                          loc.id,
                          "price",
                          toMoneyNumber(e.target.value)
                        )
                      }
                      className="rounded-[10px] font-mono-custom"
                    />
                  </div>

                  <Button
                    type="button"
                    onClick={() => removeLocation(loc.id)}
                    size="sm"
                    variant="ghost"
                    className="rounded-[10px] text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Insurance */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h2 className="flex items-center gap-2 font-display font-bold">
                  <ShieldCheck className="h-4 w-4 text-lime-500" /> Tipuri de
                  asigurare
                </h2>
                <p className="mt-0.5 text-xs text-zinc-500">
                  RCA, CASCO basic/full etc. Clientul alege la rezervare.
                </p>
              </div>

              <Button
                type="button"
                onClick={addInsurance}
                size="sm"
                className="rounded-[10px] bg-black text-white"
                data-testid="add-insurance-btn"
              >
                <Plus className="mr-1 h-3 w-3" /> Adaugă
              </Button>
            </div>

            <div className="space-y-3">
              {(form.insurance_options || []).length === 0 && (
                <p className="text-sm italic text-zinc-400">
                  Nicio asigurare configurată.
                </p>
              )}

              {(form.insurance_options || []).map((ins) => (
                <div
                  key={ins.id}
                  className="grid items-end gap-2 sm:grid-cols-[1fr_1.3fr_120px_40px]"
                  data-testid={`insurance-${ins.id}`}
                >
                  <div>
                    <Label className="text-[10px] font-bold uppercase">
                      Nume
                    </Label>
                    <Input
                      value={ins.name}
                      onChange={(e) =>
                        updateInsurance(ins.id, "name", e.target.value)
                      }
                      placeholder="ex: CASCO Full"
                      className="rounded-[10px]"
                    />
                  </div>

                  <div>
                    <Label className="text-[10px] font-bold uppercase">
                      Descriere
                    </Label>
                    <Input
                      value={ins.description || ""}
                      onChange={(e) =>
                        updateInsurance(
                          ins.id,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder="acoperire totală"
                      className="rounded-[10px]"
                    />
                  </div>

                  <div>
                    <Label className="text-[10px] font-bold uppercase">
                      €/zi
                    </Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={ins.price_per_day}
                      onChange={(e) =>
                        updateInsurance(
                          ins.id,
                          "price_per_day",
                          toMoneyNumber(e.target.value)
                        )
                      }
                      className="rounded-[10px] font-mono-custom"
                    />
                  </div>

                  <Button
                    type="button"
                    onClick={() => removeInsurance(ins.id)}
                    size="sm"
                    variant="ghost"
                    className="rounded-[10px] text-red-500 hover:text-red-600"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: logo + cover */}
        <div className="space-y-6">
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <h2 className="mb-4 font-display font-bold">Logo</h2>

            <div className="flex flex-col items-center gap-3">
              <div className="h-32 w-32 overflow-hidden rounded-[10px] bg-zinc-100">
                {form.logo_url && (
                  <img
                    src={form.logo_url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <label className="cursor-pointer rounded-[10px] bg-black px-4 py-2 text-sm font-bold text-white hover:bg-zinc-800">
                <Upload className="mr-2 inline h-4 w-4" />{" "}
                {uploading.logo ? "Upload..." : "Încarcă logo"}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    e.target.files?.[0] &&
                    handleUpload(e.target.files[0], "logo")
                  }
                />
              </label>
            </div>
          </div>

          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <h2 className="mb-4 font-display font-bold">Cover</h2>

            <div className="mb-3 aspect-[16/9] overflow-hidden rounded-[10px] bg-zinc-100">
              {form.cover_url && (
                <img
                  src={form.cover_url}
                  alt=""
                  className="h-full w-full object-cover"
                />
              )}
            </div>

            <label className="block w-full cursor-pointer rounded-[10px] bg-black px-4 py-2 text-center text-sm font-bold text-white hover:bg-zinc-800">
              <Upload className="mr-2 inline h-4 w-4" />{" "}
              {uploading.cover ? "Upload..." : "Încarcă cover"}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  e.target.files?.[0] &&
                  handleUpload(e.target.files[0], "cover")
                }
              />
            </label>
          </div>

          <div className="rounded-[10px] border border-lime-200 bg-lime-50 p-5">
            <p className="font-display text-sm font-black text-black">
              Cum se aplică taxa extra?
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">
              Dacă ora de preluare sau retur aleasă de client este în afara
              programului setat, backend-ul adaugă automat taxa respectivă în
              quote și în rezervare.
            </p>
          </div>
        </div>

        <div className="sticky bottom-4 flex justify-end lg:col-span-3">
          <Button
            type="submit"
            className="rounded-[10px] bg-lime-400 px-8 py-6 font-bold text-black shadow-xl hover:bg-lime-500"
            data-testid="company-save-btn"
          >
            Salvează modificările
          </Button>
        </div>
      </form>
    </div>
  );
}
