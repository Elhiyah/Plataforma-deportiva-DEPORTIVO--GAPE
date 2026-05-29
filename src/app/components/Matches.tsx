import { useState } from "react";
import { Search, Filter, Plus, ChevronLeft, ChevronRight, Edit3, Eye } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const ALL = Array.from({ length: 42 }).map((_, i) => {
  const teams = [
    ["Tigres FC", "Águilas SC"],
    ["Lobos AZ", "Cóndores"],
    ["Halcones", "Pumas"],
    ["Toros Negros", "Jaguares"],
    ["Leones del Sur", "Panteras"],
    ["Cobras", "Búhos UNI"],
  ];
  const t = teams[i % teams.length];
  const states = ["Programado", "En curso", "Finalizado", "Pendiente"];
  return {
    id: `M-${1000 + i}`,
    local: t[0],
    visitante: t[1],
    fecha: `2026-05-${String(((i % 28) + 1)).padStart(2, "0")}`,
    hora: `${17 + (i % 5)}:${i % 2 === 0 ? "00" : "30"}`,
    cancha: `Cancha ${(i % 3) + 1}`,
    campeonato: i % 2 === 0 ? "Apertura 2026" : "Clausura 2026",
    estado: states[i % states.length],
  };
});

const stateColor: Record<string, string> = {
  Programado: "bg-blue-50 text-blue-700",
  "En curso": "bg-orange-50 text-orange-700",
  Finalizado: "bg-emerald-50 text-emerald-700",
  Pendiente: "bg-slate-100 text-slate-600",
};

export function Matches({ onRegister }: { onRegister: () => void }) {
  const [page, setPage] = useState(1);
  const [filter, setFilter] = useState("Todos");
  const [q, setQ] = useState("");
  const perPage = 8;

  const filtered = ALL.filter((m) => {
    const matchQ = !q || m.local.toLowerCase().includes(q.toLowerCase()) || m.visitante.toLowerCase().includes(q.toLowerCase());
    const matchF = filter === "Todos" || m.estado === filter;
    return matchQ && matchF;
  });
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const slice = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {[
          { label: "Total partidos", value: ALL.length, color: "text-[#0a1628]" },
          { label: "Programados", value: ALL.filter((x) => x.estado === "Programado").length, color: "text-blue-600" },
          { label: "En curso", value: ALL.filter((x) => x.estado === "En curso").length, color: "text-orange-500" },
          { label: "Finalizados", value: ALL.filter((x) => x.estado === "Finalizado").length, color: "text-emerald-600" },
        ].map((s, i) => (
          <div key={i} className="bg-white border border-slate-200 rounded-xl p-5">
            <div className="text-sm text-slate-500 mb-1">{s.label}</div>
            <div className={`text-3xl ${s.color}`}>{s.value}</div>
          </div>
        ))}
      </div>

      <div className="bg-white border border-slate-200 rounded-xl">
        <div className="p-6 border-b border-slate-200 flex flex-wrap items-center gap-4 justify-between">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            <div className="relative w-72">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input value={q} onChange={(e) => { setQ(e.target.value); setPage(1); }} placeholder="Buscar equipo..." className="pl-9" />
            </div>
            <Select value={filter} onValueChange={(v) => { setFilter(v); setPage(1); }}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                {["Todos", "Programado", "En curso", "Finalizado", "Pendiente"].map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2"><Filter className="w-4 h-4" /> Más filtros</Button>
          </div>
          <Button onClick={onRegister} className="bg-orange-500 hover:bg-orange-600 gap-2">
            <Plus className="w-4 h-4" /> Nuevo partido
          </Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-slate-600 text-sm">
              <tr>
                <th className="text-left px-6 py-3">ID</th>
                <th className="text-left px-6 py-3">Equipo Local</th>
                <th className="text-center px-6 py-3">VS</th>
                <th className="text-left px-6 py-3">Equipo Visitante</th>
                <th className="text-left px-6 py-3">Fecha y hora</th>
                <th className="text-left px-6 py-3">Cancha</th>
                <th className="text-left px-6 py-3">Campeonato</th>
                <th className="text-left px-6 py-3">Estado</th>
                <th className="text-right px-6 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {slice.map((m) => (
                <tr key={m.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-500">{m.id}</td>
                  <td className="px-6 py-4 text-slate-900">{m.local}</td>
                  <td className="px-6 py-4 text-center text-slate-400">vs</td>
                  <td className="px-6 py-4 text-slate-900">{m.visitante}</td>
                  <td className="px-6 py-4 text-slate-600">{m.fecha} · {m.hora}</td>
                  <td className="px-6 py-4 text-slate-600">{m.cancha}</td>
                  <td className="px-6 py-4 text-slate-600">{m.campeonato}</td>
                  <td className="px-6 py-4"><Badge className={`${stateColor[m.estado]} border-0`}>{m.estado}</Badge></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0"><Eye className="w-4 h-4" /></Button>
                      <Button size="sm" onClick={onRegister} className="bg-[#0a1628] hover:bg-slate-800 gap-1 h-8">
                        <Edit3 className="w-3.5 h-3.5" /> Registrar
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 border-t border-slate-200 flex items-center justify-between text-sm">
          <div className="text-slate-500">
            Mostrando {(page - 1) * perPage + 1}-{Math.min(page * perPage, filtered.length)} de {filtered.length} partidos
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(page - 1)}>
              <ChevronLeft className="w-4 h-4" />
            </Button>
            {Array.from({ length: totalPages }).slice(0, 5).map((_, i) => (
              <Button
                key={i}
                size="sm"
                variant={page === i + 1 ? "default" : "outline"}
                className={page === i + 1 ? "bg-orange-500 hover:bg-orange-600" : ""}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </Button>
            ))}
            <Button variant="outline" size="sm" disabled={page === totalPages} onClick={() => setPage(page + 1)}>
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
