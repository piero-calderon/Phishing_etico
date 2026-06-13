"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Loader2, ShieldCheck } from "lucide-react";

/**
 * ESCENA 4 — "Validando identidad..." con barra de progreso (~3s).
 * Es puramente visual; no realiza ninguna validación real ni petición.
 */
const STEPS = [
  "Conectando con el servidor de verificación...",
  "Comprobando credenciales...",
  "Analizando ubicación del dispositivo...",
  "Confirmando identidad...",
];

export default function Scene4Loading({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const start = Date.now();
    const duration = 3000;
    let raf = 0;

    const tick = () => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      setStepIdx(Math.min(STEPS.length - 1, Math.floor((pct / 100) * STEPS.length)));
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(onComplete, 450);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="crt-overlay relative flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 to-black px-6"
    >
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-30" />

      {/* Anillo de carga */}
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative mb-8 flex h-24 w-24 items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-cyber-accent/20"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
          <Loader2 className="h-10 w-10 animate-spin text-cyber-accent" />
          <ShieldCheck className="absolute h-5 w-5 text-cyber-accent" />
        </div>

        <h2 className="mb-2 text-center text-xl font-semibold text-white glow-cyan sm:text-2xl">
          Validando identidad...
        </h2>

        <motion.p
          key={stepIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 h-5 text-center font-mono text-xs text-zinc-400 sm:text-sm"
        >
          {STEPS[stepIdx]}
        </motion.p>

        {/* Barra de progreso */}
        <div className="w-72 max-w-[80vw]">
          <div className="h-1.5 overflow-hidden rounded-full bg-zinc-800">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-cyber-accent to-emerald-400"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-zinc-500">
            <span>SECURE_CHANNEL</span>
            <span>{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      <p className="absolute bottom-16 left-1/2 -translate-x-1/2 font-mono text-[10px] uppercase tracking-widest text-zinc-700">
        Simulación · No se está validando nada realmente
      </p>
    </motion.section>
  );
}
