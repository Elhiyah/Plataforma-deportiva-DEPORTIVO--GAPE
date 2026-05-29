import { Trophy, TrendingUp, Award, Calendar, MapPin } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const eloData = [
  { mes: "Nov", elo: 1420 }, { mes: "Dic", elo: 1465 }, { mes: "Ene", elo: 1510 },
  { mes: "Feb", elo: 1495 }, { mes: "Mar", elo: 1560 }, { mes: "Abr", elo: 1612 }, { mes: "May", elo: 1648 },
];

const champ = [
  { nombre: "Apertura 2026", pos: "1°", pj: 18, victorias: 14, derrotas: 4, elo: "+128" },
  { nombre: "Clausura 2025", pos: "3°", pj: 16, victorias: 11, derrotas: 5, elo: "+86" },
  { nombre: "Apertura 2025", pos: "2°", pj: 18, victorias: 13, derrotas: 5, elo: "+102" },
  { nombre: "Pretemporada 2025", pos: "5°", pj: 8, victorias: 4, derrotas: 4, elo: "+12" },
];

const timeline = [
  { fecha: "12 May 2026", res: "V", marcador: "3 - 1", rival: "Águilas SC", delta: "+18" },
  { fecha: "08 May 2026", res: "V", marcador: "3 - 0", rival: "Pumas", delta: "+22" },
  { fecha: "03 May 2026", res: "D", marcador: "1 - 3", rival: "Cóndores", delta: "-15" },
  { fecha: "27 Abr 2026", res: "V", marcador: "3 - 2", rival: "Lobos AZ", delta: "+12" },
  { fecha: "20 Abr 2026", res: "V", marcador: "3 - 1", rival: "Halcones", delta: "+16" },
];

export function PlayerHistory() {
  return (
    <div className="p-8 space-y-6">
      <div className="bg-gradient-to-br from-[#0a1628] via-slate-800 to-[#0a1628] rounded-2xl p-8 text-white relative overflow-hidden">
        <div className="absolute -right-20 -top-20 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="relative flex flex-col md:flex-row items-start gap-8">
          <div className="relative">
            <div className="w-32 h-32 rounded-2xl overflow-hidden border-4 border-orange-500">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=300&q=80"
                alt="Jugador"
                className="w-full h-full object-cover"
              />
            </div>
            <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-orange-500 text-white border-0 px-3">PRO</Badge>
          </div>

          <div className="flex-1">
            <div className="text-sm text-orange-400 uppercase tracking-widest mb-1">Capitán · Tigres FC</div>
            <h1 className="text-3xl mb-2">Carlos Mendoza Quispe</h1>
            <div className="flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Lima, Perú</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> Activo desde 2022</span>
              <span className="flex items-center gap-1.5"><Award className="w-4 h-4" /> 7 títulos</span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-xs text-slate-400 uppercase">Categoría</div>
                <div className="text-orange-400 mt-1">Élite A</div>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-xs text-slate-400 uppercase">ELO actual</div>
                <div className="text-2xl text-white mt-1">1648</div>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-xs text-slate-400 uppercase">Victorias</div>
                <div className="text-2xl text-emerald-400 mt-1">42</div>
              </div>
              <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                <div className="text-xs text-slate-400 uppercase">Derrotas</div>
                <div className="text-2xl text-red-400 mt-1">18</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-slate-900">Evolución del ELO</h3>
              <p className="text-sm text-slate-500">Últimos 7 meses</p>
            </div>
            <Badge className="bg-emerald-50 text-emerald-700 border-0"><TrendingUp className="w-3 h-3 mr-1" /> +228 pts</Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={eloData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="mes" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" domain={[1380, 1700]} />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0" }} />
              <Line type="monotone" dataKey="elo" stroke="#f97316" strokeWidth={3} dot={{ fill: "#f97316", r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-slate-900 mb-4">Estadísticas</h3>
          <div className="space-y-4">
            {[
              { label: "Win rate", value: "70%", bar: 70, color: "bg-emerald-500" },
              { label: "Sets ganados", value: "82%", bar: 82, color: "bg-orange-500" },
              { label: "MVPs ganados", value: "23", bar: 60, color: "bg-blue-600" },
              { label: "Asistencias", value: "94%", bar: 94, color: "bg-[#0a1628]" },
            ].map((s) => (
              <div key={s.label}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="text-slate-600">{s.label}</span>
                  <span className="text-slate-900">{s.value}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${s.color} rounded-full`} style={{ width: `${s.bar}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-xl">
          <div className="p-6 border-b border-slate-200">
            <h3 className="text-slate-900 flex items-center gap-2"><Trophy className="w-5 h-5 text-orange-500" /> Historial de campeonatos</h3>
          </div>
          <table className="w-full">
            <thead className="bg-slate-50 text-slate-600 text-sm">
              <tr>
                <th className="text-left px-6 py-3">Torneo</th>
                <th className="text-center px-4 py-3">Pos</th>
                <th className="text-center px-4 py-3">PJ</th>
                <th className="text-center px-4 py-3">V/D</th>
                <th className="text-right px-6 py-3">ELO</th>
              </tr>
            </thead>
            <tbody>
              {champ.map((c, i) => (
                <tr key={i} className="border-t border-slate-100">
                  <td className="px-6 py-3 text-slate-900">{c.nombre}</td>
                  <td className="px-4 py-3 text-center"><Badge className="bg-orange-50 text-orange-700 border-0">{c.pos}</Badge></td>
                  <td className="px-4 py-3 text-center text-slate-600">{c.pj}</td>
                  <td className="px-4 py-3 text-center text-slate-600">{c.victorias}/{c.derrotas}</td>
                  <td className="px-6 py-3 text-right text-emerald-600">{c.elo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-slate-900 mb-4">Línea de tiempo de partidos</h3>
          <div className="space-y-3">
            {timeline.map((t, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${t.res === "V" ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"}`}>
                  {t.res}
                </div>
                <div className="flex-1">
                  <div className="text-slate-900">vs {t.rival}</div>
                  <div className="text-xs text-slate-500">{t.fecha}</div>
                </div>
                <div className="text-right">
                  <div className="text-slate-900">{t.marcador}</div>
                  <div className={`text-xs ${t.delta.startsWith("+") ? "text-emerald-600" : "text-red-600"}`}>{t.delta} ELO</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
