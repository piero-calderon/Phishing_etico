"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, User, Eye, EyeOff, ShieldCheck } from "lucide-react";
import type { Credentials } from "@/lib/types";

/**
 * ESCENA 3 — Página de inicio de sesión FICTICIA pero creíble.
 *
 * Los campos son completamente funcionales para escribir. Al pulsar el botón
 * NO se hace ninguna petición: los valores se entregan al componente padre
 * mediante onSubmit y se guardan únicamente en el estado de React.
 *
 * `noValidate` + `preventDefault` garantizan que el formulario jamás navega
 * ni envía datos a un endpoint.
 */
export default function Scene3Login({
  onSubmit,
}: {
  onSubmit: (creds: Credentials) => void;
}) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Nunca recarga ni envía a un servidor.
    onSubmit({ username, password });
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-100 to-slate-300 px-4 py-10"
    >
      {/* Aviso flotante: es una página falsa de demostración */}
      <div className="absolute left-1/2 top-4 z-20 -translate-x-1/2 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-amber-700 shadow-sm">
        Página ficticia · Demostración · No introduzcas datos reales
      </div>

      <motion.div
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 90, damping: 16 }}
        className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl shadow-slate-400/40 ring-1 ring-slate-200"
      >
        {/* Encabezado de marca genérica */}
        <div className="flex flex-col items-center gap-3 bg-gradient-to-b from-slate-50 to-white px-8 pb-2 pt-8">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-600/30">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <h1 className="text-lg font-bold text-slate-800">Verifica tu identidad</h1>
          <p className="text-center text-[12px] leading-snug text-slate-500">
            Inicia sesión para confirmar que eres tú y mantener tu cuenta segura.
          </p>
        </div>

        <form noValidate onSubmit={handleSubmit} className="space-y-4 px-8 pb-8 pt-5">
          {/* Usuario o correo */}
          <label className="block">
            <span className="mb-1.5 block text-[12px] font-medium text-slate-600">
              Usuario o correo
            </span>
            <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 transition-colors focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20">
              <User className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="tucorreo@ejemplo.com"
                autoComplete="off"
                className="w-full bg-transparent py-3 text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
            </div>
          </label>

          {/* Contraseña */}
          <label className="block">
            <span className="mb-1.5 block text-[12px] font-medium text-slate-600">
              Contraseña
            </span>
            <div className="flex items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-3 transition-colors focus-within:border-blue-500 focus-within:bg-white focus-within:ring-2 focus-within:ring-blue-500/20">
              <Lock className="h-4 w-4 shrink-0 text-slate-400" />
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="off"
                className="w-full bg-transparent py-3 text-[14px] text-slate-800 placeholder:text-slate-400 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                className="shrink-0 text-slate-400 transition-colors hover:text-slate-600"
                aria-label={showPw ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </label>

          <div className="flex items-center justify-between text-[12px]">
            <label className="flex items-center gap-1.5 text-slate-500">
              <input type="checkbox" className="accent-blue-600" /> Recordarme
            </label>
            <span className="font-medium text-blue-600">¿Olvidaste tu contraseña?</span>
          </div>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 py-3 text-[14px] font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:bg-blue-700 active:scale-[0.99]"
          >
            Iniciar sesión
          </button>

          <p className="text-center text-[11px] text-slate-400">
            Protegido por verificación de seguridad estándar
          </p>
        </form>
      </motion.div>

      <p className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 text-center font-mono text-xs text-slate-500 sm:block">
        Puedes escribir cualquier cosa — nada se envía. Solo queda en la memoria de tu navegador.
      </p>
    </motion.section>
  );
}
