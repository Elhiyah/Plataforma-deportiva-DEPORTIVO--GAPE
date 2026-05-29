import { useState } from "react";
import { Login } from "./components/Login";
import { Sidebar, type Screen } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { Dashboard } from "./components/Dashboard";
import { Matches } from "./components/Matches";
import { ResultRegister } from "./components/ResultRegister";
import { PlayerHistory } from "./components/PlayerHistory";
import { Ranking } from "./components/Ranking";
import { Monitoring } from "./components/Monitoring";

const TITLES: Record<Screen, { title: string; subtitle: string }> = {
  dashboard: { title: "Dashboard general", subtitle: "Resumen de la liga · Mayo 2026" },
  matches: { title: "Gestión de partidos", subtitle: "Programa, edita y registra resultados" },
  result: { title: "Registro de resultado", subtitle: "Captura el marcador y MVP del partido" },
  player: { title: "Historial del jugador", subtitle: "Trayectoria y evolución ELO" },
  ranking: { title: "Ranking ELO", subtitle: "Clasificación oficial de jugadores" },
  monitor: { title: "Monitoreo del sistema", subtitle: "Métricas en vivo · Jenkins + JMeter" },
};

export default function App() {
  const [logged, setLogged] = useState(false);
  const [screen, setScreen] = useState<Screen>("dashboard");

  if (!logged) return <Login onLogin={() => setLogged(true)} />;

  const { title, subtitle } = TITLES[screen];

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <Sidebar current={screen} onNavigate={setScreen} onLogout={() => setLogged(false)} />
      <main className="flex-1 min-w-0">
        <Topbar title={title} subtitle={subtitle} />
        {screen === "dashboard" && <Dashboard onNavigate={setScreen} />}
        {screen === "matches" && <Matches onRegister={() => setScreen("result")} />}
        {screen === "result" && <ResultRegister onBack={() => setScreen("matches")} />}
        {screen === "player" && <PlayerHistory />}
        {screen === "ranking" && <Ranking />}
        {screen === "monitor" && <Monitoring />}
      </main>
    </div>
  );
}
