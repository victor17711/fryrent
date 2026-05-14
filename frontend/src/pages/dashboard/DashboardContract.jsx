import { useEffect, useMemo, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { toast } from "sonner";
import {
  FileText,
  Plus,
  Wand2,
  Lock,
  Printer,
  ArrowLeft,
  Trash2,
  Calendar,
  User,
  Car as CarIcon,
  Tag,
  Sparkles,
  X,
  Search,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

// View modes: "list" | "generate" | "preview"
export default function DashboardContract() {
  const [company, setCompany] = useState(null);
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(true);

  const [contracts, setContracts] = useState([]);
  const [view, setView] = useState("list");

  const [formData, setFormData] = useState({});
  const [generating, setGenerating] = useState(false);

  const [activeContract, setActiveContract] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [c, t, list] = await Promise.allSettled([
          api.get("/dashboard/company"),
          api.get("/dashboard/contract-template"),
          api.get("/dashboard/contracts"),
        ]);
        if (c.status === "fulfilled") setCompany(c.value.data);
        if (t.status === "fulfilled") setTemplate(t.value.data);
        if (list.status === "fulfilled") setContracts(list.value.data || []);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const refreshContracts = async () => {
    try {
      const { data } = await api.get("/dashboard/contracts");
      setContracts(data || []);
    } catch {}
  };

  const variables = template?.variables || [];

  // Reserved-vars filled automatically by backend; hide them from form
  const AUTO_VARS = new Set([
    "contract_number",
    "today",
    "today_iso",
    "company_name",
    "company_phone",
    "company_address",
    "company_email",
    "company_city",
  ]);
  const formVars = useMemo(
    () => variables.filter((v) => !AUTO_VARS.has(v)),
    [variables]
  );

  const startGenerate = () => {
    const init = {};
    formVars.forEach((v) => {
      init[v] = "";
    });
    setFormData(init);
    setView("generate");
  };

  const submit = async (e) => {
    e?.preventDefault?.();
    setGenerating(true);
    try {
      const { data } = await api.post("/dashboard/contracts", {
        data: formData,
      });
      toast.success("Contract generat");
      setActiveContract(data);
      await refreshContracts();
      setView("preview");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail));
    } finally {
      setGenerating(false);
    }
  };

  const openContract = async (id) => {
    try {
      const { data } = await api.get(`/dashboard/contracts/${id}`);
      setActiveContract(data);
      setView("preview");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail));
    }
  };

  const deleteContract = async (id) => {
    if (!window.confirm("Ștergi acest contract definitiv?")) return;
    try {
      await api.delete(`/dashboard/contracts/${id}`);
      setContracts((cs) => cs.filter((c) => c.id !== id));
      toast.success("Contract șters");
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail));
    }
  };

  const printContract = () => {
    const node = document.getElementById("contract-print-area");
    if (!node) return;
    const html = node.innerHTML;
    const w = window.open("", "_blank", "width=900,height=1100");
    if (!w) return;
    const number = activeContract?.contract_number || "contract";
    w.document.write(`<!doctype html><html><head><title>${number}</title>
      <style>
        @page { size: A4; margin: 18mm 16mm; }
        * { box-sizing: border-box; }
        body { font-family: 'Manrope', system-ui, sans-serif; color: #111; font-size: 12pt; line-height: 1.55; white-space: pre-wrap; word-wrap: break-word; }
        .doc { max-width: 180mm; margin: 0 auto; }
        h1, h2, h3 { font-family: 'Outfit', system-ui, sans-serif; }
      </style></head><body><div class="doc">${html}</div>
      <script>window.onload=()=>{window.print();}</script></body></html>`);
    w.document.close();
  };

  if (loading)
    return <p className="text-zinc-500">Se încarcă...</p>;

  // --- Plan gate (Business only) ---
  if (company && company.plan !== "business") {
    return (
      <div
        className="mx-auto max-w-2xl text-center py-16"
        data-testid="contract-locked"
      >
        <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-[10px] bg-zinc-100">
          <Lock className="h-6 w-6 text-zinc-400" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-black">
          Plan Business necesar
        </h1>
        <p className="mt-2 text-zinc-600">
          Generatorul de contracte este disponibil exclusiv pentru companiile
          cu plan Business.
        </p>
      </div>
    );
  }

  // --- Template not configured by admin ---
  if (!template || !template.exists || !template.content) {
    return (
      <div
        className="mx-auto max-w-2xl text-center py-16"
        data-testid="contract-no-template"
      >
        <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-[10px] bg-amber-100">
          <Wand2 className="h-6 w-6 text-amber-600" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-black">
          Template-ul nu este configurat
        </h1>
        <p className="mt-2 text-zinc-600">
          Administratorul FRYRENT nu a configurat încă template-ul de contract
          pentru compania ta. Contactează-ne pentru a-l adăuga.
        </p>
      </div>
    );
  }

  // --- Generator view ---
  if (view === "generate") {
    return (
      <div data-testid="dashboard-contract-generate">
        <button
          type="button"
          onClick={() => setView("list")}
          className="text-sm text-zinc-500 hover:text-black inline-flex items-center gap-1 mb-3"
        >
          <ArrowLeft className="h-4 w-4" /> Înapoi la contracte
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-lime-400">
            <Wand2 className="h-6 w-6 text-black" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-black">Generează contract</h1>
            <p className="text-zinc-600 text-sm">
              Completează variabilele template-ului. Vor fi înlocuite automat în
              document.
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="mt-8 grid gap-6 lg:grid-cols-2">
          {formVars.length === 0 ? (
            <p className="lg:col-span-2 rounded-[10px] bg-zinc-50 p-6 text-zinc-500 text-sm">
              Template-ul tău nu conține variabile suplimentare de completat.
              Doar variabilele auto vor fi populate.
            </p>
          ) : (
            formVars.map((v) => (
              <div key={v}>
                <Label className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                  {v.replace(/_/g, " ")}
                </Label>
                {v.includes("notes") ||
                v.includes("description") ||
                v.includes("observ") ? (
                  <Textarea
                    rows={3}
                    value={formData[v] || ""}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, [v]: e.target.value }))
                    }
                    className="mt-1 rounded-[10px]"
                    data-testid={`contract-field-${v}`}
                  />
                ) : (
                  <Input
                    value={formData[v] || ""}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, [v]: e.target.value }))
                    }
                    placeholder={`{{${v}}}`}
                    className="mt-1 rounded-[10px]"
                    data-testid={`contract-field-${v}`}
                  />
                )}
                <p className="mt-1 text-[10px] font-mono text-zinc-400">{`{{${v}}}`}</p>
              </div>
            ))
          )}

          <div className="lg:col-span-2 flex items-center justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setView("list")}
              className="rounded-[10px]"
            >
              Anulează
            </Button>
            <Button
              type="submit"
              disabled={generating}
              className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold px-6"
              data-testid="contract-submit-btn"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              {generating ? "Se generează..." : "Generează contract"}
            </Button>
          </div>
        </form>
      </div>
    );
  }

  // --- Preview view ---
  if (view === "preview" && activeContract) {
    return (
      <div data-testid="dashboard-contract-preview">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <button
            type="button"
            onClick={() => {
              setActiveContract(null);
              setView("list");
            }}
            className="text-sm text-zinc-500 hover:text-black inline-flex items-center gap-1"
          >
            <ArrowLeft className="h-4 w-4" /> Înapoi la contracte
          </button>

          <Button
            type="button"
            onClick={printContract}
            className="rounded-[10px] bg-black text-white hover:bg-zinc-800 font-bold"
            data-testid="contract-print-btn"
          >
            <Printer className="h-4 w-4 mr-2" />
            Printează contract
          </Button>
        </div>

        <div className="rounded-[12px] border border-black/5 bg-zinc-100 p-3 sm:p-8 print:p-0 print:bg-white">
          <div
            id="contract-print-area"
            className="mx-auto bg-white text-black shadow-[0_8px_30px_rgba(0,0,0,0.08)] print:shadow-none"
            style={{
              width: "210mm",
              minHeight: "297mm",
              maxWidth: "100%",
              padding: "18mm 16mm",
              whiteSpace: "pre-wrap",
              fontFamily: "'Manrope', system-ui, sans-serif",
              fontSize: "12pt",
              lineHeight: 1.55,
              boxSizing: "border-box",
            }}
          >
            {activeContract.rendered_html}
          </div>
        </div>
      </div>
    );
  }

  // --- List view ---
  const filtered = contracts.filter((c) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      (c.contract_number || "").toLowerCase().includes(q) ||
      (c.title || "").toLowerCase().includes(q)
    );
  });

  return (
    <div data-testid="dashboard-contract">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-lime-400">
            <FileText className="h-6 w-6 text-black" />
          </div>
          <div>
            <h1 className="font-display text-3xl font-black">
              Generator de contracte
            </h1>
            <p className="text-zinc-600 text-sm">
              Generează contracte de închiriere automat folosind template-ul
              tău, cu variabile custom.
            </p>
          </div>
        </div>

        <Button
          type="button"
          onClick={startGenerate}
          className="rounded-[10px] bg-lime-400 text-black hover:bg-lime-500 font-bold px-5 py-5"
          data-testid="contract-generate-btn"
        >
          <Plus className="h-4 w-4 mr-2" /> Generează contract
        </Button>
      </div>

      {/* Template summary */}
      {/* <div className="mt-6 rounded-[12px] border border-black/5 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm">
            <Wand2 className="h-4 w-4 text-lime-500" />
            <span className="font-bold">Template activ</span>
            <span className="text-zinc-500">
              · {variables.length} variabile detectate · setat de admin
            </span>
          </div>
        </div>
        {variables.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {variables.map((v) => (
              <span
                key={v}
                className={`rounded-[6px] px-2 py-1 text-[11px] font-mono border ${
                  AUTO_VARS.has(v)
                    ? "bg-zinc-100 text-zinc-500 border-zinc-200"
                    : "bg-lime-50 text-lime-700 border-lime-200"
                }`}
              >
                {`{{${v}}}`}
                {AUTO_VARS.has(v) && (
                  <span className="ml-1 text-[9px] uppercase tracking-wider opacity-70">
                    auto
                  </span>
                )}
              </span>
            ))}
          </div>
        )}
      </div> */}

      {/* Search */}
      <div className="mt-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Caută după număr sau client..."
          className="h-11 pl-9 rounded-[10px]"
        />
      </div>

      {/* Contracts list */}
      <div className="mt-4 rounded-[12px] border border-black/5 bg-white divide-y divide-black/5">
        {filtered.length === 0 ? (
          <div className="p-10 text-center">
            <div className="mx-auto h-12 w-12 flex items-center justify-center rounded-[10px] bg-zinc-100">
              <FileText className="h-6 w-6 text-zinc-400" />
            </div>
            <p className="mt-3 font-bold">
              {contracts.length === 0
                ? "Niciun contract încă"
                : "Niciun rezultat"}
            </p>
            <p className="text-sm text-zinc-500">
              {contracts.length === 0
                ? "Apasă „Generează contract” pentru a crea primul contract."
                : "Modifică termenul de căutare."}
            </p>
          </div>
        ) : (
          filtered.map((c) => (
            <div
              key={c.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 hover:bg-zinc-50/60"
              data-testid={`contract-row-${c.id}`}
            >
              <button
                type="button"
                onClick={() => openContract(c.id)}
                className="flex items-center gap-4 min-w-0 text-left flex-1"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-lime-100">
                  <FileText className="h-5 w-5 text-lime-700" />
                </div>
                <div className="min-w-0">
                  <p className="font-bold truncate">
                    {c.title || c.contract_number}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">
                    {c.contract_number} ·{" "}
                    {new Date(c.created_at).toLocaleString("ro-RO")}
                  </p>
                </div>
              </button>
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  onClick={() => openContract(c.id)}
                  variant="outline"
                  size="sm"
                  className="rounded-[10px]"
                >
                  Vezi
                </Button>
                <Button
                  type="button"
                  onClick={() => deleteContract(c.id)}
                  variant="ghost"
                  size="sm"
                  className="rounded-[10px] text-red-500 hover:text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
