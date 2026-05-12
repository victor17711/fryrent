import { useEffect, useState } from "react";
import {
  Crown,
  Building2,
  Phone,
  User,
  CalendarClock,
  RefreshCcw,
  Trash2,
  Inbox,
} from "lucide-react";
import api from "../../lib/api";
import { Button } from "../../components/ui/button";

export default function AdminPricingPlans() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadRequests = async () => {
    setLoading(true);

    try {
      const res = await api.get("/admin/pricing-plan-requests");
      setRequests(res.data || []);
    } catch (error) {
      console.error(error);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const deleteRequest = async (id) => {
    const ok = window.confirm("Sigur vrei să ștergi această solicitare?");
    if (!ok) return;

    try {
      await api.delete(`/admin/pricing-plan-requests/${id}`);
      setRequests((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
      alert("Eroare la ștergere.");
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("ro-RO", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-zinc-950 p-4 text-white md:p-8">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-4 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-black">
            <Crown className="h-4 w-4" />
            Planuri pricing
          </div>

          <h1 className="mt-4 font-display text-3xl font-black md:text-4xl">
            Solicitări planuri
          </h1>

          <p className="mt-2 text-sm text-zinc-400">
            Aici vezi toate companiile care au ales un plan de preț.
          </p>
        </div>

        <Button
          type="button"
          onClick={loadRequests}
          className="h-11 rounded-[12px] bg-lime-400 px-5 font-black text-black hover:bg-lime-500"
        >
          <RefreshCcw className="mr-2 h-4 w-4" />
          Reîncarcă
        </Button>
      </div>

      <div className="rounded-[24px] border border-white/10 bg-white/[0.03] shadow-2xl">
        <div className="border-b border-white/10 p-5">
          <p className="text-sm font-black text-white">
            Total solicitări: {requests.length}
          </p>
        </div>

        {loading ? (
          <div className="grid gap-4 p-5">
            {[...Array(5)].map((_, index) => (
              <div
                key={index}
                className="h-24 animate-pulse rounded-[18px] bg-white/5"
              />
            ))}
          </div>
        ) : requests.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-5 py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-white/5">
              <Inbox className="h-8 w-8 text-zinc-500" />
            </div>

            <h2 className="mt-5 text-xl font-black">Nu sunt solicitări</h2>

            <p className="mt-2 max-w-md text-sm text-zinc-500">
              Când o companie va alege un plan, solicitarea va apărea aici.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-zinc-500">
                  <th className="px-5 py-4">Plan</th>
                  <th className="px-5 py-4">Companie</th>
                  <th className="px-5 py-4">Contact</th>
                  <th className="px-5 py-4">Telefon</th>
                  <th className="px-5 py-4">Data</th>
                  <th className="px-5 py-4 text-right">Acțiuni</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-white/5 transition hover:bg-white/[0.04]"
                  >
                    <td className="px-5 py-4">
                      <div className="inline-flex items-center gap-2 rounded-full bg-lime-400 px-3 py-1.5 text-xs font-black text-black">
                        <Crown className="h-4 w-4" />
                        {item.planName}
                      </div>

                      <p className="mt-2 text-xs text-zinc-500">
                        €{item.planPrice} / {item.planPeriod}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-lime-400" />
                        <span className="font-bold text-white">
                          {item.companyName}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-zinc-300">
                        <User className="h-4 w-4 text-zinc-500" />
                        {item.contactName}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <a
                        href={`tel:${item.phone}`}
                        className="inline-flex items-center gap-2 font-bold text-lime-400 hover:text-lime-300"
                      >
                        <Phone className="h-4 w-4" />
                        {item.phone}
                      </a>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-sm text-zinc-400">
                        <CalendarClock className="h-4 w-4" />
                        {formatDate(item.created_at)}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <Button
                        type="button"
                        onClick={() => deleteRequest(item.id)}
                        className="h-10 rounded-[12px] bg-red-500/10 px-4 font-bold text-red-400 hover:bg-red-500 hover:text-white"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Șterge
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}