import { useState } from "react";
import { Volleyball, Lock, User, ArrowRight } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Login({ onLogin }: { onLogin: () => void }) {
  const [user, setUser] = useState("admin");
  const [pass, setPass] = useState("admin123");

  return (
    <div className="min-h-screen flex">
      {/* Left visual */}
      <div className="hidden lg:flex flex-1 relative overflow-hidden bg-[#0a1628]">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=1200&q=80"
          alt="Wallyball court"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628]/90 via-[#0a1628]/70 to-orange-900/40" />
        <div className="relative z-10 flex flex-col justify-between p-12 text-white">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
              <Volleyball className="w-7 h-7" />
            </div>
            <div>
              <div className="tracking-wide">DEPORTIVO</div>
              <div className="text-orange-400 tracking-widest">ÁGAPE</div>
            </div>
          </div>
          <div className="space-y-4 max-w-md">
            <h2 className="text-4xl leading-tight">
              Sistema oficial de campeonatos <span className="text-orange-400">Wallyball</span>
            </h2>
            <p className="text-slate-300">
              Gestiona partidos, calcula ranking ELO y monitorea el rendimiento competitivo de tu liga deportiva.
            </p>
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div>
                <div className="text-3xl text-orange-400">128</div>
                <div className="text-sm text-slate-400">Jugadores</div>
              </div>
              <div>
                <div className="text-3xl text-orange-400">24</div>
                <div className="text-sm text-slate-400">Equipos</div>
              </div>
              <div>
                <div className="text-3xl text-orange-400">312</div>
                <div className="text-sm text-slate-400">Partidos</div>
              </div>
            </div>
          </div>
          <div className="text-xs text-slate-400">© 2026 Deportivo Ágape — Todos los derechos reservados</div>
        </div>
      </div>

      {/* Right form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-12 h-12 rounded-xl bg-orange-500 flex items-center justify-center">
              <Volleyball className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="text-[#0a1628] tracking-wide">DEPORTIVO</div>
              <div className="text-orange-500 tracking-widest text-sm">ÁGAPE</div>
            </div>
          </div>
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-200">
            <h1 className="text-2xl text-slate-900 mb-1">Bienvenido de nuevo</h1>
            <p className="text-slate-500 mb-8">Inicia sesión para gestionar tu liga</p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onLogin();
              }}
              className="space-y-5"
            >
              <div>
                <label className="block text-sm text-slate-700 mb-2">Usuario</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={user}
                    onChange={(e) => setUser(e.target.value)}
                    placeholder="admin@agape.pe"
                    className="pl-9 h-11 bg-slate-50"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-700 mb-2">Contraseña</label>
                <div className="relative">
                  <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                  <Input
                    value={pass}
                    onChange={(e) => setPass(e.target.value)}
                    type="password"
                    placeholder="••••••••"
                    className="pl-9 h-11 bg-slate-50"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 text-slate-600">
                  <input type="checkbox" defaultChecked className="rounded border-slate-300" />
                  Recordarme
                </label>
                <a href="#" className="text-orange-600 hover:text-orange-700">¿Olvidaste tu contraseña?</a>
              </div>

              <Button
                type="submit"
                className="w-full h-11 bg-orange-500 hover:bg-orange-600 text-white"
              >
                Iniciar sesión <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-200 text-center text-sm text-slate-500">
              Sistema interno · v1.0.0 · Build 2026.05
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
