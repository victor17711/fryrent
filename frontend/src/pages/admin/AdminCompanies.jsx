import { useEffect, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { Check, X, Star, ExternalLink, Wallet, Plus, Crown, Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "../../components/ui/dialog";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const TABS = [
  { key: "approved", label: "Aprobate" },
  { key: "pending", label: "În așteptare" },
  { key: "rejected", label: "Respinse" },
];

const PLANS = [
  { key: "basic", label: "Basic", color: "bg-zinc-700 text-white" },
  { key: "pro", label: "Pro", color: "bg-lime-400 text-black" },
  { key: "business", label: "Business", color: "bg-amber-400 text-black" },
];

export default function AdminCompanies() {
  const [tab, setTab] = useState("approved");
  const [companies, setCompanies] = useState([]);
  const [walletCo, setWalletCo] = useState(null);
  const [walletAmount, setWalletAmount] = useState("100");
  const [planCo, setPlanCo] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState("basic");
  const [deleteCo, setDeleteCo] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState("");

  const load = (status) =>
    api.get("/admin/companies", { params: { status } }).then((r) => setCompanies(r.data));

  useEffect(() => {
    load(tab);
  }, [tab]);

  const setStatus = async (id, status) => {
    try {
      await api.put(`/admin/companies/${id}/status`, null, { params: { status } });
      toast.success(status === "approved" ? "Companie aprobată" : "Companie actualizată");
      load(tab);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const toggleFeatured = async (id, featured) => {
    try {
      await api.put(`/admin/companies/${id}/featured`, null, { params: { featured } });
      toast.success(featured ? "Boost activat" : "Boost dezactivat");
      load(tab);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const creditWallet = async () => {
    if (!walletCo) return;
    const amt = parseFloat(walletAmount);
    if (!amt || amt <= 0) {
      toast.error("Suma invalidă");
      return;
    }
    try {
      await api.post(`/admin/companies/${walletCo.id}/wallet`, null, { params: { amount: amt } });
      toast.success(`+${amt} pts adăugate către ${walletCo.name}`);
      setWalletCo(null);
      setWalletAmount("100");
      load(tab);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const openPlanDialog = (c) => {
    setPlanCo(c);
    setSelectedPlan(c.plan || "basic");
  };

  const savePlan = async () => {
    if (!planCo) return;
    try {
      await api.put(`/admin/companies/${planCo.id}/plan`, null, { params: { plan: selectedPlan } });
      toast.success(`Plan ${selectedPlan.toUpperCase()} atribuit către ${planCo.name}`);
      setPlanCo(null);
      load(tab);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const confirmDelete = async () => {
    if (!deleteCo) return;
    if (deleteConfirm !== deleteCo.name) {
      toast.error("Numele companiei nu se potrivește");
      return;
    }
    try {
      await api.delete(`/admin/companies/${deleteCo.id}`);
      toast.success(`Compania ${deleteCo.name} a fost ștearsă permanent`);
      setDeleteCo(null);
      setDeleteConfirm("");
      load(tab);
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const planBadge = (plan) => {
    const p = PLANS.find((x) => x.key === (plan || "basic")) || PLANS[0];
    return <span className={`rounded-[10px] px-2 py-0.5 text-[10px] font-bold uppercase ${p.color}`}>{p.label}</span>;
  };

  return (
    <div data-testid="admin-companies">
      <h1 className="font-display text-3xl font-black">Companii</h1>
      <p className="mt-1 text-zinc-400">Gestionează cererile și statusul companiilor</p>

      <div className="mt-6 inline-flex gap-1 rounded-[10px] bg-zinc-900 p-1">
        {TABS.map((tb) => (
          <button
            key={tb.key}
            onClick={() => setTab(tb.key)}
            className={`rounded-[8px] px-4 py-2 text-sm font-bold transition ${tab === tb.key ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
            data-testid={`tab-${tb.key}`}
          >
            {tb.label}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {companies.length === 0 ? (
          <div className="rounded-[10px] border border-dashed border-white/10 bg-zinc-900 p-12 text-center text-zinc-500">
            Nicio companie în această categorie.
          </div>
        ) : (
          companies.map((c) => (
            <div key={c.id} className="rounded-[10px] bg-zinc-900 border border-white/5 p-5" data-testid={`admin-company-${c.id}`}>
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="h-14 w-14 flex-shrink-0 overflow-hidden rounded-[10px] bg-zinc-800">
                  {c.logo_url ? (
                    <img src={c.logo_url} alt="" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-xl font-black text-zinc-500">{c.name.charAt(0)}</div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-bold text-lg">{c.name}</h3>
                    {c.featured && <span className="rounded-[10px] bg-lime-400 px-2 py-0.5 text-[10px] font-bold text-black">BOOST</span>}
                    {planBadge(c.plan)}
                  </div>
                  <p className="text-xs text-zinc-400">{c.email} · {c.phone || "—"} · {c.city || "—"}</p>
                  <p className="mt-1 text-xs text-zinc-500 line-clamp-2">{c.description || "(fără descriere)"}</p>
                  {c.status === "approved" && (
                    <p className="mt-1 text-xs flex items-center gap-1 text-lime-400 font-bold">
                      <Wallet className="h-3 w-3" /> {Number(c.wallet_balance || 0).toFixed(0)} pts
                    </p>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {c.status === "approved" && (
                    <>
                      <Button size="sm" onClick={() => openPlanDialog(c)} className="rounded-[10px] bg-zinc-800 text-amber-300 hover:bg-zinc-700" data-testid={`plan-${c.id}`}>
                        <Crown className="mr-1 h-3 w-3" /> Plan
                      </Button>
                      <Button size="sm" onClick={() => setWalletCo(c)} className="rounded-[10px] bg-zinc-800 text-lime-400 hover:bg-zinc-700" data-testid={`credit-${c.id}`}>
                        <Plus className="mr-1 h-3 w-3" /> Adaugă pts
                      </Button>
                      <Link to={`/companies/${c.slug || c.id}`} target="_blank" className="inline-flex items-center gap-1 rounded-[10px] bg-zinc-800 px-3 py-2 text-xs font-bold hover:bg-zinc-700">
                        <ExternalLink className="h-3 w-3" /> View
                      </Link>
                    </>
                  )}
                  {tab === "approved" && (
                    <>
                      <Button size="sm" onClick={() => toggleFeatured(c.id, !c.featured)} className={`rounded-[10px] ${c.featured ? "bg-lime-400 text-black hover:bg-lime-500" : "bg-zinc-800 text-white hover:bg-zinc-700"}`} data-testid={`feature-${c.id}`}>
                        <Star className="mr-1 h-3 w-3" /> {c.featured ? "Boost ON" : "Activează Boost"}
                      </Button>
                      <Button size="sm" onClick={() => setStatus(c.id, "rejected")} className="rounded-[10px] bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white">
                        <X className="mr-1 h-3 w-3" /> Suspendă
                      </Button>
                    </>
                  )}
                  {tab === "pending" && (
                    <>
                      <Button size="sm" onClick={() => setStatus(c.id, "approved")} className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500" data-testid={`approve-${c.id}`}>
                        <Check className="mr-1 h-3 w-3" /> Aprobă
                      </Button>
                      <Button size="sm" onClick={() => setStatus(c.id, "rejected")} className="rounded-[10px] bg-red-500 text-white hover:bg-red-600" data-testid={`reject-${c.id}`}>
                        <X className="mr-1 h-3 w-3" /> Respinge
                      </Button>
                    </>
                  )}
                  {tab === "rejected" && (
                    <Button size="sm" onClick={() => setStatus(c.id, "approved")} className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500">
                      <Check className="mr-1 h-3 w-3" /> Re-aprobă
                    </Button>
                  )}
                  <Button size="sm" onClick={() => { setDeleteCo(c); setDeleteConfirm(""); }} className="rounded-[10px] bg-red-500/10 text-red-400 hover:bg-red-500 hover:text-white" data-testid={`delete-${c.id}`}>
                    <Trash2 className="mr-1 h-3 w-3" /> Șterge
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Wallet dialog */}
      <Dialog open={!!walletCo} onOpenChange={(o) => !o && setWalletCo(null)}>
        <DialogContent className="max-w-md rounded-[10px]">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl flex items-center gap-2">
              <Wallet className="h-5 w-5 text-lime-500" /> Adaugă puncte
            </DialogTitle>
          </DialogHeader>
          {walletCo && (
            <div className="space-y-4">
              <div className="rounded-[10px] bg-zinc-100 p-3 text-zinc-900">
                <p className="text-sm font-bold">{walletCo.name}</p>
                <p className="text-xs text-zinc-500">
                  Sold actual: <strong className="font-mono-custom text-lime-600">{Number(walletCo.wallet_balance || 0).toFixed(0)} pts</strong>
                </p>
              </div>
              <div>
                <Label className="text-xs font-bold text-zinc-900">Sumă (puncte)</Label>
                <Input type="number" min="1" value={walletAmount} onChange={(e) => setWalletAmount(e.target.value)} className="rounded-[10px] text-zinc-900" data-testid="wallet-amount-input" />
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[50, 100, 250, 500].map((v) => (
                  <button key={v} type="button" onClick={() => setWalletAmount(String(v))} className="rounded-[10px] bg-zinc-100 hover:bg-zinc-200 py-2 text-sm font-bold text-zinc-900">
                    +{v}
                  </button>
                ))}
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setWalletCo(null)} className="rounded-[10px]">Anulează</Button>
                <Button onClick={creditWallet} className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold" data-testid="credit-confirm-btn">Confirmă</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Plan dialog */}
      <Dialog open={!!planCo} onOpenChange={(o) => !o && setPlanCo(null)}>
        <DialogContent className="max-w-md rounded-[10px]" data-testid="plan-dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl flex items-center gap-2">
              <Crown className="h-5 w-5 text-amber-500" /> Atribuie plan
            </DialogTitle>
            <DialogDescription className="text-zinc-500">
              {planCo?.name}
            </DialogDescription>
          </DialogHeader>
          {planCo && (
            <div className="space-y-3">
              {PLANS.map((p) => {
                const isActive = selectedPlan === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setSelectedPlan(p.key)}
                    className={`w-full rounded-[10px] border-2 p-4 text-left transition ${isActive ? "border-lime-400 bg-lime-400/10" : "border-zinc-200 bg-white hover:border-zinc-300"}`}
                    data-testid={`plan-option-${p.key}`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-display font-black text-lg text-zinc-900">{p.label}</p>
                        <p className="text-xs text-zinc-500">
                          {p.key === "basic" && "Listare standard mașini"}
                          {p.key === "pro" && "+ Analytics + Offer Popups"}
                          {p.key === "business" && "+ Contract Generator (în curând)"}
                        </p>
                      </div>
                      {isActive && <Check className="h-5 w-5 text-lime-600" />}
                    </div>
                  </button>
                );
              })}
              <div className="flex justify-end gap-2 pt-2">
                <Button variant="outline" onClick={() => setPlanCo(null)} className="rounded-[10px]">Anulează</Button>
                <Button onClick={savePlan} className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold" data-testid="plan-save-btn">Salvează plan</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete dialog */}
      <Dialog open={!!deleteCo} onOpenChange={(o) => !o && setDeleteCo(null)}>
        <DialogContent className="max-w-md rounded-[10px]" data-testid="delete-dialog">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl flex items-center gap-2 text-red-600">
              <Trash2 className="h-5 w-5" /> Șterge permanent
            </DialogTitle>
            <DialogDescription className="text-zinc-500">
              Această acțiune nu poate fi anulată. Vor fi șterse toate mașinile, rezervările, recenziile și contul de companie.
            </DialogDescription>
          </DialogHeader>
          {deleteCo && (
            <div className="space-y-3">
              <div className="rounded-[10px] bg-red-50 border border-red-200 p-3">
                <p className="text-xs text-red-700">
                  Vei șterge: <strong>{deleteCo.name}</strong>
                </p>
              </div>
              <div>
                <Label className="text-xs font-bold text-zinc-900">Tastează numele companiei pentru confirmare:</Label>
                <Input
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  placeholder={deleteCo.name}
                  className="rounded-[10px] text-zinc-900"
                  data-testid="delete-confirm-input"
                />
              </div>
              <DialogFooter className="gap-2">
                <Button variant="outline" onClick={() => setDeleteCo(null)} className="rounded-[10px]">Anulează</Button>
                <Button
                  onClick={confirmDelete}
                  disabled={deleteConfirm !== deleteCo.name}
                  className="rounded-[10px] bg-red-500 text-white hover:bg-red-600 font-bold disabled:opacity-50"
                  data-testid="delete-confirm-btn"
                >
                  Șterge permanent
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
