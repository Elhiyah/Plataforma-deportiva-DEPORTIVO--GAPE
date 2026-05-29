import { LayoutDashboard, Trophy, Users, BarChart3, History, Activity, Calendar, LogOut, Volleyball } from "lucide-react";

export type Screen = "dashboard" | "matches" | "result" | "player" | "ranking" | "monitor";

const items: { id: Screen; label: string; icon: any }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "matches", label: "Gestión de Partidos", icon: Calendar },
  { id: "result", label: "Registro de Resultado", icon: Trophy },
  { id: "player", label: "Historial de Jugador", icon: History },
  { id: "ranking", label: "Ranking ELO", icon: BarChart3 },
  { id: "monitor", label: "Monitoreo Sistema", icon: Activity },
];

export function Sidebar({ current, onNavigate, onLogout }: { current: Screen; onNavigate: (s: Screen) => void; onLogout: () => void }) {
  return (
    <aside className="w-64 bg-[#0a1628] text-slate-200 flex flex-col h-screen sticky top-0 border-r border-slate-800">
      <div className="p-6 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center">
          <Volleyball className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="text-white tracking-wide">DEPORTIVO</div>
          <div className="text-orange-500 tracking-widest text-sm">ÁGAPE</div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {items.map((it) => {
          const Icon = it.icon;
          const active = current === it.id;
          return (
            <button
              key={it.id}
              onClick={() => onNavigate(it.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors text-left ${
                active
                  ? "bg-orange-500 text-white"
                  : "text-slate-300 hover:bg-slate-800/60 hover:text-white"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{it.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-2 py-2 mb-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white">
            AD
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-white truncate">Admin Liga</div>
            <div className="text-xs text-slate-400 truncate">admin@agape.pe</div>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 rounded-lg text-slate-300 hover:bg-slate-800/60 hover:text-white transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span>Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
}
