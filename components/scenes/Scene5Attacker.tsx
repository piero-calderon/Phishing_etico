"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Skull,
  Wifi,
  Server,
  Globe,
  ChevronRight,
  Database,
  ShieldOff,
} from "lucide-react";
import MatrixRain from "@/components/ui/MatrixRain";
import PhoneFrame from "@/components/ui/PhoneFrame";
import { useSound } from "@/hooks/useSound";
import type { Credentials } from "@/lib/types";

/**
 * ESCENA 5 — "Centro de Operaciones del Atacante".
 * Aparece un celular con un correo: "Nuevo objetivo comprometido" que muestra
 * los MISMOS datos escritos por el usuario.
 *
 * Los valores provienen del prop `credentials` (estado de React). Se subraya
 * de forma explícita que NO hubo servidor, transmisión ni almacenamiento.
 */
export default function Scene5Attacker({
  credentials,
  onContinue,
}: {
  credentials: Credentials;
  onContinue: () => void;
}) {
  const [showMail, setShowMail] = useState(false);
  const { notification } = useSound();

  const username = credentials.username.trim() || "(campo vacío)";
  const password = credentials.password.trim() || "(campo vacío)";

  useEffect(() => {
    const t = setTimeout(() => {
      setShowMail(true);
      notification();
    }, 1400);
    return () => clearTimeout(t);
  }, [notification]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="crt-overlay relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-black px-4 py-10"
    >
      <MatrixRain color="#ef4444" opacity={0.12} />
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-red-950/30 via-transparent to-black" />

      {/* Encabezado del centro de operaciones */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mb-6 flex items-center gap-3"
      >
        <Skull className="h-6 w-6 text-red-500" />
        <h2 className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-red-400 glow-red sm:text-base">
          Centro de Operaciones del Atacante
        </h2>
      </motion.div>

      <div className="relative z-10 grid w-full max-w-5xl items-center gap-8 lg:grid-cols-[1fr_auto_1fr]">
        {/* Panel izquierdo: telemetría falsa */}
        <div className="hidden flex-col gap-3 lg:flex">
          <AttackPanel icon={Globe} label="ORIGEN" value="203.0.113.42 · TOR exit" />
          <AttackPanel icon={Server} label="C2 SERVER" value="darknode-7.onion" status />
          <AttackPanel icon={Wifi} label="INTERCEPCIÓN" value="MITM · canal abierto" status />
          <AttackPanel icon={Database} label="BOTÍN" value="1 credencial capturada" status />
        </div>

        {/* Celular del atacante con el correo */}
        <div className="flex justify-center">
          <PhoneFrame carrier="C2-LINK" time="03:17">
            <div className="relative h-full bg-gradient-to-b from-zinc-900 to-black">
              {showMail && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex flex-col"
                >
                  {/* Cabecera del correo del atacante */}
                  <div className="flex items-center gap-2 border-b border-red-900/40 bg-red-950/40 px-4 py-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600">
                      <Mail className="h-4 w-4 text-white" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-red-300">
                        Nuevo objetivo comprometido
                      </p>
                      <p className="truncate text-[10px] text-zinc-500">
                        loot@c2-darknode.onion
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 space-y-3 px-4 py-4 font-mono">
                    <p className="flex items-center gap-1.5 text-[11px] text-red-400">
                      <ShieldOff className="h-3.5 w-3.5" />
                      CREDENCIALES CAPTURADAS
                    </p>

                    <CapturedField label="Usuario" value={username} delay={0.2} />
                    <CapturedField label="Contraseña" value={password} delay={0.5} sensitive />

                    <div className="mt-2 rounded-md border border-red-900/40 bg-red-950/30 p-2.5">
                      <p className="text-[9px] leading-relaxed text-red-300/80">
                        <span className="font-bold">timestamp:</span> {new Date().toLocaleString("es-ES")}
                        <br />
                        <span className="font-bold">status:</span> ACCESS_GRANTED
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          </PhoneFrame>
        </div>

        {/* Panel derecho: explicación de seguridad */}
        <div className="flex flex-col gap-3">
          <AttackPanel icon={Globe} label="DESTINO" value="cuenta-bancaria · redes" className="lg:hidden" />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: showMail ? 1 : 0 }}
            transition={{ delay: 0.8 }}
            className="rounded-xl border border-emerald-500/30 bg-emerald-950/30 p-4 backdrop-blur-sm"
          >
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              ⚠ Esto es una simulación
            </p>
            <ul className="space-y-1.5 text-[11px] leading-relaxed text-emerald-100/80">
              <li>· Los datos mostrados provienen <b>solo de tu navegador</b>.</li>
              <li>· No existe ningún servidor.</li>
              <li>· No hubo transmisión de datos.</li>
              <li>· No hubo almacenamiento de ningún tipo.</li>
              <li>· Es una representación visual de lo que ocurriría en un ataque real.</li>
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Continuar */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: showMail ? 1 : 0 }}
        transition={{ delay: 1.2 }}
        onClick={onContinue}
        className="group relative z-10 mt-10 inline-flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-7 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-red-300 transition-all hover:bg-red-500/20 hover:shadow-[0_0_24px_rgba(239,68,68,0.35)]"
      >
        ¿Qué acaba de pasar?
        <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </motion.button>
    </motion.section>
  );
}

function AttackPanel({
  icon: Icon,
  label,
  value,
  status,
  className = "",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  status?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-3 rounded-lg border border-red-900/30 bg-zinc-950/60 px-3 py-2.5 backdrop-blur-sm ${className}`}
    >
      <Icon className="h-4 w-4 shrink-0 text-red-500" />
      <div className="min-w-0">
        <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
          {label}
        </p>
        <p className="truncate font-mono text-[11px] text-zinc-300">{value}</p>
      </div>
      {status && (
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
          className="ml-auto h-2 w-2 shrink-0 rounded-full bg-red-500"
        />
      )}
    </motion.div>
  );
}

function CapturedField({
  label,
  value,
  delay,
  sensitive,
}: {
  label: string;
  value: string;
  delay: number;
  sensitive?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="rounded-md border border-zinc-800 bg-black/60 px-3 py-2"
    >
      <p className="text-[9px] uppercase tracking-wider text-zinc-500">{label}</p>
      <p
        className={`break-all text-[13px] font-bold ${
          sensitive ? "text-red-400 glow-red" : "text-emerald-300"
        }`}
      >
        {value}
      </p>
    </motion.div>
  );
}
