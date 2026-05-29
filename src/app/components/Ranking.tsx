import { useState } from "react";
import { Search, TrendingUp, TrendingDown, Minus, Crown, Medal, Award } from "lucide-react";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

const players = [
  { pos: 1, name: "Carlos Mendoza", team: "Tigres FC", cat: "Élite A", elo: 1648, delta: 18 },
  { pos: 2, name: "Jorge Rivas", team: "Cóndores", cat: "Élite A", elo: 1612, delta: -8 },
  { pos: 3, name: "Diego Salinas", team: "Tigres FC", cat: "Élite A", elo: 1598, delta: 12 },
  { pos: 4, name: "Mateo Quispe", team: "Cóndores", cat: "Élite A", elo: 1572, delta: 0 },
  { pos: 5, name: "Andrés Vega", team: "Tigres FC", cat: "Élite B", elo: 1540, delta: 24 },
  { pos: 6, name: "Iván Torres", team: "Halcones", cat: "Élite A", elo: 1521, delta: -15 },
  { pos: 7, name: "Luis Pérez", team: "Águilas SC", cat: "Élite B", elo: 1498, delta: 9 },
  { pos: 8, name: "Rafael Soto", team: "Lobos AZ", cat: "Élite B", elo: 1476, delta: -4 },
  { pos: 9, name: "Felipe Ramos", team: "Pumas", cat: "Élite B", elo: 1452, delta: 7 },
  { pos: 10, name: "Sergio Núñez", team: "Jaguares", cat: "Amateur", elo: 1431, delta: 0 },
  { pos: 11, name: "Pedro Castro", team: "Cobras", cat: "Amateur", elo: 1418, delta: 11 },
  { pos: 12, name: "Manuel Ríos", team: "Búhos UNI", cat: "Amateur", elo: 1402, delta: -6 },
];

const categories = ["Todas", "Élite A", "Élite B", "Amateur"];

function PodiumCard({ p, place }: any) {
  const colors: any = {
    1: { bg: "from-orange-400 to-orange-600", icon: Crown, badge: "bg-orange-500" },
    2: { bg: "from-slate-400 to-slate-600", icon: Medal, badge: "bg-slate-500" },
    3: { bg: "from-amber-600 to-amber-800", icon: Award, badge: "bg-amber-700" },
  };
  const c = colors[place];
  const Icon = c.icon;
  return (
    <div className={`bg-gradient-to-br ${c.bg} rounded-2xl p-6 text-white relative overflow-hidden ${place === 1 ? "md:scale-105" : ""}`}>
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className={`${c.badge} w-12 h-12 rounded-xl flex items-center justify-center border-2 border-white/30`}>
            <Icon className="w-6 h-6" />
          </div>
          <div className="text-5xl opacity-30">#{place}</div>
        </div>
        <div className="text-xs uppercase tracking-widest opacity-80">{p.team} · {p.cat}</div>
        <div className="text-xl mt-1 mb-3">{p.name}</div>
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs opacity-80">ELO</div>
            <div className="text-3xl">{p.elo}</div>
          </div>
          <Badge className="bg-white/20 text-white border-0">
            {p.delta > 0 ? "+" : ""}{p.delta} pts
          </Badge>
        </div>
      </div>
    </div>
  );
}

export function Ranking() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("Todas");

  const filtered = players.filter((p) => {
    const matchQ = !q || p.name.toLowerCase().includes(q.toLowerCase()) || p.team.toLowerCase().includes(q.toLowerCase());
    const matchC = cat === "Todas" || p.cat === cat;
    return matchQ && matchC;
  });

  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="md:order-2"><PodiumCard p={players[0]} place={1} /></div>
        <div className="md:order-1"><PodiumCard p={players[1]} place={2} /></div>
        <div className="md:order-3"><PodiumCard p={players[2]} place={3} /></div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl">
        <div className="p-6 border-b border-slate-200 flex flex-wrap items-center gap-4 justify-between">
          <div>
            <h3 className="text-slate-900">Ranking ELO general</h3>
            <p className="text-sm text-slate-500">Clasificación oficial Mayo 2026</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar jugador o equipo..." className="pl-9" />
            </div>
            <Select value={cat} onValueChange={setCat}>
              <SelectTrigger className="w-44"><SelectValue /></SelectTrigger>
              <SelectContent>
                {categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
        </div>

        <table className="w-full">
          <thead className="bg-slate-50 text-slate-600 text-sm">
            <tr>
              <th className="text-left px-6 py-3 w-20">Pos</th>
              <th className="text-left px-6 py-3">Jugador</th>
              <th className="text-left px-6 py-3">Equipo</th>
              <th className="text-left px-6 py-3">Categoría</th>
              <th className="text-right px-6 py-3">ELO</th>
              <th className="text-right px-6 py-3">Variación</th>
              <th className="text-center px-6 py-3 w-24">Tendencia</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const Trend = p.delta > 0 ? TrendingUp : p.delta < 0 ? TrendingDown : Minus;
              const trendColor = p.delta > 0 ? "text-emerald-600 bg-emerald-50" : p.delta < 0 ? "text-red-600 bg-red-50" : "text-slate-500 bg-slate-100";
              return (
                <tr key={p.pos} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${p.pos <= 3 ? "bg-orange-500 text-white" : "bg-slate-100 text-slate-700"}`}>
                      {p.pos}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-slate-700 to-[#0a1628] text-white flex items-center justify-center text-sm">
                        {p.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                      </div>
                      <span className="text-slate-900">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{p.team}</td>
                  <td className="px-6 py-4">
                    <Badge className={`border-0 ${p.cat === "Élite A" ? "bg-orange-50 text-orange-700" : p.cat === "Élite B" ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-600"}`}>
                      {p.cat}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-right text-slate-900">{p.elo}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={p.delta > 0 ? "text-emerald-600" : p.delta < 0 ? "text-red-600" : "text-slate-500"}>
                      {p.delta > 0 ? "+" : ""}{p.delta}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${trendColor}`}>
                        <Trend className="w-4 h-4" />
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
