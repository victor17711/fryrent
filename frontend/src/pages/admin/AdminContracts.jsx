import { useEffect, useMemo, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { toast } from "sonner";
import {
  FileText,
  Save,
  Search,
  ChevronRight,
  Building2,
  Tag,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Badge } from "../../components/ui/badge";

const DEFAULT_TEMPLATE = `CONTRACT DE ÎNCHIRIERE AUTOVEHICUL
Nr. {{contract_number}} din {{today}}

LOCATOR: {{company_name}}
Adresă: {{company_address}}
Email: {{company_email}}, Telefon: {{company_phone}}

CLIENT: {{client_name}}
IDNP/Buletin: {{client_idnp}}
Telefon: {{client_phone}}
Email: {{client_email}}
Adresă: {{client_address}}
Permis conducere: {{client_license}}

AUTOMOBIL: {{car_brand}} {{car_model}} ({{car_year}})
Număr înmatriculare: {{car_plate}}
VIN: {{car_vin}}
Culoare: {{car_color}}

PERIOADA: de la {{rental_start}} până la {{rental_end}} ({{rental_days}} zile)
Locul preluării: {{pickup_location}}
Locul returului: {{return_location}}

PREȚ: {{rental_total}} EUR
Garanție: {{deposit}} EUR
Asigurare inclusă: {{insurance}}

OBSERVAȚII:
{{notes}}

Părțile semnează prezentul contract în 2 (două) exemplare, câte unul pentru fiecare parte.

Locator: ______________________     Client: ______________________
({{company_name}})                   ({{client_name}})
`;

export default function AdminContracts() {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [content, setContent] = useState("");
  const [loadingTpl, setLoadingTpl] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api
      .get("/admin/companies")
      .then((r) => setCompanies(r.data || []))
      .catch(() => setCompanies([]));
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    let list = companies;
    if (q) {
      list = list.filter(
        (c) =>
          c.name?.toLowerCase().includes(q) ||
          c.email?.toLowerCase().includes(q) ||
          c.city?.toLowerCase().includes(q)
      );
    }
    // Order: business first
    return [...list].sort((a, b) => {
      const ap = a.plan === "business" ? 0 : 1;
      const bp = b.plan === "business" ? 0 : 1;
      return ap - bp;
    });
  }, [companies, search]);

  const loadTemplate = async (company) => {
    setSelected(company);
    setContent("");
    setLoadingTpl(true);
    try {
      const { data } = await api.get(
        `/admin/companies/${company.id}/contract-template`
      );
      setContent(data.content || "");
    } catch (e) {
      setContent("");
    } finally {
      setLoadingTpl(false);
    }
  };

  const save = async () => {
    if (!selected) return;
    setSaving(true);
    try {
      await api.put(`/admin/companies/${selected.id}/contract-template`, {
        content,
      });
      toast.success("Template salvat cu succes");
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  const insertDefault = () => {
    if (
      content &&
      !window.confirm("Vrei să înlocuiești conținutul actual cu template-ul implicit?")
    )
      return;
    setContent(DEFAULT_TEMPLATE);
  };

  const detectedVars = useMemo(() => {
    const matches = (content || "").match(/\{\{\s*([a-zA-Z0-9_\.]+)\s*\}\}/g) || [];
    const set = new Set(matches.map((m) => m.replace(/[{}\s]/g, "")));
    return Array.from(set);
  }, [content]);

  return (
    <div data-testid="admin-contracts" className="text-white">
      <div className="flex items-center gap-3 mb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-red-500">
          <FileText className="h-5 w-5 text-white" />
        </div>
        <div>
          <h1 className="font-display text-3xl font-black">Template contracte</h1>
          <p className="text-zinc-400 text-sm">
            Configurează template-ul de contract pentru fiecare companie. Doar companiile cu plan
            <span className="mx-1 inline-flex items-center gap-1 rounded-[6px] bg-gradient-to-r from-orange-400 to-pink-500 px-1.5 py-0.5 text-[10px] font-black text-white">BUSINESS</span>
            îl pot folosi.
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        {/* Companies list */}
        <aside className="rounded-[14px] border border-white/5 bg-zinc-900 p-4 max-h-[calc(100vh-180px)] overflow-y-auto">
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Caută companie..."
              className="h-10 pl-9 rounded-[10px] bg-zinc-800 border-zinc-700 text-white placeholder:text-zinc-500"
            />
          </div>

          <div className="space-y-1">
            {filtered.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => loadTemplate(c)}
                className={`w-full text-left flex items-center gap-3 rounded-[10px] px-3 py-2.5 transition ${
                  selected?.id === c.id
                    ? "bg-red-500 text-white"
                    : "hover:bg-zinc-800 text-zinc-200"
                }`}
                data-testid={`admin-contract-company-${c.id}`}
              >
                <Building2 className="h-4 w-4 flex-shrink-0 opacity-70" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">{c.name}</p>
                  <p className="text-[11px] opacity-70 truncate">{c.email}</p>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[9px] font-black uppercase tracking-wider border-0 ${
                    c.plan === "business"
                      ? "bg-gradient-to-r from-orange-400 to-pink-500 text-white"
                      : c.plan === "pro"
                      ? "bg-lime-400 text-black"
                      : "bg-zinc-700 text-zinc-300"
                  }`}
                >
                  {(c.plan || "basic").toUpperCase()}
                </Badge>
                <ChevronRight className="h-4 w-4 opacity-50" />
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-zinc-500 text-sm py-8">Nicio companie găsită</p>
            )}
          </div>
        </aside>

        {/* Editor */}
        <section className="rounded-[14px] border border-white/5 bg-zinc-900 p-5">
          {!selected ? (
            <div className="flex flex-col items-center justify-center py-24 text-zinc-500 text-sm">
              <FileText className="h-10 w-10 mb-3 opacity-40" />
              Selectează o companie pentru a edita template-ul de contract.
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
                <div className="min-w-0">
                  <h2 className="font-display text-xl font-black truncate">{selected.name}</h2>
                  <p className="text-xs text-zinc-400">{selected.email}</p>
                </div>
                <div className="flex items-center gap-2">
                  {selected.plan === "business" ? (
                    <span className="inline-flex items-center gap-1 rounded-[8px] bg-gradient-to-r from-orange-400 to-pink-500 px-2 py-1 text-[10px] font-black tracking-widest text-white">
                      <CheckCircle2 className="h-3 w-3" /> BUSINESS
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-[8px] bg-amber-500/20 text-amber-300 px-2 py-1 text-[10px] font-black tracking-widest">
                      <AlertCircle className="h-3 w-3" /> {selected.plan?.toUpperCase() || "BASIC"} - va putea folosi doar dacă upgrade-uiește
                    </span>
                  )}
                </div>
              </div>

              <div className="rounded-[10px] bg-zinc-800/60 border border-white/5 p-4 mb-4 text-xs text-zinc-300 leading-relaxed">
                Folosește orice variabilă custom în format <code className="text-lime-400">{`{{nume_variabila}}`}</code>. Variabilele se vor înlocui automat cu valorile completate de companie la generarea contractului. Variabile auto-disponibile:
                <span className="text-lime-400 font-mono"> {`{{contract_number}}, {{today}}, {{company_name}}, {{company_phone}}, {{company_address}}, {{company_email}}, {{company_city}}`}</span>.
              </div>

              <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 block">
                Conținut template
              </Label>
              <Textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={20}
                placeholder={DEFAULT_TEMPLATE}
                className="font-mono text-sm bg-zinc-950 border-zinc-800 text-zinc-100 rounded-[10px] focus-visible:ring-red-500"
                disabled={loadingTpl}
                data-testid="admin-contract-template-textarea"
              />

              {detectedVars.length > 0 && (
                <div className="mt-4">
                  <Label className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2 flex items-center gap-1">
                    <Tag className="h-3 w-3" /> Variabile detectate ({detectedVars.length})
                  </Label>
                  <div className="flex flex-wrap gap-1.5">
                    {detectedVars.map((v) => (
                      <span
                        key={v}
                        className="rounded-[6px] bg-zinc-800 px-2 py-1 text-[11px] font-mono text-lime-400 border border-white/5"
                      >
                        {`{{${v}}}`}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex items-center justify-end gap-3">
                <Button
                  type="button"
                  onClick={insertDefault}
                  variant="outline"
                  className="rounded-[10px] border-zinc-700 bg-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white"
                  data-testid="admin-contract-default-btn"
                >
                  Folosește template implicit
                </Button>
                <Button
                  type="button"
                  onClick={save}
                  disabled={saving || loadingTpl}
                  className="rounded-[10px] bg-red-500 text-white hover:bg-red-600 font-bold"
                  data-testid="admin-contract-save-btn"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {saving ? "Se salvează..." : "Salvează template"}
                </Button>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
