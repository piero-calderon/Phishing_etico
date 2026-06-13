"use client";

import { motion } from "framer-motion";
import { Signal, Wifi, BatteryFull } from "lucide-react";

/**
 * Marco de celular ultra realista (estilo smartphone moderno con notch).
 * Recibe el contenido de la "pantalla" como children.
 */
export default function PhoneFrame({
  children,
  time = "09:41",
  carrier = "VANGUARD",
  className = "",
}: {
  children: React.ReactNode;
  time?: string;
  carrier?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ y: 40, opacity: 0, rotateX: 8 }}
      animate={{ y: 0, opacity: 1, rotateX: 0 }}
      transition={{ type: "spring", stiffness: 90, damping: 16 }}
      className={`relative mx-auto w-[320px] max-w-[88vw] ${className}`}
      style={{ perspective: 1000 }}
    >
      {/* Cuerpo del teléfono */}
      <div className="relative rounded-[2.6rem] border border-zinc-700 bg-zinc-950 p-3 shadow-2xl shadow-cyan-500/10 ring-1 ring-black/60">
        {/* Botones laterales */}
        <div className="absolute -left-[3px] top-24 h-12 w-[3px] rounded-l bg-zinc-700" />
        <div className="absolute -left-[3px] top-40 h-16 w-[3px] rounded-l bg-zinc-700" />
        <div className="absolute -right-[3px] top-32 h-20 w-[3px] rounded-r bg-zinc-700" />

        {/* Pantalla */}
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2.1rem] bg-black">
          {/* Notch */}
          <div className="absolute left-1/2 top-2 z-30 flex h-6 w-32 -translate-x-1/2 items-center justify-center gap-2 rounded-full bg-black">
            <div className="h-2 w-2 rounded-full bg-zinc-800 ring-1 ring-zinc-700" />
            <div className="h-1.5 w-10 rounded-full bg-zinc-900" />
          </div>

          {/* Barra de estado */}
          <div className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 pt-3 text-[11px] font-medium text-white">
            <span>{time}</span>
            <span className="absolute left-1/2 -translate-x-1/2 text-[9px] tracking-widest text-zinc-400">
              {carrier}
            </span>
            <span className="flex items-center gap-1">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <BatteryFull className="h-3.5 w-3.5" />
            </span>
          </div>

          {/* Contenido de la pantalla */}
          <div className="absolute inset-0 pt-9">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}
