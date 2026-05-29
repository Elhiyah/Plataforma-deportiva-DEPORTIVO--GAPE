import { Trophy, Calendar, Users, Shield, TrendingUp, Plus, ArrowUpRight, BarChart3 } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

const activity = [
  { day: "Lun", partidos: 4 }, { day: "Mar", partidos: 7 }, { day: "Mié", partidos: 5 },
  { day: "Jue", partidos: 9 }, { day: "Vie", partidos: 12 }, { day: "Sáb", partidos: 18 }, { day: "Dom", partidos: 14 },
];

const recent = [
  { local: "Tigres FC", visitante: "Águilas SC", marcador: "3 - 1", fecha: "13 May", estado: "Finalizado" },
  { local: "Lobos AZ", visitante: "Cóndores", marcador: "2 - 3", fecha: "13 May", estado: "Finalizado" },
  { local: "Halcones", visitante: "Pumas", marcador: "3 - 0", fecha: "12 May", estado: "Finalizado" },
  { local: "Toros Negros", visitante: "Jaguares", marcador: "1 - 3", fecha: "12 May", estado: "Finalizado" },
];

function MetricCard({ icon: Icon, label, value, delta, color }: any) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-11 h-11 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <Badge className="bg-emerald-50 text-emerald-700 border-0">
          <TrendingUp className="w-3 h-3 mr-1" /> {delta}
        </Badge>
      </div>
      <div className="text-3xl text-slate-900 mb-1">{value}</div>
      <div className="text-sm text-slate-500">{label}</div>
    </div>
  );
}

export function Dashboard({ onNavigate }: { onNavigate: (s: any) => void }) {
  return (
    <div className="p-8 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <MetricCard icon={Trophy} label="Campeonatos activos" value="6" delta="+2" color="bg-orange-500" />
        <MetricCard icon={Calendar} label="Partidos jugados" value="312" delta="+18" color="bg-[#0a1628]" />
        <MetricCard icon={Users} label="Jugadores registrados" value="128" delta="+12" color="bg-blue-600" />
        <MetricCard icon={Shield} label="Equipos registrados" value="24" delta="+3" color="bg-slate-700" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-slate-900">Actividad de partidos</h3>
              <p className="text-sm text-slate-500">Últimos 7 días</p>
            </div>
            <Badge className="bg-orange-50 text-orange-700 border-0">Semana actual</Badge>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={activity}>
              <defs>
                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f97316" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="day" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0" }} />
              <Area type="monotone" dataKey="partidos" stroke="#f97316" strokeWidth={2.5} fill="url(#g1)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-[#0a1628] text-white rounded-xl p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3>Accesos rápidos</h3>
            <BarChart3 className="w-5 h-5 text-orange-400" />
          </div>
          <div className="space-y-3 flex-1">
            <Button onClick={() => onNavigate("matches")} className="w-full justify-between bg-orange-500 hover:bg-orange-600">
              <span className="flex items-center gap-2"><Plus className="w-4 h-4" /> Nuevo partido</span>
              <ArrowUpRight className="w-4 h-4" />
            </Button>
            <Button onClick={() => onNavigate("result")} variant="outline" className="w-full justify-between bg-white/5 hover:bg-white/10 text-white border-white/20">
              <span>Registrar resultado</span> <ArrowUpRight className="w-4 h-4" />
            </Button>
            <Button onClick={() => onNavigate("ranking")} variant="outline" className="w-full justify-between bg-white/5 hover:bg-white/10 text-white border-white/20">
              <span>Ver ranking ELO</span> <ArrowUpRight className="w-4 h-4" />
            </Button>
            <Button onClick={() => onNavigate("monitor")} variant="outline" className="w-full justify-between bg-white/5 hover:bg-white/10 text-white border-white/20">
              <span>Monitoreo del sistema</span> <ArrowUpRight className="w-4 h-4" />
            </Button>
          </div>
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="text-xs text-slate-400 mb-1">Próximo partido</div>
            <div className="text-orange-400">Tigres FC vs Cóndores</div>
            <div className="text-sm text-slate-300">Hoy · 19:30 · Cancha 2</div>
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-slate-900">Últimos resultados</h3>
            <p className="text-sm text-slate-500">Partidos finalizados recientemente</p>
          </div>
          <Button variant="ghost" onClick={() => onNavigate("matches")} className="text-orange-600">
            Ver todos <ArrowUpRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50 text-slate-600 text-sm">
              <tr>
                <th className="text-left px-6 py-3">Local</th>
                <th className="text-center px-6 py-3">Marcador</th>
                <th className="text-left px-6 py-3">Visitante</th>
                <th className="text-left px-6 py-3">Fecha</th>
                <th className="text-left px-6 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((r, i) => (
                <tr key={i} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-6 py-4 text-slate-900">{r.local}</td>
                  <td className="px-6 py-4 text-center">
                    <span className="inline-block px-3 py-1 rounded-md bg-[#0a1628] text-white">{r.marcador}</span>
                  </td>
                  <td className="px-6 py-4 text-slate-900">{r.visitante}</td>
                  <td className="px-6 py-4 text-slate-500">{r.fecha}</td>
                  <td className="px-6 py-4">
                    <Badge className="bg-emerald-50 text-emerald-700 border-0">{r.estado}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
