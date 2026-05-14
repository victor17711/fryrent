import { useEffect, useState } from "react";
import api from "../../lib/api";
import {
  Wallet as WalletIcon,
  ArrowDown,
  ArrowUp,
  Rocket,
  X,
  CheckCircle,
  CreditCard,
  Banknote,
} from "lucide-react";
import logo from "../../assets/categories/logo-white.png";

export default function DashboardWallet() {
  const [data, setData] = useState({
    balance: 0,
    transactions: [],
    packages: {},
  });

  const [buyOpen, setBuyOpen] = useState(false);
  const [points, setPoints] = useState(100);
  const [method, setMethod] = useState("card");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    api.get("/dashboard/wallet").then((r) => setData(r.data));
  }, []);

  const total = Number(points || 0) * 0.5;

  const handleBuy = () => {
    setSuccess(true);
  };

  const closePopup = () => {
    setBuyOpen(false);

    setTimeout(() => {
      setSuccess(false);
      setPoints(100);
      setMethod("card");
    }, 250);
  };

  return (
    <div data-testid="dashboard-wallet">
      <h1 className="font-display text-3xl font-black">Portofel digital</h1>
      <p className="mt-1 text-zinc-600">
        Punctele tale pentru promovarea mașinilor (Boost)
      </p>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Wallet Card */}
        <div className="relative overflow-hidden rounded-[28px] bg-black p-6 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(163,230,53,0.28),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.08),transparent_35%)]" />

          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border border-white/10" />
          <div className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-lime-400/10" />

          <div className="relative flex h-full flex-col justify-between">
            {/* Top */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-zinc-500">
                  Digital Wallet
                </p>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-lime-400 text-black">
                    <WalletIcon className="h-5 w-5" />
                  </div>

                  <div>
                    <p className="text-xs font-bold text-zinc-400">
                      Boost Balance
                    </p>

                    <p className="font-display text-lg font-black">
                      Puncte pentru promovare
                    </p>
                  </div>
                </div>
              </div>

              <img
                src={logo}
                alt="Logo"
                className="h-10 object-contain opacity-90"
              />
            </div>

            {/* Middle */}
            <div className="mt-10">
              <p className="font-mono-custom text-4xl font-black tracking-[0.08em] text-lime-400 md:text-5xl">
                {data.balance.toFixed(0)}
              </p>

              <p className="mt-1 text-sm font-semibold text-zinc-500">
                puncte disponibile
              </p>
            </div>

            {/* Bottom */}
            <div className="mt-10 flex items-end justify-between gap-4">
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.22em] text-zinc-500">
                  Utilizare
                </p>

                <p className="mt-1 text-sm font-bold text-white">
                  Boost pentru mașini
                </p>
              </div>

              <button
                type="button"
                onClick={() => setBuyOpen(true)}
                className="rounded-[14px] bg-lime-400 px-4 py-3 text-sm font-black text-black transition hover:bg-lime-500"
              >
                Obține puncte
              </button>
            </div>
          </div>
        </div>

        {/* Packages */}
        <div className="overflow-hidden rounded-[28px] border border-black/5 bg-white">
          <div className="border-b border-black/5 px-5 py-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-black">
                  Pachete Boost
                </h2>

                <p className="mt-1 text-xs font-semibold text-zinc-500">
                  Activează promovarea direct din flotă
                </p>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-[15px] bg-black text-lime-400">
                <Rocket className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="space-y-3 p-4">
            {Object.entries(data.packages || {}).map(([k, p], index) => (
              <div
                key={k}
                className="group rounded-[20px] border border-black/5 bg-zinc-50 p-4 transition hover:border-lime-400 hover:bg-white"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-[14px] ${
                        index === 0
                          ? "bg-black text-lime-400"
                          : index === 1
                          ? "bg-lime-100 text-lime-700"
                          : "bg-zinc-200 text-black"
                      }`}
                    >
                      <Rocket className="h-5 w-5" />
                    </div>

                    <div>
                      <p className="font-display text-xl font-black text-black">
                        {p.days} zile
                      </p>

                      <p className="text-xs font-semibold text-zinc-500">
                        Boost activ
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="font-mono-custom text-2xl font-black text-black">
                      {p.cost}
                    </p>

                    <p className="text-[11px] font-bold text-zinc-400">
                      puncte
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Transactions */}
      <div className="mt-8 rounded-[10px] border border-black/5 bg-white p-6">
        <h2 className="mb-4 font-display text-lg font-bold">
          Istoric tranzacții
        </h2>

        {data.transactions.length === 0 ? (
          <p className="text-sm text-zinc-500">Nicio tranzacție încă.</p>
        ) : (
          <div className="divide-y divide-black/5">
            {data.transactions.map((t) => (
              <div
                key={t.id}
                className="flex items-center gap-4 py-3"
                data-testid={`tx-${t.id}`}
              >
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-[10px] ${
                    t.amount > 0
                      ? "bg-lime-400 text-black"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  {t.amount > 0 ? (
                    <ArrowDown className="h-4 w-4" />
                  ) : (
                    <ArrowUp className="h-4 w-4" />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-bold">{t.description}</p>
                  <p className="text-xs text-zinc-400">
                    {new Date(t.created_at).toLocaleString()}
                  </p>
                </div>

                <p
                  className={`font-mono-custom font-bold ${
                    t.amount > 0 ? "text-lime-600" : "text-orange-600"
                  }`}
                >
                  {t.amount > 0 ? "+" : ""}
                  {t.amount}
                </p>

                <p className="hidden font-mono-custom text-xs text-zinc-400 sm:block">
                  → {t.balance_after?.toFixed(0)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Buy Points Popup */}
      {buyOpen && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onClick={closePopup}
        >
          <div
            className="animate-in fade-in zoom-in-95 relative w-full max-w-[460px] overflow-hidden rounded-[28px] bg-white p-6 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closePopup}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-zinc-100 text-black transition hover:bg-black hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {!success ? (
              <>
                <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-lime-400 text-black">
                  <WalletIcon className="h-7 w-7" />
                </div>

                <h2 className="mt-5 font-display text-3xl font-black text-black">
                  Obține puncte
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                  Punctele sunt folosite pentru promovarea mașinilor prin Boost.
                  1 punct costă <b className="text-black">0.50 EUR</b>.
                </p>

                <div className="mt-6">
                  <label className="mb-2 block text-xs font-black uppercase tracking-wider text-zinc-500">
                    Număr de puncte
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={points}
                    onChange={(e) => setPoints(e.target.value)}
                    className="h-12 w-full rounded-[14px] border border-zinc-200 bg-zinc-50 px-4 text-sm font-bold outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-100"
                  />
                </div>

                <div className="mt-5 rounded-[18px] bg-black p-4 text-white">
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Total de plată
                  </p>

                  <p className="mt-1 font-mono-custom text-4xl font-black text-lime-400">
                    €{total.toFixed(2)}
                  </p>
                </div>

                <div className="mt-5">
                  <p className="mb-3 text-xs font-black uppercase tracking-wider text-zinc-500">
                    Metodă de cumpărare
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setMethod("card")}
                      className={`flex items-center gap-3 rounded-[16px] border p-4 text-left ${
                        method === "card"
                          ? "border-lime-400 bg-lime-50"
                          : "border-zinc-200 bg-white"
                      }`}
                    >
                      <CreditCard className="h-5 w-5 text-black" />
                      <div>
                        <p className="text-sm font-black">Card bancar</p>
                        <p className="text-xs text-zinc-500">Plată online</p>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setMethod("cash")}
                      className={`flex items-center gap-3 rounded-[16px] border p-4 text-left ${
                        method === "cash"
                          ? "border-lime-400 bg-lime-50"
                          : "border-zinc-200 bg-white"
                      }`}
                    >
                      <Banknote className="h-5 w-5 text-black" />
                      <div>
                        <p className="text-sm font-black">Cash</p>
                        <p className="text-xs text-zinc-500">
                          Achitare offline
                        </p>
                      </div>
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBuy}
                  className="mt-6 h-13 w-full rounded-[14px] bg-black px-5 py-4 text-sm font-black text-white transition hover:bg-lime-400 hover:text-black"
                >
                  Cumpără
                </button>

                <p className="mt-3 text-center text-xs text-zinc-400">
                  Plățile reale vor fi implementate ulterior.
                </p>
              </>
            ) : (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[26px] bg-lime-400 text-black animate-in zoom-in duration-300">
                  <CheckCircle className="h-11 w-11" />
                </div>

                <h2 className="mt-6 font-display text-3xl font-black text-black">
                  Cerere creată!
                </h2>

                <p className="mx-auto mt-3 max-w-[330px] text-sm leading-relaxed text-zinc-500">
                  Cererea pentru cumpărarea punctelor a fost înregistrată.
                  Plata reală va fi disponibilă în curând.
                </p>

                <button
                  type="button"
                  onClick={closePopup}
                  className="mt-6 rounded-[14px] bg-black px-6 py-3 text-sm font-black text-white"
                >
                  Închide
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}