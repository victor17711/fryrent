import { useEffect, useState } from "react";
import {
  Mail,
  Phone,
  User,
  MessageSquareMore,
  CalendarClock,
  Inbox,
} from "lucide-react";
import api from "../../lib/api";

export default function DashboardMessages() {
  const [messages, setMessages] = useState([]);

  const load = () => {
    api.get("/dashboard/contact-messages").then((r) => setMessages(r.data));
  };

  useEffect(() => {
    load();
  }, []);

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
    <div data-testid="dashboard-messages">
      <h1 className="font-display text-3xl font-black text-white">
        Mesaje contact
      </h1>

      <p className="mt-1 text-zinc-400">
        {messages.length} mesaje primite
      </p>

      <div className="mt-6 overflow-hidden rounded-[10px] border border-white/5 bg-zinc-900">
        {messages.length === 0 ? (
          <div className="p-12 text-center text-zinc-500">
            <Inbox className="mx-auto mb-3 h-8 w-8 text-zinc-600" />
            Nu există mesaje încă.
          </div>
        ) : (
          <div className="divide-y divide-white/5">
            {messages.map((m) => (
              <div
                key={m.id}
                className="p-5 transition hover:bg-white/[0.03]"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0 flex-1">
                    {/* TOP INFO */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                      <span className="flex items-center gap-2 font-semibold text-white">
                        <User className="h-4 w-4 text-lime-400" />
                        {m.name}
                      </span>

                      <a
                        href={`tel:${m.phone}`}
                        className="flex items-center gap-2 text-zinc-300 transition hover:text-lime-400"
                      >
                        <Phone className="h-4 w-4 text-lime-400" />
                        {m.phone || "Fără telefon"}
                      </a>

                      <a
                        href={`mailto:${m.email}`}
                        className="flex items-center gap-2 text-zinc-300 transition hover:text-lime-400"
                      >
                        <Mail className="h-4 w-4 text-lime-400" />
                        {m.email}
                      </a>
                    </div>

                    {/* MESSAGE */}
                    <div className="mt-4 flex items-start gap-3 rounded-[12px] border border-white/5 bg-black/30 px-4 py-3">
                      <MessageSquareMore className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />

                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-500">
                          Mesaj
                        </p>

                        <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-zinc-200">
                          {m.message}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* DATE */}
                  <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-lime-400/10 bg-lime-400/10 px-3 py-1.5 text-xs font-semibold text-lime-300">
                    <CalendarClock className="h-3.5 w-3.5" />
                    {formatDate(m.created_at)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}