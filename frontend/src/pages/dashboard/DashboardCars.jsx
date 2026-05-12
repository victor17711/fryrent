import { useEffect, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { Plus, Pencil, Trash2, X, Upload, Rocket, Zap } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/dialog";
import { toast } from "sonner";

const EMPTY = {
  brand: "", model: "", year: 2024, price_per_day: 50,
  transmission: "automatic", fuel: "petrol", seats: 5, body_type: "sedan",
  images: [], description: "", license_plate: "", available: true,
  pricing_tiers: { tier_1_2: "", tier_3_5: "", tier_6_20: "", tier_21_45: "", tier_46_plus: "" },
};

const TIER_LABELS = [
  { key: "tier_1_2", label: "1-2 zile" },
  { key: "tier_3_5", label: "3-5 zile" },
  { key: "tier_6_20", label: "6-20 zile" },
  { key: "tier_21_45", label: "21-45 zile" },
  { key: "tier_46_plus", label: "46+ zile" },
];

export default function DashboardCars() {
  const [cars, setCars] = useState([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [boostOpen, setBoostOpen] = useState(null);
  const [wallet, setWallet] = useState({ balance: 0, packages: {} });

  const load = () => api.get("/dashboard/cars").then((r) => setCars(r.data));
  const loadWallet = () => api.get("/dashboard/wallet").then((r) => setWallet({ balance: r.data.balance, packages: r.data.packages }));

  useEffect(() => { load(); loadWallet(); }, []);

  const openNew = () => { setEditing(null); setForm(EMPTY); setOpen(true); };
  const openEdit = (car) => {
    setEditing(car);
    setForm({
      ...EMPTY,
      ...car,
      pricing_tiers: { ...EMPTY.pricing_tiers, ...(car.pricing_tiers || {}) },
    });
    setOpen(true);
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const tiers = {};
      Object.entries(form.pricing_tiers || {}).forEach(([k, v]) => {
        if (v !== "" && v != null) tiers[k] = Number(v);
      });
      const payload = {
        ...form,
        year: Number(form.year),
        seats: Number(form.seats),
        price_per_day: Number(form.price_per_day),
        pricing_tiers: Object.keys(tiers).length ? tiers : null,
      };
      if (editing) {
        await api.put(`/dashboard/cars/${editing.id}`, payload);
        toast.success("Mașină actualizată");
      } else {
        await api.post("/dashboard/cars", payload);
        toast.success("Mașină adăugată");
      }
      setOpen(false);
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const applyBoost = async (carId, pkg) => {
    try {
      await api.post(`/dashboard/cars/${carId}/boost`, null, { params: { package: pkg } });
      toast.success(`Boost aplicat (${pkg})`);
      setBoostOpen(null);
      load();
      loadWallet();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const remove = async (id) => {
    if (!confirm("Ștergi această mașină?")) return;
    await api.delete(`/dashboard/cars/${id}`);
    toast.success("Mașină ștearsă");
    load();
  };

  const handleUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      const url = `${process.env.REACT_APP_BACKEND_URL}${data.url}`;
      setForm((f) => ({ ...f, images: [...f.images, url] }));
      toast.success("Imagine încărcată");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || "Eroare upload");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div data-testid="dashboard-cars">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-black">Flota mea</h1>
          <p className="mt-1 text-zinc-600">{cars.length} mașini listate</p>
        </div>
        <div className="flex items-center gap-3">
<div
  className="flex items-center gap-3 rounded-[10px] bg-black px-4 py-1 text-white"
  data-testid="wallet-summary"
>
  <p className="text-[10px] uppercase tracking-wider text-zinc-400">
    Portofel
  </p>

  <p className="font-display text-lg font-black text-lime-400">
    {wallet.balance.toFixed(0)} pts
  </p>
</div>
          <Button onClick={openNew} className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold" data-testid="add-car-btn">
            <Plus className="mr-2 h-4 w-4" /> Adaugă mașină
          </Button>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-[10px] border border-black/5 bg-white">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 text-left">
            <tr>
              <th className="p-4 font-bold">Mașină</th>
              <th className="p-4 font-bold hidden md:table-cell">An</th>
              <th className="p-4 font-bold hidden md:table-cell">Plăcuță</th>
              <th className="p-4 font-bold">Preț/zi</th>
              <th className="p-4 font-bold">Stare</th>
              <th className="p-4 font-bold text-right">Acțiuni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5">
            {cars.length === 0 ? (
              <tr><td colSpan={6} className="p-12 text-center text-zinc-500">Nicio mașină încă. Adaugă prima!</td></tr>
            ) : cars.map((c) => (
              <tr key={c.id} className="hover:bg-zinc-50" data-testid={`car-row-${c.id}`}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-16 overflow-hidden rounded-[10px] bg-zinc-100 flex-shrink-0">
                      {c.images?.[0] && <img src={c.images[0]} alt="" className="h-full w-full object-cover" />}
                    </div>
                    <div>
                      <p className="font-bold">{c.brand} {c.model}</p>
                      <p className="text-xs text-zinc-500">{c.body_type} · {c.seats} locuri</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 hidden md:table-cell">{c.year}</td>
                <td className="p-4 hidden md:table-cell font-mono-custom text-xs">{c.license_plate}</td>
                <td className="p-4 font-mono-custom font-bold">€{c.price_per_day}</td>
                <td className="p-4">
                  <span className={`rounded-[10px] px-2 py-0.5 text-xs font-bold ${c.available ? "bg-lime-400 text-black" : "bg-zinc-200 text-zinc-600"}`}>
                    {c.available ? "Disponibilă" : "Indisponibilă"}
                  </span>
                  {c.boost_until && new Date(c.boost_until) > new Date() && (
                    <span className="ml-2 inline-flex items-center gap-1 rounded-[10px] bg-gradient-to-r from-orange-400 to-pink-500 px-2 py-0.5 text-xs font-bold text-white" data-testid={`boost-badge-${c.id}`}>
                      <Zap className="h-3 w-3" /> BOOST
                    </span>
                  )}
                </td>
                <td className="p-4 text-right">
                  <Button onClick={() => setBoostOpen(c)} variant="ghost" size="sm" className="rounded-[10px] text-orange-600 hover:text-orange-700" data-testid={`boost-car-${c.id}`} title="Boost">
                    <Rocket className="h-4 w-4" />
                  </Button>
                  <Button onClick={() => openEdit(c)} variant="ghost" size="sm" className="rounded-[10px]" data-testid={`edit-car-${c.id}`}>
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button onClick={() => remove(c.id)} variant="ghost" size="sm" className="rounded-[10px] text-red-600 hover:text-red-700" data-testid={`delete-car-${c.id}`}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl rounded-[10px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl">{editing ? "Editează mașina" : "Adaugă mașină"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div><Label className="text-xs font-bold">Marcă</Label><Input value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} required className="rounded-[10px]" data-testid="form-brand" /></div>
              <div><Label className="text-xs font-bold">Model</Label><Input value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} required className="rounded-[10px]" data-testid="form-model" /></div>
              <div><Label className="text-xs font-bold">An</Label><Input type="number" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} required className="rounded-[10px]" /></div>
              <div><Label className="text-xs font-bold">Preț/zi (€)</Label><Input type="number" step="0.01" value={form.price_per_day} onChange={(e) => setForm({ ...form, price_per_day: e.target.value })} required className="rounded-[10px]" data-testid="form-price" /></div>
              <div>
                <Label className="text-xs font-bold">Transmisie</Label>
                <Select value={form.transmission} onValueChange={(v) => setForm({ ...form, transmission: v })}>
                  <SelectTrigger className="rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manual">Manual</SelectItem>
                    <SelectItem value="automatic">Automat</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-xs font-bold">Combustibil</Label>
                <Select value={form.fuel} onValueChange={(v) => setForm({ ...form, fuel: v })}>
                  <SelectTrigger className="rounded-[10px]"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="petrol">Benzină</SelectItem>
                    <SelectItem value="diesel">Diesel</SelectItem>
                    <SelectItem value="hybrid">Hibrid</SelectItem>
                    <SelectItem value="electric">Electric</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div><Label className="text-xs font-bold">Locuri</Label><Input type="number" value={form.seats} onChange={(e) => setForm({ ...form, seats: e.target.value })} className="rounded-[10px]" /></div>
              <div><Label className="text-xs font-bold">Caroserie</Label><Input value={form.body_type} onChange={(e) => setForm({ ...form, body_type: e.target.value })} className="rounded-[10px]" placeholder="sedan, suv, etc." /></div>
              <div className="col-span-2"><Label className="text-xs font-bold">Plăcuță</Label><Input value={form.license_plate} onChange={(e) => setForm({ ...form, license_plate: e.target.value })} className="rounded-[10px] font-mono-custom" /></div>
            </div>

            {/* Pricing tiers */}
            <div className="rounded-[10px] border-2 border-lime-400 bg-lime-50 p-4">
              <p className="text-sm font-bold mb-1">Prețuri pe perioadă (€/zi)</p>
              <p className="text-xs text-zinc-600 mb-3">Setează prețuri diferite în funcție de durata închirierii. Lasă gol pentru a folosi prețul standard.</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {TIER_LABELS.map((t) => (
                  <div key={t.key}>
                    <Label className="text-[10px] font-bold uppercase tracking-wider">{t.label}</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={form.pricing_tiers?.[t.key] ?? ""}
                      onChange={(e) => setForm({
                        ...form,
                        pricing_tiers: { ...form.pricing_tiers, [t.key]: e.target.value },
                      })}
                      placeholder={String(form.price_per_day || "—")}
                      className="rounded-[10px] font-mono-custom text-sm"
                      data-testid={`tier-${t.key}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-xs font-bold">Descriere</Label>
              <Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="rounded-[10px]" data-testid="form-description" />
            </div>

            <div>
              <Label className="text-xs font-bold mb-2 block">Imagini</Label>
              <div className="flex flex-wrap gap-2 mb-3">
                {form.images.map((url, i) => (
                  <div key={i} className="relative h-20 w-28 overflow-hidden rounded-[10px] bg-zinc-100">
                    <img src={url} alt="" className="h-full w-full object-cover" />
                    <button type="button" onClick={() => setForm({ ...form, images: form.images.filter((_, j) => j !== i) })} className="absolute right-1 top-1 rounded-full bg-black/70 p-1 text-white hover:bg-red-500"><X className="h-3 w-3" /></button>
                  </div>
                ))}
                <label className="flex h-20 w-28 cursor-pointer flex-col items-center justify-center rounded-[10px] border-2 border-dashed border-zinc-300 text-xs text-zinc-500 hover:border-lime-400 hover:text-lime-600">
                  <Upload className="h-5 w-5" />
                  <span className="mt-1">{uploading ? "Se încarcă..." : "Upload"}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
                </label>
              </div>
              <Input value={form.images.join(", ")} onChange={(e) => setForm({ ...form, images: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} placeholder="Sau lipește URL-uri separate prin virgulă" className="rounded-[10px] text-xs" />
            </div>

            <div className="flex items-center gap-2">
              <input type="checkbox" id="avail" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="h-4 w-4 rounded border-zinc-300" />
              <Label htmlFor="avail" className="text-sm">Disponibilă pentru rezervare</Label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-[10px]">Anulează</Button>
              <Button type="submit" className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold" data-testid="form-submit-btn">{editing ? "Salvează" : "Adaugă"}</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Boost Dialog */}
      <Dialog open={!!boostOpen} onOpenChange={(o) => !o && setBoostOpen(null)}>
        <DialogContent className="max-w-lg rounded-[10px]">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl flex items-center gap-2"><Rocket className="h-6 w-6 text-orange-500" /> Boost mașină</DialogTitle>
          </DialogHeader>
          {boostOpen && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-[10px] bg-zinc-100 p-3">
                <div className="h-12 w-16 overflow-hidden rounded-[10px] bg-white">
                  {boostOpen.images?.[0] && <img src={boostOpen.images[0]} alt="" className="h-full w-full object-cover" />}
                </div>
                <div>
                  <p className="font-bold">{boostOpen.brand} {boostOpen.model}</p>
                  <p className="text-xs text-zinc-500">{boostOpen.license_plate}</p>
                </div>
              </div>
              <p className="text-sm text-zinc-600">Mașinile cu boost activ apar primele pe homepage și în catalog. Sold disponibil: <strong className="text-lime-600 font-mono-custom">{wallet.balance.toFixed(0)} pts</strong></p>

              <div className="grid gap-3 sm:grid-cols-3">
                {Object.entries(wallet.packages || {}).map(([key, pkg]) => (
                  <button
                    key={key}
                    onClick={() => applyBoost(boostOpen.id, key)}
                    disabled={wallet.balance < pkg.cost}
                    className="rounded-[10px] border-2 border-zinc-200 p-4 text-center transition hover:border-lime-400 hover:bg-lime-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    data-testid={`boost-pkg-${key}`}
                  >
                    <p className="font-display text-2xl font-black">{pkg.days}</p>
                    <p className="text-xs text-zinc-500">zile</p>
                    <p className="mt-2 font-mono-custom text-lg font-bold text-lime-600">{pkg.cost} pts</p>
                  </button>
                ))}
              </div>

              {boostOpen.boost_until && new Date(boostOpen.boost_until) > new Date() && (
                <div className="rounded-[10px] bg-orange-50 border border-orange-300 p-3 text-sm">
                  ⚡ Boost activ până la <strong>{new Date(boostOpen.boost_until).toLocaleDateString()}</strong>. Cumpărarea unui pachet va extinde perioada.
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
