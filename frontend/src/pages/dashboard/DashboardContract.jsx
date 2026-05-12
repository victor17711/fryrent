import { useEffect, useState } from "react";
import api from "../../lib/api";
import { FileText, Lock, Wand2 } from "lucide-react";

export default function DashboardContract() {
  const [company, setCompany] = useState(null);

  useEffect(() => {
    api.get("/dashboard/company").then((r) => setCompany(r.data));
  }, []);

  if (!company) return <p className="text-zinc-500">Se încarcă...</p>;

  if (company.plan !== "business") {
    return (
      <div className="mx-auto max-w-2xl text-center py-16" data-testid="contract-locked">
        <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-[10px] bg-zinc-100">
          <Lock className="h-6 w-6 text-zinc-400" />
        </div>
        <h1 className="mt-4 font-display text-2xl font-black">Plan Business necesar</h1>
        <p className="mt-2 text-zinc-600">Generatorul de contracte este disponibil exclusiv pentru companiile cu plan Business.</p>
      </div>
    );
  }

  return (
    <div data-testid="dashboard-contract">
      <div className="flex items-center gap-3">
        <FileText className="h-7 w-7 text-lime-500" />
        <div>
          <h1 className="font-display text-3xl font-black">Generator de contracte</h1>
          <p className="text-zinc-600">Generează automat contracte de închiriere pentru fiecare rezervare</p>
        </div>
      </div>

      <div className="mt-12 rounded-[10px] border-2 border-dashed border-zinc-300 bg-white p-16 text-center">
        <div className="mx-auto h-16 w-16 flex items-center justify-center rounded-[10px] bg-lime-100">
          <Wand2 className="h-8 w-8 text-lime-600" />
        </div>
        <h2 className="mt-4 font-display text-xl font-black">În curând</h2>
        <p className="mt-2 text-zinc-500 max-w-md mx-auto">
          Funcționalitatea de generare automată a contractelor PDF (cu datele clientului, mașinii și termenii) va fi disponibilă în curând.
        </p>
      </div>
    </div>
  );
}
