import { useEffect, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { toast } from "sonner";
import {
  User,
  Phone,
  Mail,
  CalendarDays,
  RotateCcw,
  Clock,
} from "lucide-react";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../components/ui/select";

const STATUS = {
  pending: { label: "În așteptare", color: "bg-zinc-200 text-zinc-700" },
  confirmed: { label: "Confirmată", color: "bg-lime-400 text-black" },
  completed: { label: "Finalizată", color: "bg-blue-100 text-blue-700" },
  cancelled: { label: "Anulată", color: "bg-red-100 text-red-700" },
};

export default function DashboardBookings() {
  const [bookings, setBookings] = useState([]);

  const load = () =>
    api.get("/dashboard/bookings").then((r) => setBookings(r.data));

  useEffect(() => {
    load();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/dashboard/bookings/${id}/status`, null, {
        params: { status },
      });

      toast.success("Status actualizat");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date)
      .toLocaleString("ro-RO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
      .replace(",", " -");
  };

  return (
    <div data-testid="dashboard-bookings">
      <h1 className="font-display text-3xl font-black">Rezervări</h1>

      <p className="mt-1 text-zinc-600">
        {bookings.length} rezervări totale
      </p>

      <div className="mt-6 space-y-3">
        {bookings.length === 0 ? (
          <div className="rounded-[10px] border border-dashed border-zinc-300 bg-white p-12 text-center text-zinc-500">
            Nicio rezervare încă.
          </div>
        ) : (
          bookings.map((b) => (
            <div
              key={b.id}
              className="rounded-[10px] border border-black/5 bg-white p-5 shadow-sm"
              data-testid={`booking-row-${b.id}`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="min-w-0 flex-1">
                  {/* CAR */}
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-display font-bold">
                      {b.car?.brand} {b.car?.model}
                    </h3>

                    <span className="text-xs text-zinc-500">·</span>

                    <span className="font-mono-custom text-xs text-zinc-500">
                      {b.car?.license_plate}
                    </span>
                  </div>

                  {/* CLIENT INFO */}
                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                    <span className="flex items-center gap-1.5 text-zinc-700">
                      <User className="h-4 w-4 text-lime-600" />
                      {b.full_name}
                    </span>

                    <a
                      href={`tel:${b.phone}`}
                      className="flex items-center gap-1.5 text-zinc-700 transition hover:text-lime-600"
                    >
                      <Phone className="h-4 w-4 text-lime-600" />
                      {b.phone}
                    </a>

                    <a
                      href={`mailto:${b.email}`}
                      className="flex items-center gap-1.5 text-zinc-700 transition hover:text-lime-600"
                    >
                      <Mail className="h-4 w-4 text-lime-600" />
                      {b.email}
                    </a>
                  </div>

                  {/* DATES */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-4 w-4 text-lime-600" />
                      <span>
                        <span className="font-semibold text-black">
                          Preluare:
                        </span>{" "}
                        {formatDate(b.start_date)}
                      </span>
                    </span>

                    <span className="flex items-center gap-1.5">
                      <RotateCcw className="h-4 w-4 text-lime-600" />
                      <span>
                        <span className="font-semibold text-black">
                          Returnare:
                        </span>{" "}
                        {formatDate(b.end_date)}
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-lime-50 px-2.5 py-1 font-semibold text-lime-700">
                      <Clock className="h-3.5 w-3.5" />
                      {b.days} zile
                    </span>
                  </div>

                  {/* NOTES */}
                  {b.notes && (
                    <p className="mt-2 text-xs italic text-zinc-600">
                      "{b.notes}"
                    </p>
                  )}
                </div>

                {/* RIGHT */}
                <div className="flex flex-col items-end gap-2">
                  <p className="font-mono-custom text-xl font-bold text-lime-600">
                    €{b.total_price.toFixed(0)}
                  </p>

                  <Select
                    value={b.status}
                    onValueChange={(v) => updateStatus(b.id, v)}
                  >
                    <SelectTrigger
                      className={`w-40 rounded-[10px] ${
                        STATUS[b.status]?.color || ""
                      }`}
                      data-testid={`status-select-${b.id}`}
                    >
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      {Object.entries(STATUS).map(([k, v]) => (
                        <SelectItem key={k} value={k}>
                          {v.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}