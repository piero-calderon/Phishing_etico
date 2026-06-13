"use client";

import { motion } from "framer-motion";
import { ShieldCheck, RotateCcw, Sparkles } from "lucide-react";
import MatrixRain from "@/components/ui/MatrixRain";

/**
 * ESCENA FINAL — Cierre y llamada a la acción hacia la carrera.
 */
export default function SceneFinal({ onRestart }: { onRestart: () => void }) {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-black via-slate-950 to-black px-6 py-16"
    >
      <MatrixRain color="#22ff88" opacity={0.1} />
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-20" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />

      <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 110, damping: 12 }}
          className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-emerald-500/40 bg-emerald-500/10 shadow-[0_0_40px_rgba(34,255,136,0.3)]"
        >
          <ShieldCheck className="h-10 w-10 text-emerald-400" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-2xl font-bold text-white sm:text-4xl"
        >
          Los atacantes buscan personas.
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-3 text-2xl font-black text-emerald-400 glow-green sm:text-4xl"
        >
          Los profesionales de ciberseguridad las protegen.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1 }}
          className="mt-8 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base"
        >
          Hoy fuiste el objetivo. Mañana puedes ser quien detecta, analiza y
          detiene estos ataques. La ingeniería en ciberseguridad no va de máquinas:
          va de proteger a las personas que están detrás de ellas.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="mt-12 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-emerald-500 to-cyan-500 px-8 py-3.5 text-sm font-bold uppercase tracking-wider text-black shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-transform hover:scale-[1.03]"
          >
            <Sparkles className="h-4 w-4" />
            Explorar el mundo de la ciberseguridad
          </a>

          <button
            onClick={onRestart}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/60 px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-wider text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
            Repetir experiencia
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
          className="mt-14 font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-700"
        >
          HACKEANDO AL HUMANO · Simulación educativa · Ingeniería en Ciberseguridad
        </motion.p>
      </div>
    </motion.section>
  );
}
