import { useEffect, useState } from "react";
import { Activity, Server, Zap, Users, CheckCircle2, AlertTriangle, XCircle, Cpu, Database, HardDrive } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, BarChart, Bar } from "recharts";
import { Badge } from "./ui/badge";

function useLive<T>(initial: T[], gen: () => T, max = 20, ms = 1500): T[] {
  const [data, setData] = useState<T[]>(initial);
  useEffect(() => {
    const id = setInterval(() => {
      setData((d) => [...d.slice(-max + 1), gen()]);
    }, ms);
    return () => clearInterval(id);
  }, []);
  return data;
}

export function Monitoring() {
  const seed = Array.from({ length: 12 }).map((_, i) => ({
    t: `${i}s`,
    rps: 120 + Math.round(Math.random() * 80),
    rt: 80 + Math.round(Math.random() * 60),
    users: 200 + Math.round(Math.random() * 150),
  }));
  let counter = seed.length;
  const live = useLive(seed, () => ({
    t: `${counter++}s`,
    rps: 120 + Math.round(Math.random() * 80),
    rt: 80 + Math.round(Math.random() * 60),
    users: 200 + Math.round(Math.random() * 150),
  }));

  const last = live[live.length - 1];

  const endpoints = [
    { path: "/api/matches", calls: 18420, avg: 92, p95: 210, status: "ok" },
    { path: "/api/results", calls: 9842, avg: 148, p95: 380, status: "warn" },
    { path: "/api/ranking/elo", calls: 24102, avg: 64, p95: 142, status: "ok" },
    { path: "/api/players/:id", calls: 7321, avg: 78, p95: 198, status: "ok" },
    { path: "/api/auth/login", calls: 2104, avg: 312, p95: 720, status: "error" },
  ];

  const statusBadge = (s: string) => {
    if (s === "ok") return <Badge className="bg-emerald-50 text-emerald-700 border-0"><CheckCircle2 className="w-3 h-3 mr-1" /> OK</Badge>;
    if (s === "warn") return <Badge className="bg-amber-50 text-amber-700 border-0"><AlertTriangle className="w-3 h-3 mr-1" /> Lento</Badge>;
    return <Badge className="bg-red-50 text-red-700 border-0"><XCircle className="w-3 h-3 mr-1" /> Crítico</Badge>;
  };

  return (
    <div className="p-8 space-y-6 bg-slate-100 min-h-full">
      {/* Status banner */}
      <div className="bg-[#0a1628] text-white rounded-xl p-5 flex items-center justify-between border-l-4 border-emerald-500">
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <div className="absolute inset-0 w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
          </div>
          <div>
            <div className="text-emerald-400">Sistema operativo</div>
            <div className="text-sm text-slate-400">Jenkins build #2412 · JMeter test plan: agape-load-v3.jmx</div>
          </div>
        </div>
        <div className="flex items-center gap-6 text-sm">
          <div><span className="text-slate-400">Uptime: </span><span className="text-white">99.98%</span></div>
          <div><span className="text-slate-400">Última build: </span><span className="text-white">hace 4 min</span></div>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { icon: Users, label: "Usuarios concurrentes", value: last.users, unit: "", color: "border-emerald-500", iconBg: "bg-emerald-500", trend: "Estable" },
          { icon: Zap, label: "Requests por segundo", value: last.rps, unit: "req/s", color: "border-orange-500", iconBg: "bg-orange-500", trend: "+12%" },
          { icon: Activity, label: "Tiempo de respuesta", value: last.rt, unit: "ms", color: "border-blue-500", iconBg: "bg-blue-500", trend: "p95: 198ms" },
          { icon: Server, label: "Estado del servidor", value: "ONLINE", unit: "", color: "border-emerald-500", iconBg: "bg-emerald-500", trend: "Todos los nodos" },
        ].map((m, i) => {
          const Icon = m.icon;
          return (
            <div key={i} className={`bg-white rounded-xl p-5 border-l-4 ${m.color} shadow-sm`}>
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${m.iconBg} flex items-center justify-center text-white`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs text-slate-500">{m.trend}</span>
              </div>
              <div className="text-2xl text-slate-900">{m.value} <span className="text-sm text-slate-500">{m.unit}</span></div>
              <div className="text-sm text-slate-500">{m.label}</div>
            </div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-slate-900">Throughput en tiempo real</h3>
              <p className="text-sm text-slate-500">Requests por segundo</p>
            </div>
            <Badge className="bg-orange-50 text-orange-700 border-0">LIVE</Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <LineChart data={live}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="t" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0" }} />
              <Line type="monotone" dataKey="rps" stroke="#f97316" strokeWidth={2.5} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 border border-slate-200">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-slate-900">Tiempo de respuesta</h3>
              <p className="text-sm text-slate-500">Latencia promedio (ms)</p>
            </div>
            <Badge className="bg-blue-50 text-blue-700 border-0">LIVE</Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={live}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis dataKey="t" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #e2e8f0" }} />
              <Bar dataKey="rt" fill="#3b82f6" radius={[4, 4, 0, 0]} isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Resources */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { icon: Cpu, label: "CPU", value: 64, color: "bg-emerald-500", status: "Normal" },
          { icon: HardDrive, label: "Memoria RAM", value: 78, color: "bg-amber-500", status: "Atención" },
          { icon: Database, label: "Base de datos", value: 42, color: "bg-emerald-500", status: "Óptimo" },
        ].map((r, i) => {
          const Icon = r.icon;
          return (
            <div key={i} className="bg-white rounded-xl p-6 border border-slate-200">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-slate-700" />
                  </div>
                  <div>
                    <div className="text-slate-900">{r.label}</div>
                    <div className="text-xs text-slate-500">{r.status}</div>
                  </div>
                </div>
                <div className="text-2xl text-slate-900">{r.value}%</div>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full ${r.color} rounded-full transition-all`} style={{ width: `${r.value}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Endpoints table */}
      <div className="bg-white rounded-xl border border-slate-200">
        <div className="p-6 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-slate-900">Endpoints monitoreados</h3>
            <p className="text-sm text-slate-500">Resultados de la última corrida JMeter</p>
          </div>
          <Badge className="bg-[#0a1628] text-white border-0">Plan: agape-load-v3</Badge>
        </div>
        <table className="w-full">
          <thead className="bg-slate-50 text-slate-600 text-sm">
            <tr>
              <th className="text-left px-6 py-3">Endpoint</th>
              <th className="text-right px-6 py-3">Llamadas</th>
              <th className="text-right px-6 py-3">Avg (ms)</th>
              <th className="text-right px-6 py-3">P95 (ms)</th>
              <th className="text-center px-6 py-3">Estado</th>
            </tr>
          </thead>
          <tbody>
            {endpoints.map((e) => (
              <tr key={e.path} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="px-6 py-3 font-mono text-sm text-slate-900">{e.path}</td>
                <td className="px-6 py-3 text-right text-slate-700">{e.calls.toLocaleString()}</td>
                <td className="px-6 py-3 text-right text-slate-700">{e.avg}</td>
                <td className="px-6 py-3 text-right text-slate-700">{e.p95}</td>
                <td className="px-6 py-3 text-center">{statusBadge(e.status)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
