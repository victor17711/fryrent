import { useEffect, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Upload, Plus, Trash2, MapPin, ShieldCheck } from "lucide-react";

const newId = () => Math.random().toString(36).slice(2, 10);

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
      });
    });
  }, []);

  const save = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.put("/dashboard/company", form);
      setCompany(data);
      toast.success("Profilul companiei a fost actualizat");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const handleUpload = async (file, field) => {
    setUploading({ ...uploading, [field]: true });
    try {
      const fd = new FormData();
      fd.append("file", file);
      const { data } = await api.post("/upload", fd, { headers: { "Content-Type": "multipart/form-data" } });
      const url = `${process.env.REACT_APP_BACKEND_URL}${data.url}`;
      setForm((f) => ({ ...f, [field === "logo" ? "logo_url" : "cover_url"]: url }));
      toast.success("Imagine încărcată");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    } finally {
      setUploading({ ...uploading, [field]: false });
    }
  };

  // Locations CRUD (in-memory until save)
  const addLocation = () => setForm((f) => ({ ...f, pickup_locations: [...(f.pickup_locations || []), { id: newId(), name: "", address: "", price: 0 }] }));
  const updateLocation = (id, key, value) => setForm((f) => ({ ...f, pickup_locations: f.pickup_locations.map((l) => l.id === id ? { ...l, [key]: value } : l) }));
  const removeLocation = (id) => setForm((f) => ({ ...f, pickup_locations: f.pickup_locations.filter((l) => l.id !== id) }));

  // Insurance CRUD
  const addInsurance = () => setForm((f) => ({ ...f, insurance_options: [...(f.insurance_options || []), { id: newId(), name: "", description: "", price_per_day: 0 }] }));
  const updateInsurance = (id, key, value) => setForm((f) => ({ ...f, insurance_options: f.insurance_options.map((i) => i.id === id ? { ...i, [key]: value } : i) }));
  const removeInsurance = (id) => setForm((f) => ({ ...f, insurance_options: f.insurance_options.filter((i) => i.id !== id) }));

  if (!company) return <p className="text-zinc-500">Se încarcă...</p>;

  return (
    <div data-testid="dashboard-company">
      <h1 className="font-display text-3xl font-black">Profilul companiei</h1>
      <p className="mt-1 text-zinc-600">Informațiile vizibile clienților</p>

      <form onSubmit={save} className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {/* General info */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <h2 className="font-display font-bold mb-4">Informații generale</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2"><Label className="text-xs font-bold">Nume companie</Label><Input value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} className="rounded-[10px]" data-testid="company-name-input" /></div>
              <div><Label className="text-xs font-bold">Email afișat pe profil</Label><Input type="email" value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="contact@firma.md" className="rounded-[10px]" data-testid="company-email-input" /></div>
              <div><Label className="text-xs font-bold">Telefon</Label><Input value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="rounded-[10px]" /></div>
              <div><Label className="text-xs font-bold">Oraș</Label><Input value={form.city || ""} onChange={(e) => setForm({ ...form, city: e.target.value })} className="rounded-[10px]" /></div>
              <div><Label className="text-xs font-bold">Adresă</Label><Input value={form.address || ""} onChange={(e) => setForm({ ...form, address: e.target.value })} className="rounded-[10px]" /></div>
              <div className="sm:col-span-2"><Label className="text-xs font-bold">Descriere</Label><Textarea rows={4} value={form.description || ""} onChange={(e) => setForm({ ...form, description: e.target.value })} className="rounded-[10px]" data-testid="company-desc-input" /></div>
            </div>
          </div>

          {/* Messengers */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <h2 className="font-display font-bold mb-1">Mesageri</h2>
            <p className="text-xs text-zinc-500 mb-4">Numere/handler-uri pentru WhatsApp, Telegram, Viber. Lasă gol pentru a ascunde butonul.</p>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Label className="text-xs font-bold flex items-center gap-1"><span className="text-[#25D366]">●</span> WhatsApp</Label>
                <Input value={form.whatsapp || ""} onChange={(e) => setForm({ ...form, whatsapp: e.target.value })} placeholder="+37369123456" className="rounded-[10px]" data-testid="whatsapp-input" />
              </div>
              <div>
                <Label className="text-xs font-bold flex items-center gap-1"><span className="text-[#229ED9]">●</span> Telegram</Label>
                <Input value={form.telegram || ""} onChange={(e) => setForm({ ...form, telegram: e.target.value })} placeholder="@username" className="rounded-[10px]" data-testid="telegram-input" />
              </div>
              <div>
                <Label className="text-xs font-bold flex items-center gap-1"><span className="text-[#7360F2]">●</span> Viber</Label>
                <Input value={form.viber || ""} onChange={(e) => setForm({ ...form, viber: e.target.value })} placeholder="+37369123456" className="rounded-[10px]" data-testid="viber-input" />
              </div>
            </div>
          </div>

          {/* Pickup locations */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-display font-bold flex items-center gap-2"><MapPin className="h-4 w-4 text-lime-500" /> Locuri preluare/retur</h2>
                <p className="text-xs text-zinc-500 mt-0.5">Setează locațiile și prețul per locație. Clientul va alege la rezervare.</p>
              </div>
              <Button type="button" onClick={addLocation} size="sm" className="rounded-[10px] bg-black text-white" data-testid="add-location-btn">
                <Plus className="mr-1 h-3 w-3" /> Adaugă
              </Button>
            </div>
            <div className="space-y-3">
              {(form.pickup_locations || []).length === 0 && <p className="text-sm text-zinc-400 italic">Nicio locație configurată. Adaugă cel puțin una (ex: oficiu).</p>}
              {(form.pickup_locations || []).map((loc) => (
                <div key={loc.id} className="grid gap-2 sm:grid-cols-[1fr_1fr_120px_40px] items-end" data-testid={`location-${loc.id}`}>
                  <div>
                    <Label className="text-[10px] font-bold uppercase">Nume</Label>
                    <Input value={loc.name} onChange={(e) => updateLocation(loc.id, "name", e.target.value)} placeholder="ex: Aeroport KIV" className="rounded-[10px]" />
                  </div>
                  <div>
                    <Label className="text-[10px] font-bold uppercase">Adresă</Label>
                    <Input value={loc.address || ""} onChange={(e) => updateLocation(loc.id, "address", e.target.value)} placeholder="adresă" className="rounded-[10px]" />
                  </div>
                  <div>
                    <Label className="text-[10px] font-bold uppercase">Preț (€)</Label>
                    <Input type="number" step="0.01" value={loc.price} onChange={(e) => updateLocation(loc.id, "price", parseFloat(e.target.value) || 0)} className="rounded-[10px] font-mono-custom" />
                  </div>
                  <Button type="button" onClick={() => removeLocation(loc.id)} size="sm" variant="ghost" className="rounded-[10px] text-red-500 hover:text-red-600">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {/* Insurance */}
          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <div className="flex items-center justify-between mb-3">
              <div>
                <h2 className="font-display font-bold flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-lime-500" /> Tipuri de asigurare</h2>
                <p className="text-xs text-zinc-500 mt-0.5">RCA, CASCO basic/full etc. Clientul alege la rezervare.</p>
              </div>
              <Button type="button" onClick={addInsurance} size="sm" className="rounded-[10px] bg-black text-white" data-testid="add-insurance-btn">
                <Plus className="mr-1 h-3 w-3" /> Adaugă
              </Button>
            </div>
            <div className="space-y-3">
              {(form.insurance_options || []).length === 0 && <p className="text-sm text-zinc-400 italic">Nicio asigurare configurată.</p>}
              {(form.insurance_options || []).map((ins) => (
                <div key={ins.id} className="grid gap-2 sm:grid-cols-[1fr_1.3fr_120px_40px] items-end" data-testid={`insurance-${ins.id}`}>
                  <div>
                    <Label className="text-[10px] font-bold uppercase">Nume</Label>
                    <Input value={ins.name} onChange={(e) => updateInsurance(ins.id, "name", e.target.value)} placeholder="ex: CASCO Full" className="rounded-[10px]" />
                  </div>
                  <div>
                    <Label className="text-[10px] font-bold uppercase">Descriere</Label>
                    <Input value={ins.description || ""} onChange={(e) => updateInsurance(ins.id, "description", e.target.value)} placeholder="acoperire totală" className="rounded-[10px]" />
                  </div>
                  <div>
                    <Label className="text-[10px] font-bold uppercase">€/zi</Label>
                    <Input type="number" step="0.01" value={ins.price_per_day} onChange={(e) => updateInsurance(ins.id, "price_per_day", parseFloat(e.target.value) || 0)} className="rounded-[10px] font-mono-custom" />
                  </div>
                  <Button type="button" onClick={() => removeInsurance(ins.id)} size="sm" variant="ghost" className="rounded-[10px] text-red-500 hover:text-red-600">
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
            <h2 className="font-display font-bold mb-4">Logo</h2>
            <div className="flex flex-col items-center gap-3">
              <div className="h-32 w-32 overflow-hidden rounded-[10px] bg-zinc-100">
                {form.logo_url && <img src={form.logo_url} alt="" className="h-full w-full object-cover" />}
              </div>
              <label className="cursor-pointer rounded-[10px] bg-black px-4 py-2 text-sm font-bold text-white hover:bg-zinc-800">
                <Upload className="inline mr-2 h-4 w-4" /> {uploading.logo ? "Upload..." : "Încarcă logo"}
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0], "logo")} />
              </label>
            </div>
          </div>

          <div className="rounded-[10px] border border-black/5 bg-white p-6">
            <h2 className="font-display font-bold mb-4">Cover</h2>
            <div className="aspect-[16/9] overflow-hidden rounded-[10px] bg-zinc-100 mb-3">
              {form.cover_url && <img src={form.cover_url} alt="" className="h-full w-full object-cover" />}
            </div>
            <label className="block w-full cursor-pointer rounded-[10px] bg-black px-4 py-2 text-center text-sm font-bold text-white hover:bg-zinc-800">
              <Upload className="inline mr-2 h-4 w-4" /> {uploading.cover ? "Upload..." : "Încarcă cover"}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && handleUpload(e.target.files[0], "cover")} />
            </label>
          </div>
        </div>

        <div className="lg:col-span-3 flex justify-end sticky bottom-4">
          <Button type="submit" className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold px-8 py-6" data-testid="company-save-btn">Salvează modificările</Button>
        </div>
      </form>
    </div>
  );
}
