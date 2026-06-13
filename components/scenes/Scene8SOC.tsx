"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Mail,
  Ban,
  Activity,
  ChevronRight,
  Globe2,
  Cpu,
} from "lucide-react";
import MatrixRain from "@/components/ui/MatrixRain";

/**
 * ESCENA 8 — Centro de Operaciones de Seguridad (SOC).
 * Dashboard "en vivo" con contadores animados y un feed de alertas que se
 * actualiza, para mostrar el lado defensivo y profesional de la carrera.
 * Todos los números son ficticios y se generan localmente.
 */
const STAT_DEFS = [
  { icon: Ban, label: "Ataques bloqueados", base: 18432, color: "text-emerald-400", glow: "shadow-emerald-500/20" },
  { icon: Mail, label: "Correos de phishing detectados", base: 7219, color: "text-cyan-400", glow: "shadow-cyan-500/20" },
  { icon: Activity, label: "Alertas analizadas", base: 41067, color: "text-amber-400", glow: "shadow-amber-500/20" },
  { icon: ShieldCheck, label: "Usuarios protegidos", base: 95214, color: "text-violet-400", glow: "shadow-violet-500/20" },
];

const ALERT_TEMPLATES = [
  { sev: "CRÍTICA", text: "Dominio falso bloqueado: micr0soft-login.net", color: "text-red-400", dot: "bg-red-500" },
  { sev: "ALTA", text: "Correo de phishing en cuarentena · adjunto malicioso", color: "text-orange-400", dot: "bg-orange-500" },
  { sev: "MEDIA", text: "Intento de inicio de sesión inusual mitigado", color: "text-amber-400", dot: "bg-amber-500" },
  { sev: "ALTA", text: "URL acortada marcada como sospechosa", color: "text-orange-400", dot: "bg-orange-500" },
  { sev: "INFO", text: "Campaña de concienciación enviada a 1.2k usuarios", color: "text-cyan-400", dot: "bg-cyan-500" },
  { sev: "CRÍTICA", text: "Credenciales filtradas detectadas · reset forzado", color: "text-red-400", dot: "bg-red-500" },
  { sev: "MEDIA", text: "MFA bloqueó acceso desde IP no reconocida", color: "text-amber-400", dot: "bg-amber-500" },
];

interface AlertItem {
  id: number;
  sev: string;
  text: string;
  color: string;
  dot: string;
  time: string;
}

export default function Scene8SOC({ onContinue }: { onContinue: () => void }) {
  const [stats, setStats] = useState(STAT_DEFS.map((s) => s.base));
  const [alerts, setAlerts] = useState<AlertItem[]>([]);

  // Incremento "en vivo" de los contadores.
  useEffect(() => {
    const id = setInterval(() => {
      setStats((prev) => prev.map((v) => v + Math.floor(Math.random() * 7) + 1));
    }, 800);
    return () => clearInterval(id);
  }, []);

  // Feed de alertas entrante.
  useEffect(() => {
    let counter = 0;
    const push = () => {
      const tpl = ALERT_TEMPLATES[Math.floor(Math.random() * ALERT_TEMPLATES.length)];
      const item: AlertItem = {
        id: counter++,
        ...tpl,
        time: new Date().toLocaleTimeString("es-ES"),
      };
      setAlerts((prev) => [item, ...prev].slice(0, 6));
    };
    push();
    push();
    const id = setInterval(push, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="crt-overlay relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-black px-4 py-12"
    >
      <MatrixRain color="#22d3ee" opacity={0.08} />
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 w-full max-w-5xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col items-center text-center"
        >
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              className="h-2.5 w-2.5 rounded-full bg-emerald-400"
            />
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyber-accent">
              SOC · En línea
            </p>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-white glow-cyan sm:text-4xl">
            Centro de Operaciones de Seguridad
          </h2>
          <p className="mt-2 text-sm text-zinc-400">
            El otro lado de la pantalla: aquí trabajan quienes te protegen.
          </p>
        </motion.div>

        {/* Estadísticas */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {STAT_DEFS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`rounded-xl border border-cyber-border bg-cyber-panel/80 p-4 shadow-lg ${s.glow} backdrop-blur-sm`}
              >
                <Icon className={`mb-2 h-5 w-5 ${s.color}`} />
                <p className={`font-mono text-xl font-bold tabular-nums sm:text-2xl ${s.color}`}>
                  {stats[i].toLocaleString("es-ES")}
                </p>
                <p className="mt-1 text-[11px] leading-tight text-zinc-400">
                  {s.label}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Feed de alertas + mapa */}
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          {/* Feed */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-xl border border-cyber-border bg-cyber-panel/80 p-4 backdrop-blur-sm"
          >
            <div className="mb-3 flex items-center gap-2 border-b border-cyber-border pb-2">
              <Activity className="h-4 w-4 text-cyber-accent" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Flujo de alertas en vivo
              </span>
            </div>
            <div className="space-y-2">
              <AnimatePresence initial={false}>
                {alerts.map((a) => (
                  <motion.div
                    key={a.id}
                    layout
                    initial={{ opacity: 0, x: -16, height: 0 }}
                    animate={{ opacity: 1, x: 0, height: "auto" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex items-center gap-2.5 rounded-md bg-black/40 px-3 py-2"
                  >
                    <span className={`h-2 w-2 shrink-0 rounded-full ${a.dot}`} />
                    <span className={`shrink-0 font-mono text-[9px] font-bold ${a.color}`}>
                      [{a.sev}]
                    </span>
                    <span className="min-w-0 flex-1 truncate text-[11px] text-zinc-300">
                      {a.text}
                    </span>
                    <span className="shrink-0 font-mono text-[9px] text-zinc-600">
                      {a.time}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Panel lateral: salud del sistema */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col gap-3 rounded-xl border border-cyber-border bg-cyber-panel/80 p-4 backdrop-blur-sm"
          >
            <div className="flex items-center gap-2 border-b border-cyber-border pb-2">
              <Globe2 className="h-4 w-4 text-cyber-accent" />
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300">
                Estado defensivo
              </span>
            </div>
            <HealthBar label="Firewall perimetral" value={98} />
            <HealthBar label="Filtrado anti-phishing" value={94} />
            <HealthBar label="Detección de anomalías" value={89} />
            <HealthBar label="Cobertura MFA" value={100} />
            <div className="mt-1 flex items-center gap-2 rounded-md bg-emerald-950/40 px-3 py-2">
              <Cpu className="h-4 w-4 text-emerald-400" />
              <span className="text-[11px] text-emerald-300">
                Todos los sistemas operativos · Amenaza contenida
              </span>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 flex justify-center"
        >
          <button
            onClick={onContinue}
            className="group inline-flex items-center gap-2 rounded-lg border border-cyber-accent/40 bg-cyber-accent/10 px-7 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-cyber-accent transition-all hover:bg-cyber-accent/20 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)]"
          >
            Continuar
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}

function HealthBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="text-[11px] text-zinc-400">{label}</span>
        <span className="font-mono text-[11px] font-semibold text-emerald-400">
          {value}%
        </span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-cyber-accent to-emerald-400"
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
