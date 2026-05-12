import { useEffect, useState } from "react";
import api from "../../lib/api";
import { Wallet as WalletIcon, ArrowDown, ArrowUp, Rocket, DollarSign } from "lucide-react";

export default function DashboardWallet() {
  const [data, setData] = useState({ balance: 0, transactions: [], packages: {} });

  useEffect(() => {
    api.get("/dashboard/wallet").then((r) => setData(r.data));
  }, []);

  return (
    <div data-testid="dashboard-wallet">
      <h1 className="font-display text-3xl font-black">Portofel digital</h1>
      <p className="mt-1 text-zinc-600">Punctele tale pentru promovarea mașinilor (Boost)</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* Balance card */}
        <div className="relative rounded-[10px] bg-gradient-to-br from-black via-zinc-900 to-black p-8 text-white overflow-hidden">
          <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-lime-400/20 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="relative">
            <WalletIcon className="h-7 w-7 text-lime-400" />
            <p className="mt-4 text-xs uppercase tracking-wider text-zinc-400">Sold disponibil</p>
            <p className="mt-1 font-display text-6xl font-black text-lime-400">{data.balance.toFixed(0)}</p>
            <p className="mt-1 text-sm text-zinc-400">puncte</p>
            <div className="mt-6 flex items-center gap-2 rounded-[10px] bg-white/5 backdrop-blur-sm p-3 text-sm">
              <Rocket className="h-4 w-4 text-orange-400" />
              <span>Folosește punctele pentru a aplica Boost pe mașinile tale.</span>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-[10px] bg-white/5 backdrop-blur-sm p-3 text-sm">
              <DollarSign className="h-4 w-4 text-lime-400" />
              <span>Pentru a încărca punctele în portofel, contactează administratorul.</span>
            </div>
          </div>
        </div>

        {/* Packages */}
        <div className="rounded-[10px] border border-black/5 bg-white p-6">
          <h2 className="font-display text-lg font-bold">Pachete Boost</h2>
          <p className="mt-1 text-xs text-zinc-500">Aplică din pagina Flotă pe mașina dorită</p>
          <div className="mt-5 space-y-3">
            {Object.entries(data.packages || {}).map(([k, p]) => (
              <div key={k} className="flex items-center justify-between rounded-[10px] border border-zinc-200 p-4 hover:border-lime-400 transition">
                <div>
                  <p className="font-display text-2xl font-black">{p.days} zile</p>
                  <p className="text-xs text-zinc-500">Boost activ pe mașina aleasă</p>
                </div>
                <div className="text-right">
                  <p className="font-mono-custom text-2xl font-black text-lime-600">{p.cost}</p>
                  <p className="text-xs text-zinc-500">puncte</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="mt-8 rounded-[10px] border border-black/5 bg-white p-6">
        <h2 className="font-display text-lg font-bold mb-4">Istoric tranzacții</h2>
        {data.transactions.length === 0 ? (
          <p className="text-sm text-zinc-500">Nicio tranzacție încă.</p>
        ) : (
          <div className="divide-y divide-black/5">
            {data.transactions.map((t) => (
              <div key={t.id} className="flex items-center gap-4 py-3" data-testid={`tx-${t.id}`}>
                <div className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${t.amount > 0 ? "bg-lime-400 text-black" : "bg-orange-100 text-orange-600"}`}>
                  {t.amount > 0 ? <ArrowDown className="h-4 w-4" /> : <ArrowUp className="h-4 w-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-sm">{t.description}</p>
                  <p className="text-xs text-zinc-400">{new Date(t.created_at).toLocaleString()}</p>
                </div>
                <p className={`font-mono-custom font-bold ${t.amount > 0 ? "text-lime-600" : "text-orange-600"}`}>
                  {t.amount > 0 ? "+" : ""}{t.amount}
                </p>
                <p className="hidden sm:block font-mono-custom text-xs text-zinc-400">→ {t.balance_after?.toFixed(0)}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
