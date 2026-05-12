import { useEffect, useMemo, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { toast } from "sonner";
import {
  CalendarRange,
  Plus,
  Lock,
  Trash2,
  Pencil,
  X,
  Car as CarIcon,
  Tag,
  Euro,
  CalendarDays,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

const TIER_LABEL = {
  tier_1_2: "1-2 zile",
  tier_3_5: "3-5 zile",
  tier_6_20: "6-20 zile",
  tier_21_45: "21-45 zile",
  tier_46_plus: "46+ zile",
};

const EMPTY_FORM = {
  name: "",
  start_date: "",
  end_date: "",
  car_id: "__all",
  price_per_day: "",
  pricing_tiers: {
    tier_1_2: "",
    tier_3_5: "",
    tier_6_20: "",
    tier_21_45: "",
    tier_46_plus: "",
  },
  description: "",
  use_tiers: false,
};

export default function DashboardHolidayPricing() {
  const [company, setCompany] = useState(null);
  const [rules, setRules] = useState([]);
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const [c, r, k] = await Promise.allSettled([
        api.get("/dashboard/company"),
        api.get("/dashboard/holiday-pricing"),
        api.get("/dashboard/cars"),
      ]);
      if (c.status === "fulfilled") setCompany(c.value.data);
      if (r.status === "fulfilled") setRules(r.value.data || []);
      if (k.status === "fulfilled") setCars(k.value.data || []);
      setLoading(false);
    })();
  }, []);

  const refresh = async () => {
    try {
      const { data } = await api.get("/dashboard/holiday-pricing");
      setRules(data || []);
    } catch {}
  };

  const carById = useMemo(() => {
    const m = {};
    cars.forEach((c) => (m[c.id] = c));
    return m;
  }, [cars]);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, pricing_tiers: { ...EMPTY_FORM.pricing_tiers } });
    setDialogOpen(true);
  };

  const openEdit = (r) => {
    setEditing(r);
    setForm({
      name: r.name || "",
      start_date: r.start_date || "",
      end_date: r.end_date || "",
      car_id: r.car_id || "__all",
      price_per_day:
        r.price_per_day != null ? String(r.price_per_day) : "",
      pricing_tiers: {
        tier_1_2: r.pricing_tiers?.tier_1_2 ?? "",
        tier_3_5: r.pricing_tiers?.tier_3_5 ?? "",
        tier_6_20: r.pricing_tiers?.tier_6_20 ?? "",
        tier_21_45: r.pricing_tiers?.tier_21_45 ?? "",
        tier_46_plus: r.pricing_tiers?.tier_46_plus ?? "",
      },
      description: r.description || "",
      use_tiers: !!(r.pricing_tiers && Object.values(r.pricing_tiers || {}).some((v) => v != null && v !== "")),
    });
    setDialogOpen(true);
  };

  const save = async (e) => {
    e?.preventDefault?.();
    if (!form.name?.trim()) return toast.error("Adaugă un nume pentru perioadă");
    if (!form.start_date || !form.end_date)
      return toast.error("Completează ambele date");
    if (form.end_date < form.start_date)
      return toast.error("Data finală trebuie să fie după data de început");
    if (!form.use_tiers && !form.price_per_day)
      return toast.error("Specifică un preț/zi");

    const payload = {
      name: form.name.trim(),
      start_date: form.start_date,
      end_date: form.end_date,
      car_id: form.car_id === "__all" ? null : form.car_id,
      description: form.description || null,
      price_per_day: form.use_tiers
        ? null
        : form.price_per_day
        ? parseFloat(form.price_per_day)
        : null,
      pricing_tiers: form.use_tiers
        ? Object.fromEntries(
            Object.entries(form.pricing_tiers).map(([k, v]) => [
              k,
              v === "" || v == null ? null : parseFloat(v),
            ])
          )
        : null,
    };

    setSaving(true);
    try {
      if (editing) {
        await api.put(`/dashboard/holiday-pricing/${editing.id}`, payload);
        toast.success("Regulă actualizată");
      } else {
        await api.post("/dashboard/holiday-pricing", payload);
        toast.success("Regulă creată");
      }
      setDialogOpen(false);
      await refresh();
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Ștergi această regulă de preț?")) return;
    try {
      await api.delete(`/dashboard/holiday-pricing/${id}`);
      setRules((rs) => rs.filter((r) => r.id !== id));
      toast.success("Regulă ștearsă");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail));
    }
  };

  if (loading) return <p className="text-zinc-500">Se încarcă...</p>;

  if (company && company.plan !== "business") {
    return (
      <div className="mx-auto max-w-2xl text-center py-16" data-testid="holiday-locked">
        <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-[10px] bg-zinc-100">
          <Lock className="h-6 w-6 text-zinc-400" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-black">
          Plan Business necesar
        </h1>
        <p className="mt-2 text-zinc-600">
          Setarea prețurilor de sărbători este disponibilă exclusiv pentru
          companiile cu plan Business.
        </p>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <div data-testid="dashboard-holiday">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-lime-400">
            <CalendarRange className="h-6 w-6 text-black" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-black">Prețuri sărbători</h1>
            <p className="text-zinc-600 text-sm pt-1">
              Setează tarife speciale pentru perioade din viitor (sărbători,
              sezon, evenimente). <br></br>Se aplică automat la rezervările care intră
              integral în interval.
            </p>
          </div>
        </div>

        <Button
          type="button"
          onClick={openCreate}
          className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold px-5 py-5"
          data-testid="holiday-create-btn"
        >
          <Plus className="h-4 w-4 mr-2" /> Adaugă perioadă
        </Button>
      </div>

      {/* List */}
      <div className="mt-6 grid gap-3">
        {rules.length === 0 ? (
          <div className="rounded-[12px] border-2 border-dashed border-zinc-200 bg-white p-12 text-center">
            <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-[10px] bg-lime-100">
              <CalendarRange className="h-6 w-6 text-lime-700" />
            </div>
            <p className="mt-3 font-bold">Nicio regulă încă</p>
            <p className="text-sm text-zinc-500 max-w-md mx-auto">
              Adaugă perioade speciale (ex: 20 iulie – 30 august) cu prețuri
              modificate. Clienții vor vedea aceste prețuri când datele rezervării
              se încadrează în interval.
            </p>
          </div>
        ) : (
          rules.map((r) => {
            const car = r.car_id ? carById[r.car_id] : null;
            const isUpcoming = r.end_date >= today;
            const isActive = r.start_date <= today && r.end_date >= today;
            const hasTiers =
              r.pricing_tiers && Object.values(r.pricing_tiers).some((v) => v != null);
            return (
              <div
                key={r.id}
                className="rounded-[12px] border border-black/5 bg-white p-5"
                data-testid={`holiday-rule-${r.id}`}
              >
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h3 className="font-display text-xl font-black truncate">
                        {r.name}
                      </h3>
                      {isActive ? (
                        <span className="rounded-[6px] bg-lime-400 px-2 py-0.5 text-[10px] font-black tracking-widest text-black">
                          ACTIV
                        </span>
                      ) : isUpcoming ? (
                        <span className="rounded-[6px] bg-blue-100 text-blue-700 px-2 py-0.5 text-[10px] font-black tracking-widest">
                          ÎN VIITOR
                        </span>
                      ) : (
                        <span className="rounded-[6px] bg-zinc-200 text-zinc-600 px-2 py-0.5 text-[10px] font-black tracking-widest">
                          EXPIRAT
                        </span>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-zinc-600 mb-2">
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5 text-lime-500" />
                        {formatDate(r.start_date)} → {formatDate(r.end_date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CarIcon className="h-3.5 w-3.5 text-lime-500" />
                        {car
                          ? `${car.brand} ${car.model} (${car.year})`
                          : "Toate mașinile"}
                      </span>
                    </div>

                    {r.description && (
                      <p className="text-xs text-zinc-500 mt-1">{r.description}</p>
                    )}

                    {hasTiers ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {Object.entries(r.pricing_tiers || {})
                          .filter(([, v]) => v != null)
                          .map(([k, v]) => (
                            <span
                              key={k}
                              className="rounded-[8px] bg-lime-50 text-lime-700 border border-lime-200 px-2.5 py-1 text-[11px] font-bold"
                            >
                              {TIER_LABEL[k] || k}: {v}€/zi
                            </span>
                          ))}
                      </div>
                    ) : (
                      <p className="mt-3 inline-flex items-center gap-1.5 rounded-[8px] bg-lime-50 text-lime-700 border border-lime-200 px-2.5 py-1 text-sm font-bold">
                        <Euro className="h-3.5 w-3.5" /> {r.price_per_day}/zi
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0">
                    <Button
                      type="button"
                      onClick={() => openEdit(r)}
                      variant="outline"
                      size="sm"
                      className="rounded-[10px]"
                      data-testid={`holiday-edit-${r.id}`}
                    >
                      <Pencil className="h-3.5 w-3.5 mr-1.5" /> Editează
                    </Button>
                    <Button
                      type="button"
                      onClick={() => remove(r.id)}
                      variant="ghost"
                      size="sm"
                      className="rounded-[10px] text-red-500 hover:text-red-600 hover:bg-red-50"
                      data-testid={`holiday-delete-${r.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Create/Edit dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl rounded-[14px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl font-black">
              {editing ? "Editează perioada" : "Adaugă perioadă"}
            </DialogTitle>
          </DialogHeader>

          <form onSubmit={save} className="space-y-4">
            <div>
              <Label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Nume perioadă
              </Label>
              <Input
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="ex: Sezon estival 2026"
                className="mt-1 rounded-[10px]"
                data-testid="holiday-name-input"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Data început
                </Label>
                <Input
                  type="date"
                  value={form.start_date}
                  onChange={(e) =>
                    setForm({ ...form, start_date: e.target.value })
                  }
                  className="mt-1 rounded-[10px]"
                  data-testid="holiday-start-input"
                />
              </div>
              <div>
                <Label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Data sfârșit
                </Label>
                <Input
                  type="date"
                  value={form.end_date}
                  onChange={(e) =>
                    setForm({ ...form, end_date: e.target.value })
                  }
                  className="mt-1 rounded-[10px]"
                  data-testid="holiday-end-input"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Aplicabil pentru
              </Label>
              <Select
                value={form.car_id}
                onValueChange={(v) => setForm({ ...form, car_id: v })}
              >
                <SelectTrigger className="mt-1 rounded-[10px]" data-testid="holiday-car-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="__all">Toate mașinile</SelectItem>
                  {cars.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      {c.brand} {c.model} ({c.year})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-[10px] border border-zinc-200 bg-zinc-50/60 p-4">
              <div className="flex items-center justify-between mb-3">
                <Label className="text-sm font-black">Tip preț</Label>
                <div className="flex items-center gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, use_tiers: false })}
                    className={`rounded-[8px] px-3 py-1.5 font-bold transition ${
                      !form.use_tiers
                        ? "bg-black text-white"
                        : "bg-white text-zinc-600 border border-zinc-200"
                    }`}
                  >
                    Preț unic
                  </button>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, use_tiers: true })}
                    className={`rounded-[8px] px-3 py-1.5 font-bold transition ${
                      form.use_tiers
                        ? "bg-black text-white"
                        : "bg-white text-zinc-600 border border-zinc-200"
                    }`}
                  >
                    Tarife pe trepte
                  </button>
                </div>
              </div>

              {form.use_tiers ? (
                <div className="grid sm:grid-cols-2 gap-3">
                  {Object.keys(TIER_LABEL).map((k) => (
                    <div key={k}>
                      <Label className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                        {TIER_LABEL[k]} (€/zi)
                      </Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={form.pricing_tiers[k]}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            pricing_tiers: {
                              ...form.pricing_tiers,
                              [k]: e.target.value,
                            },
                          })
                        }
                        placeholder="—"
                        className="mt-1 rounded-[10px] font-mono"
                        data-testid={`holiday-tier-${k}`}
                      />
                    </div>
                  ))}
                  <p className="sm:col-span-2 text-[11px] text-zinc-500">
                    Lasă gol pentru a păstra prețul standard pentru acea treaptă.
                  </p>
                </div>
              ) : (
                <div>
                  <Label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Preț per zi (€)
                  </Label>
                  <Input
                    type="number"
                    step="0.01"
                    value={form.price_per_day}
                    onChange={(e) =>
                      setForm({ ...form, price_per_day: e.target.value })
                    }
                    placeholder="ex: 75"
                    className="mt-1 rounded-[10px] font-mono"
                    data-testid="holiday-price-input"
                  />
                </div>
              )}
            </div>

            <div>
              <Label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                Descriere (opțional)
              </Label>
              <Textarea
                rows={2}
                value={form.description}
                onChange={(e) =>
                  setForm({ ...form, description: e.target.value })
                }
                placeholder="ex: Reduceri de sezon, ofertă specială..."
                className="mt-1 rounded-[10px]"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setDialogOpen(false)}
                className="rounded-[10px]"
              >
                Anulează
              </Button>
              <Button
                type="submit"
                disabled={saving}
                className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold"
                data-testid="holiday-save-btn"
              >
                {saving ? "Se salvează..." : editing ? "Salvează modificările" : "Creează regulă"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function formatDate(s) {
  if (!s) return "";
  try {
    const d = new Date(s);
    return d.toLocaleDateString("ro-RO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  } catch {
    return s;
  }
}
