"use client";

import { useCallback, useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { Credentials, SceneId } from "@/lib/types";

import SafetyBadge from "@/components/ui/SafetyBadge";
import Scene1Intro from "@/components/scenes/Scene1Intro";
import Scene2Email from "@/components/scenes/Scene2Email";
import Scene3Login from "@/components/scenes/Scene3Login";
import Scene4Loading from "@/components/scenes/Scene4Loading";
import Scene5Attacker from "@/components/scenes/Scene5Attacker";
import Scene6Reveal from "@/components/scenes/Scene6Reveal";
import Scene7Analysis from "@/components/scenes/Scene7Analysis";
import Scene8SOC from "@/components/scenes/Scene8SOC";
import SceneFinal from "@/components/scenes/SceneFinal";

/**
 * Orquestador de la experiencia "HACKEANDO AL HUMANO".
 *
 * ── GARANTÍA DE PRIVACIDAD ──────────────────────────────────────────────
 * `credentials` vive únicamente en este estado de React (memoria volátil).
 * - No se hace ningún fetch / XHR / WebSocket.
 * - No se escribe en localStorage, sessionStorage, cookies ni IndexedDB.
 * - Al recargar la página, todo desaparece.
 * Es lo que hace que la "captura" sea puramente una representación visual.
 * ────────────────────────────────────────────────────────────────────────
 */
export default function PhishingExperience() {
  const [scene, setScene] = useState<SceneId>("intro");
  const [credentials, setCredentials] = useState<Credentials>({
    username: "",
    password: "",
  });

  const go = useCallback((next: SceneId) => setScene(next), []);

  const restart = useCallback(() => {
    // Limpia los datos efímeros y vuelve al inicio.
    setCredentials({ username: "", password: "" });
    setScene("intro");
  }, []);

  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden bg-cyber-bg">
      <AnimatePresence mode="wait">
        {scene === "intro" && (
          <Scene1Intro key="intro" onContinue={() => go("email")} />
        )}
        {scene === "email" && (
          <Scene2Email key="email" onVerify={() => go("login")} />
        )}
        {scene === "login" && (
          <Scene3Login
            key="login"
            onSubmit={(creds) => {
              // Solo se guarda en memoria local — nada se transmite.
              setCredentials(creds);
              go("loading");
            }}
          />
        )}
        {scene === "loading" && (
          <Scene4Loading key="loading" onComplete={() => go("attacker")} />
        )}
        {scene === "attacker" && (
          <Scene5Attacker
            key="attacker"
            credentials={credentials}
            onContinue={() => go("reveal")}
          />
        )}
        {scene === "reveal" && (
          <Scene6Reveal key="reveal" onContinue={() => go("analysis")} />
        )}
        {scene === "analysis" && (
          <Scene7Analysis key="analysis" onContinue={() => go("soc")} />
        )}
        {scene === "soc" && (
          <Scene8SOC key="soc" onContinue={() => go("final")} />
        )}
        {scene === "final" && (
          <SceneFinal key="final" onRestart={restart} />
        )}
      </AnimatePresence>

      <SafetyBadge />
    </main>
  );
}
