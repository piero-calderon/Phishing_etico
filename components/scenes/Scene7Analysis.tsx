"use client";

import { motion } from "framer-motion";
import {
  HeartHandshake,
  Timer,
  Ghost,
  BadgeCheck,
  ChevronRight,
} from "lucide-react";

/**
 * ESCENA 7 — Análisis visual de las técnicas de ingeniería social usadas:
 * Confianza explotada, Urgencia, Miedo y Autoridad.
 */
const TECHNIQUES = [
  {
    icon: HeartHandshake,
    title: "Confianza explotada",
    color: "from-emerald-500/20 to-emerald-500/5",
    ring: "border-emerald-500/40",
    accent: "text-emerald-400",
    where: 'El correo imitaba a un "Equipo de Seguridad" y una marca creíble.',
    how: "El atacante se apoya en una entidad que ya respetas para que bajes la guardia.",
  },
  {
    icon: Timer,
    title: "Urgencia",
    color: "from-amber-500/20 to-amber-500/5",
    ring: "border-amber-500/40",
    accent: "text-amber-400",
    where: '"Acción requerida en las próximas 24 horas."',
    how: "El reloj te empuja a actuar rápido y sin pensar ni verificar.",
  },
  {
    icon: Ghost,
    title: "Miedo",
    color: "from-red-500/20 to-red-500/5",
    ring: "border-red-500/40",
    accent: "text-red-400",
    where: '"Para evitar la suspensión temporal de tu cuenta..."',
    how: "La amenaza de perder algo activa una reacción emocional, no racional.",
  },
  {
    icon: BadgeCheck,
    title: "Autoridad",
    color: "from-cyan-500/20 to-cyan-500/5",
    ring: "border-cyan-500/40",
    accent: "text-cyan-400",
    where: "Logos, tono formal y un remitente que aparenta ser oficial.",
    how: "Obedecemos con más facilidad a quien percibimos como figura de poder.",
  },
];

export default function Scene7Analysis({ onContinue }: { onContinue: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 to-black px-5 py-14"
    >
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative z-10 w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-3 text-center"
        >
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-cyber-accent">
            Anatomía del ataque
          </p>
          <h2 className="mt-2 text-2xl font-bold text-white sm:text-4xl">
            Cómo manipularon tu mente
          </h2>
          <p className="mt-3 text-sm text-zinc-400">
            Ninguna vulnerabilidad técnica fue necesaria. Solo cuatro palancas psicológicas.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {TECHNIQUES.map((t, i) => {
            const Icon = t.icon;
            return (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.15 }}
                className={`rounded-2xl border ${t.ring} bg-gradient-to-br ${t.color} p-5 backdrop-blur-sm`}
              >
                <div className="flex items-center gap-3">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-black/40 ${t.accent}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{t.title}</h3>
                </div>
                <div className="mt-4 space-y-2.5">
                  <p className="text-[13px] leading-relaxed text-zinc-200">
                    <span className={`font-semibold ${t.accent}`}>Dónde apareció: </span>
                    {t.where}
                  </p>
                  <p className="text-[13px] leading-relaxed text-zinc-400">
                    <span className={`font-semibold ${t.accent}`}>Por qué funciona: </span>
                    {t.how}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className="mt-10 flex justify-center"
        >
          <button
            onClick={onContinue}
            className="group inline-flex items-center gap-2 rounded-lg border border-cyber-accent/40 bg-cyber-accent/10 px-7 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-cyber-accent transition-all hover:bg-cyber-accent/20 hover:shadow-[0_0_24px_rgba(34,211,238,0.35)]"
          >
            Ver cómo se defiende
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
