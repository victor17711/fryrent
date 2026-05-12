import { useEffect, useState } from "react";
import api, { formatApiError } from "../../lib/api";
import { Trash2 } from "lucide-react";
import { Button } from "../../components/ui/button";
import { toast } from "sonner";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");

  const load = () => api.get("/admin/users", { params: filter ? { role: filter } : {} }).then((r) => setUsers(r.data));
  useEffect(() => { load(); /* eslint-disable-next-line */ }, [filter]);

  const remove = async (id) => {
    if (!confirm("Ștergi acest utilizator?")) return;
    try {
      await api.delete(`/admin/users/${id}`);
      toast.success("Șters");
      load();
    } catch (e) {
      toast.error(formatApiError(e.response?.data?.detail));
    }
  };

  return (
    <div data-testid="admin-users">
      <h1 className="font-display text-3xl font-black">Utilizatori</h1>
      <p className="mt-1 text-zinc-400">{users.length} utilizatori înregistrați</p>

      <div className="mt-6 inline-flex gap-1 rounded-[10px] bg-zinc-900 p-1">
        {[{ k: "", l: "Toți" }, { k: "client", l: "Clienți" }, { k: "company", l: "Companii" }, { k: "admin", l: "Admini" }].map((b) => (
          <button key={b.k} onClick={() => setFilter(b.k)} className={`rounded-[8px] px-4 py-2 text-sm font-bold transition ${filter === b.k ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`} data-testid={`user-filter-${b.k || "all"}`}>{b.l}</button>
        ))}
      </div>

      <div className="mt-6 overflow-hidden rounded-[10px] border border-white/5 bg-zinc-900">
        <table className="w-full text-sm">
          <thead className="bg-black text-left text-zinc-400">
            <tr>
              <th className="p-4 font-bold">Nume</th>
              <th className="p-4 font-bold">Email</th>
              <th className="p-4 font-bold hidden md:table-cell">Telefon</th>
              <th className="p-4 font-bold">Rol</th>
              <th className="p-4 font-bold text-right">Acțiuni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {users.map((u) => (
              <tr key={u.id} className="hover:bg-white/5" data-testid={`user-row-${u.id}`}>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 overflow-hidden rounded-full bg-lime-400 flex items-center justify-center font-display font-black text-black text-xs">
                      {u.avatar_url ? <img src={u.avatar_url} alt="" className="h-full w-full object-cover" /> : (u.name?.charAt(0) || "U")}
                    </div>
                    {u.name}
                  </div>
                </td>
                <td className="p-4 text-zinc-300">{u.email}</td>
                <td className="p-4 hidden md:table-cell text-zinc-300">{u.phone || "—"}</td>
                <td className="p-4">
                  <span className={`rounded-[10px] px-2 py-0.5 text-xs font-bold ${u.role === "admin" ? "bg-red-500 text-white" : u.role === "company" ? "bg-lime-400 text-black" : "bg-zinc-700 text-white"}`}>{u.role}</span>
                </td>
                <td className="p-4 text-right">
                  {u.role !== "admin" && (
                    <Button onClick={() => remove(u.id)} size="sm" variant="ghost" className="rounded-[10px] text-red-400 hover:text-red-500 hover:bg-red-500/10" data-testid={`delete-user-${u.id}`}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
