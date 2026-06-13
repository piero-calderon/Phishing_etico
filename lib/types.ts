/**
 * Tipos compartidos de la simulación "HACKEANDO AL HUMANO".
 *
 * NOTA EDUCATIVA: Las credenciales aquí definidas SOLO viven en el estado
 * de React (memoria del navegador). No se serializan, no se envían por red
 * y no se persisten en localStorage, cookies ni bases de datos.
 */

export type SceneId =
  | "intro"        // Escena 1: terminal de apertura
  | "email"        // Escena 2: correo de phishing en el celular
  | "login"        // Escena 3: página de inicio de sesión falsa
  | "loading"      // Escena 4: "Validando identidad..."
  | "attacker"     // Escena 5: centro de operaciones del atacante
  | "reveal"       // Escena 6: revelación del ataque
  | "analysis"     // Escena 7: análisis de técnicas de manipulación
  | "soc"          // Escena 8: Centro de Operaciones de Seguridad (defensa)
  | "final";       // Cierre y llamada a la acción

/** Datos introducidos por el usuario — efímeros, solo en memoria. */
export interface Credentials {
  username: string;
  password: string;
}

export const SCENE_ORDER: SceneId[] = [
  "intro",
  "email",
  "login",
  "loading",
  "attacker",
  "reveal",
  "analysis",
  "soc",
  "final",
];
