"use client";

import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

/**
 * Distintivo persistente que recuerda al espectador que esto es una
 * SIMULACIÓN EDUCATIVA y que ningún dato sale del navegador.
 */
export default function SafetyBadge() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="pointer-events-none fixed bottom-3 left-1/2 z-[60] flex -translate-x-1/2 items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/60 px-3 py-1.5 text-[10px] font-medium tracking-wide text-emerald-300 backdrop-blur-sm sm:text-xs"
    >
      <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
      <span>
        SIMULACIÓN EDUCATIVA · Sin servidores · Sin envío de datos · Solo en tu
        navegador
      </span>
    </motion.div>
  );
}
