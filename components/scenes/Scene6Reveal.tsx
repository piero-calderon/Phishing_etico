"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, ChevronRight } from "lucide-react";
import { useSound } from "@/hooks/useSound";

/**
 * ESCENA 6 — Pantalla roja con la revelación dramática del ataque.
 */
export default function Scene6Reveal({ onContinue }: { onContinue: () => void }) {
  const [phase, setPhase] = useState(0);
  const { alarm } = useSound();

  useEffect(() => {
    alarm();
    const t1 = setTimeout(() => setPhase(1), 1600);
    const t2 = setTimeout(() => setPhase(2), 3200);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [alarm]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="crt-overlay relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-6"
    >
      {/* Fondo rojo pulsante */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br from-red-900 via-red-950 to-black"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ repeat: Infinity, duration: 2.4 }}
      />
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay" />

      {/* Destello inicial */}
      <motion.div
        className="absolute inset-0 bg-red-500"
        initial={{ opacity: 0.7 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8 }}
      />

      <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 120, damping: 10 }}
        >
          <AlertTriangle className="mb-6 h-16 w-16 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.6)] sm:h-20 sm:w-20" />
        </motion.div>

        <motion.h1
          data-text="ACABAS DE EXPERIMENTAR UN ATAQUE DE PHISHING"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 110, damping: 14 }}
          className="glitch text-3xl font-black uppercase leading-tight text-white sm:text-5xl"
        >
          ACABAS DE EXPERIMENTAR UN ATAQUE DE PHISHING
        </motion.h1>

        <div className="mt-10 space-y-3">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={phase >= 1 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-xl font-bold text-white sm:text-3xl"
          >
            No hackeamos el sistema.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={phase >= 2 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-2xl font-black text-red-200 glow-red sm:text-4xl"
          >
            Hackeamos a la persona.
          </motion.p>
        </div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={phase >= 2 ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
          onClick={onContinue}
          className="group mt-12 inline-flex items-center gap-2 rounded-lg border border-white/40 bg-white/10 px-7 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all hover:bg-white/20"
        >
          Entender cómo ocurrió
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </motion.button>
      </div>
    </motion.section>
  );
}
