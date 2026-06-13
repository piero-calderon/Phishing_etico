"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Terminal, ChevronRight } from "lucide-react";
import MatrixRain from "@/components/ui/MatrixRain";
import TerminalText from "@/components/ui/TerminalText";
import { useSound } from "@/hooks/useSound";

/**
 * ESCENA 1 — Pantalla negra, terminal, animación tecnológica.
 * Frase: "Todo comenzó con un simple correo."
 */
export default function Scene1Intro({ onContinue }: { onContinue: () => void }) {
  const [typed, setTyped] = useState(false);
  const { keystroke } = useSound();

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="crt-overlay relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-black px-4"
    >
      <MatrixRain opacity={0.18} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Ventana de terminal */}
        <div className="overflow-hidden rounded-xl border border-terminal-green/30 bg-black/80 shadow-[0_0_60px_rgba(34,255,136,0.15)] backdrop-blur-sm">
          <div className="flex items-center gap-2 border-b border-terminal-green/20 bg-terminal-green/5 px-4 py-2.5">
            <Terminal className="h-4 w-4 text-terminal-green" />
            <span className="font-mono text-xs text-terminal-green/80">
              root@hackeando-al-humano:~
            </span>
            <div className="ml-auto flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </div>
          </div>

          <div className="min-h-[260px] px-5 py-6">
            <TerminalText
              speed={26}
              lineDelay={420}
              onChar={keystroke}
              onDone={() => setTyped(true)}
              lines={[
                { prompt: "$", text: "init --module ingenieria-social", className: "text-terminal-green" },
                { text: "[ ok ] cargando vectores de ataque humano...", className: "text-zinc-500" },
                { text: "[ ok ] objetivo: el eslabón más débil — la confianza", className: "text-zinc-500" },
                { text: "", className: "text-zinc-500" },
                { text: "Todo comenzó con un simple correo.", className: "text-2xl sm:text-3xl font-bold text-white glow-green pt-2" },
              ]}
            />
          </div>
        </div>

        {/* Botón continuar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={typed ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <button
            onClick={onContinue}
            disabled={!typed}
            className="group inline-flex items-center gap-2 rounded-lg border border-terminal-green/40 bg-terminal-green/10 px-7 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-terminal-green transition-all hover:bg-terminal-green/20 hover:shadow-[0_0_24px_rgba(34,255,136,0.35)] disabled:opacity-0"
          >
            Continuar
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </motion.div>

        <p className="mt-10 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-zinc-700">
          Simulación educativa · Ingeniería en Ciberseguridad
        </p>
      </div>
    </motion.section>
  );
}
