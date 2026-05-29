import { Bell, Search } from "lucide-react";
import { Input } from "./ui/input";

export function Topbar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 flex items-center justify-between sticky top-0 z-10">
      <div>
        <h1 className="text-slate-900 text-xl">{title}</h1>
        {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-4">
        <div className="relative w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <Input placeholder="Buscar jugadores, equipos..." className="pl-9 bg-slate-50 border-slate-200" />
        </div>
        <button className="relative w-10 h-10 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center">
          <Bell className="w-5 h-5 text-slate-600" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-orange-500 rounded-full" />
        </button>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0a1628] to-slate-700 flex items-center justify-center text-white">
          AD
        </div>
      </div>
    </header>
  );
}
