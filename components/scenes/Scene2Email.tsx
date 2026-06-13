"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, ShieldAlert, ChevronRight, Star, Reply, Archive, Trash2 } from "lucide-react";
import PhoneFrame from "@/components/ui/PhoneFrame";
import { useSound } from "@/hooks/useSound";

/**
 * ESCENA 2 — Celular ultra realista. Llega una notificación con sonido y
 * se abre un correo de phishing con tácticas de urgencia/miedo/autoridad.
 */
export default function Scene2Email({ onVerify }: { onVerify: () => void }) {
  const [showNotif, setShowNotif] = useState(false);
  const [opened, setOpened] = useState(false);
  const { notification } = useSound();

  useEffect(() => {
    const t = setTimeout(() => {
      setShowNotif(true);
      notification();
    }, 900);
    return () => clearTimeout(t);
  }, [notification]);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-[100dvh] items-center justify-center overflow-hidden bg-gradient-to-b from-zinc-900 via-cyber-bg to-black px-4 py-10"
    >
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-40" />

      <PhoneFrame carrier="VANGUARD LTE">
        <div className="relative h-full bg-gradient-to-b from-zinc-900 to-black">
          {/* Notificación emergente */}
          <AnimatePresence>
            {showNotif && !opened && (
              <motion.button
                onClick={() => setOpened(true)}
                initial={{ y: -120, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -120, opacity: 0 }}
                transition={{ type: "spring", stiffness: 140, damping: 18 }}
                className="absolute inset-x-3 top-3 z-40 flex items-start gap-3 rounded-2xl border border-white/10 bg-zinc-800/95 p-3 text-left shadow-xl backdrop-blur-md"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-600">
                  <Mail className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-white">
                      Correo
                    </span>
                    <span className="text-[10px] text-zinc-400">ahora</span>
                  </div>
                  <p className="truncate text-[12px] font-medium text-white">
                    Actividad sospechosa detectada
                  </p>
                  <p className="truncate text-[11px] text-zinc-400">
                    Hemos detectado actividad inusual en tu cuenta...
                  </p>
                </div>
                <motion.span
                  animate={{ scale: [1, 1.15, 1] }}
                  transition={{ repeat: Infinity, duration: 1.6 }}
                  className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-red-500 ring-2 ring-zinc-900"
                />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Vista del correo abierto */}
          <AnimatePresence>
            {opened && (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="absolute inset-0 flex flex-col bg-white text-zinc-900"
              >
                {/* Barra superior del cliente de correo */}
                <div className="flex items-center gap-3 border-b border-zinc-200 px-4 py-3 text-zinc-500">
                  <Archive className="h-4 w-4" />
                  <Trash2 className="h-4 w-4" />
                  <Mail className="h-4 w-4" />
                  <Star className="ml-auto h-4 w-4" />
                </div>

                <div className="flex-1 overflow-y-auto px-4 py-4">
                  <h1 className="text-[15px] font-bold leading-snug text-zinc-900">
                    Actividad sospechosa detectada
                  </h1>

                  <div className="mt-3 flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-700">
                      <ShieldAlert className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-[12px] font-semibold text-zinc-800">
                        Equipo de Seguridad
                      </p>
                      <p className="truncate text-[11px] text-zinc-500">
                        no-reply@cuenta-seguridad-soporte.com
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3">
                    <p className="flex items-center gap-1.5 text-[11px] font-semibold text-red-700">
                      <ShieldAlert className="h-3.5 w-3.5" />
                      Acción requerida en las próximas 24 horas
                    </p>
                  </div>

                  <div className="mt-4 space-y-3 text-[13px] leading-relaxed text-zinc-700">
                    <p>Hola,</p>
                    <p>
                      Hemos detectado{" "}
                      <span className="font-semibold">actividad inusual</span> en
                      tu cuenta desde una ubicación desconocida.
                    </p>
                    <p>
                      Para evitar la{" "}
                      <span className="font-semibold text-red-600">
                        suspensión temporal
                      </span>{" "}
                      de tu cuenta, verifica tu identidad de inmediato.
                    </p>
                  </div>

                  <button
                    onClick={onVerify}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-[14px] font-semibold text-white shadow-lg shadow-blue-600/30 transition-transform active:scale-[0.98]"
                  >
                    Verificar ahora
                    <ChevronRight className="h-4 w-4" />
                  </button>

                  <div className="mt-4 flex items-center gap-4 text-[11px] text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Reply className="h-3 w-3" /> Responder
                    </span>
                    <span>Reenviar</span>
                  </div>

                  <p className="mt-6 border-t border-zinc-100 pt-3 text-[10px] leading-relaxed text-zinc-400">
                    Este mensaje fue enviado automáticamente. Si no reconoces esta
                    actividad, verifica tu identidad para asegurar tu cuenta.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Pista cuando aún no se abre */}
          {showNotif && !opened && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="absolute inset-x-0 bottom-10 text-center font-mono text-[10px] uppercase tracking-widest text-zinc-500"
            >
              Toca la notificación
            </motion.p>
          )}
        </div>
      </PhoneFrame>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-16 left-1/2 hidden -translate-x-1/2 font-mono text-xs text-zinc-600 sm:block"
      >
        Un correo legítimo nunca te presiona con miedo ni con el reloj.
      </motion.p>
    </motion.section>
  );
}
