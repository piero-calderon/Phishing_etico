"use client";

import { useCallback, useRef } from "react";

/**
 * Genera sonidos sintéticos con la Web Audio API.
 * No requiere archivos de audio externos — todo se sintetiza en el navegador.
 *
 * Se expone:
 *  - notification(): "ding" de notificación de celular.
 *  - keystroke(): tecleo sutil para reforzar la sensación de terminal.
 *  - alarm(): tono grave/dramático para la revelación del ataque.
 */
export function useSound() {
  const ctxRef = useRef<AudioContext | null>(null);

  const getCtx = useCallback(() => {
    if (typeof window === "undefined") return null;
    if (!ctxRef.current) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return null;
      ctxRef.current = new Ctor();
    }
    // Algunos navegadores suspenden el contexto hasta una interacción del usuario.
    if (ctxRef.current.state === "suspended") {
      void ctxRef.current.resume();
    }
    return ctxRef.current;
  }, []);

  const tone = useCallback(
    (
      freq: number,
      duration: number,
      type: OscillatorType = "sine",
      gain = 0.15,
      startOffset = 0
    ) => {
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      const t0 = ctx.currentTime + startOffset;
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      amp.gain.setValueAtTime(0.0001, t0);
      amp.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
      amp.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(amp).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.05);
    },
    [getCtx]
  );

  const notification = useCallback(() => {
    // Dos tonos ascendentes, clásico "pop" de notificación.
    tone(880, 0.12, "sine", 0.2, 0);
    tone(1320, 0.18, "sine", 0.18, 0.1);
  }, [tone]);

  const keystroke = useCallback(() => {
    tone(220 + Math.random() * 80, 0.04, "square", 0.04);
  }, [tone]);

  const alarm = useCallback(() => {
    // Barrido grave y tenso para la revelación.
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    const t0 = ctx.currentTime;
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(140, t0);
    osc.frequency.exponentialRampToValueAtTime(55, t0 + 1.4);
    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(0.22, t0 + 0.1);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.6);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t0);
    osc.stop(t0 + 1.7);
  }, [getCtx]);

  return { notification, keystroke, alarm };
}
