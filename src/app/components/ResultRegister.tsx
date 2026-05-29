import { useState } from "react";
import { Save, Trophy, Star, Plus, Minus, Clock } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

const localPlayers = ["Carlos Mendoza", "Diego Salinas", "Luis Pérez", "Andrés Vega"];
const visitPlayers = ["Jorge Rivas", "Mateo Quispe", "Iván Torres", "Rafael Soto"];

const history = [
  { fecha: "12 Mar 2026", marcador: "3 - 2", ganador: "Tigres FC", torneo: "Apertura" },
  { fecha: "08 Feb 2026", marcador: "1 - 3", ganador: "Cóndores", torneo: "Apertura" },
  { fecha: "21 Nov 2025", marcador: "3 - 0", ganador: "Tigres FC", torneo: "Clausura 2025" },
  { fecha: "14 Oct 2025", marcador: "2 - 3", ganador: "Cóndores", torneo: "Clausura 2025" },
];

function TeamCard({ name, color, sets, onSet, mvp, onMvp, players, side }: any) {
  return (
    <div className={`rounded-xl border ${side === "local" ? "border-orange-200 bg-orange-50/30" : "border-slate-200 bg-slate-50/50"} p-6`}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <div className="text-xs text-slate-500 uppercase tracking-wider">{side === "local" ? "Local" : "Visitante"}</div>
          <div className="text-xl text-slate-900">{name}</div>
        </div>
        <div className={`w-14 h-14 rounded-xl ${color} flex items-center justify-center text-white text-xl`}>
          {name.split(" ").map((w: string) => w[0]).join("").slice(0, 2)}
        </div>
      </div>

      <div className="bg-white rounded-lg p-4 mb-5 border border-slate-200">
        <div className="text-xs text-slate-500 mb-2">Sets ganados</div>
        <div className="flex items-center justify-between">
          <Button size="sm" variant="outline" onClick={() => onSet(Math.max(0, sets - 1))} className="w-10 h-10 p-0">
            <Minus className="w-4 h-4" />
          </Button>
          <div className="text-5xl text-[#0a1628]">{sets}</div>
          <Button size="sm" onClick={() => onSet(Math.min(5, sets + 1))} className="w-10 h-10 p-0 bg-orange-500 hover:bg-orange-600">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div>
        <div className="text-xs text-slate-500 mb-2 uppercase tracking-wider">Jugadores · MVP</div>
        <div className="space-y-2">
          {players.map((p: string) => (
            <button
              key={p}
              onClick={() => onMvp(p)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg border transition ${
                mvp === p ? "bg-orange-500 text-white border-orange-500" : "bg-white border-slate-200 hover:border-orange-300"
              }`}
            >
              <span>{p}</span>
              {mvp === p ? <Star className="w-4 h-4 fill-white" /> : <Star className="w-4 h-4 text-slate-300" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResultRegister({ onBack }: { onBack: () => void }) {
  const [setsLocal, setSetsLocal] = useState(3);
  const [setsVisit, setSetsVisit] = useState(1);
  const [mvpLocal, setMvpLocal] = useState("Carlos Mendoza");
  const [mvpVisit, setMvpVisit] = useState("");

  return (
    <div className="p-8 space-y-6">
      <div className="bg-gradient-to-r from-[#0a1628] to-slate-800 rounded-xl p-6 text-white flex items-center justify-between">
        <div>
          <Badge className="bg-orange-500 text-white border-0 mb-2">Partido en curso · M-1004</Badge>
          <h2 className="text-2xl">Tigres FC <span className="text-orange-400">vs</span> Cóndores</h2>
          <div className="text-slate-300 text-sm flex items-center gap-2 mt-1">
            <Clock className="w-4 h-4" /> Hoy · 19:30 · Cancha 2 · Campeonato Apertura 2026
          </div>
        </div>
        <div className="text-center">
          <div className="text-xs text-slate-400 uppercase tracking-wider">Marcador</div>
          <div className="text-5xl">{setsLocal} - {setsVisit}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <TeamCard side="local" name="Tigres FC" color="bg-orange-500" sets={setsLocal} onSet={setSetsLocal} mvp={mvpLocal} onMvp={setMvpLocal} players={localPlayers} />
        <TeamCard side="visit" name="Cóndores" color="bg-[#0a1628]" sets={setsVisit} onSet={setSetsVisit} mvp={mvpVisit} onMvp={setMvpVisit} players={visitPlayers} />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-slate-900 flex items-center gap-2"><Trophy className="w-5 h-5 text-orange-500" /> Detalle del set</h3>
            <p className="text-sm text-slate-500">Resultado por set jugado</p>
          </div>
        </div>
        <div className="grid grid-cols-5 gap-3">
          {[
            [25, 22], [25, 18], [22, 25], [25, 20], [0, 0],
          ].map(([a, b], i) => (
            <div key={i} className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
              <div className="text-xs text-slate-500 mb-2">SET {i + 1}</div>
              <div className="text-xl text-slate-900">{a} - {b}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl">
        <div className="p-6 border-b border-slate-200">
          <h3 className="text-slate-900">Historial reciente del enfrentamiento</h3>
          <p className="text-sm text-slate-500">Tigres FC vs Cóndores</p>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 text-slate-600 text-sm">
            <tr>
              <th className="text-left px-6 py-3">Fecha</th>
              <th className="text-center px-6 py-3">Marcador</th>
              <th className="text-left px-6 py-3">Ganador</th>
              <th className="text-left px-6 py-3">Torneo</th>
            </tr>
          </thead>
          <tbody>
            {history.map((h, i) => (
              <tr key={i} className="border-t border-slate-100">
                <td className="px-6 py-3 text-slate-600">{h.fecha}</td>
                <td className="px-6 py-3 text-center"><span className="px-3 py-1 rounded bg-[#0a1628] text-white">{h.marcador}</span></td>
                <td className="px-6 py-3 text-slate-900">{h.ganador}</td>
                <td className="px-6 py-3 text-slate-600">{h.torneo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-end gap-3 sticky bottom-0 bg-white/80 backdrop-blur p-4 -mx-8 px-8 border-t border-slate-200">
        <Button variant="outline" onClick={onBack}>Cancelar</Button>
        <Button className="bg-orange-500 hover:bg-orange-600 gap-2"><Save className="w-4 h-4" /> Guardar resultado</Button>
      </div>
    </div>
  );
}
