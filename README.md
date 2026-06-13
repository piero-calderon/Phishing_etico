# 🎭 HACKEANDO AL HUMANO

Experiencia web interactiva y **simulación educativa** sobre ingeniería social y
phishing, creada para una exposición universitaria de **Ingeniería en Ciberseguridad**.

El objetivo no es enseñar con un examen, sino hacer que el estudiante **viva** un
ataque de phishing de principio a fin —como en una película de hackers— para luego
revelarle, paso a paso, cómo fue manipulado y cómo se defiende.

---

## 🔒 Garantías de seguridad y privacidad

Esta aplicación es **100% una simulación**. Por diseño:

- ❌ **No** envía información a ningún servidor (cero `fetch`/XHR/WebSocket).
- ❌ **No** guarda datos en bases de datos.
- ❌ **No** envía correos electrónicos.
- ❌ **No** captura credenciales reales.
- ❌ **No** usa `localStorage`, `sessionStorage`, cookies ni IndexedDB.
- ✅ Todo se ejecuta **únicamente en el navegador** con estado local de React.
- ✅ Los datos que el usuario escribe viven **solo en memoria volátil** durante la
  sesión y desaparecen al recargar la página.

La "captura de credenciales" de la Escena 5 es una **representación puramente
visual**: muestra lo que el propio navegador tiene en memoria, demostrando lo que
*ocurriría* en un ataque real sin que nada salga del dispositivo.

---

## 🧰 Tecnologías

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** (Dark Mode, responsive)
- **Framer Motion** (animaciones y transiciones cinematográficas)
- **Lucide React** (iconografía)
- **Web Audio API** (sonidos sintéticos: notificación, tecleo, alarma — sin archivos externos)

---

## 🎬 Flujo de la experiencia

| # | Escena | Qué ocurre |
|---|--------|-----------|
| 1 | **Intro** | Pantalla negra, terminal y lluvia Matrix. *"Todo comenzó con un simple correo."* |
| 2 | **Email** | Celular ultra realista, notificación con sonido y correo de phishing. |
| 3 | **Login** | Página de inicio de sesión falsa pero funcional. Los datos solo van al estado de React. |
| 4 | **Loading** | *"Validando identidad..."* con barra de progreso (~3s). |
| 5 | **Attacker** | Centro de Operaciones del Atacante: un correo *"Nuevo objetivo comprometido"* muestra los datos escritos + aviso de simulación. |
| 6 | **Reveal** | Pantalla roja: *"ACABAS DE EXPERIMENTAR UN ATAQUE DE PHISHING"*. |
| 7 | **Analysis** | Análisis de las 4 palancas: confianza, urgencia, miedo, autoridad. |
| 8 | **SOC** | Centro de Operaciones de Seguridad con estadísticas y alertas en vivo. |
| – | **Final** | *"Los atacantes buscan personas. Los profesionales las protegen."* + CTA. |

---

## 📁 Estructura de carpetas

```
.
├── app/
│   ├── globals.css          # Estilos globales, efectos CRT/glitch/neón
│   ├── layout.tsx           # Layout raíz, fuentes, dark mode
│   └── page.tsx             # Punto de entrada → <PhishingExperience />
├── components/
│   ├── PhishingExperience.tsx   # Orquestador: estado de escenas + credenciales (memoria)
│   ├── scenes/
│   │   ├── Scene1Intro.tsx
│   │   ├── Scene2Email.tsx
│   │   ├── Scene3Login.tsx
│   │   ├── Scene4Loading.tsx
│   │   ├── Scene5Attacker.tsx
│   │   ├── Scene6Reveal.tsx
│   │   ├── Scene7Analysis.tsx
│   │   ├── Scene8SOC.tsx
│   │   └── SceneFinal.tsx
│   └── ui/
│       ├── MatrixRain.tsx       # Lluvia de caracteres en canvas
│       ├── PhoneFrame.tsx       # Marco de smartphone realista
│       ├── SafetyBadge.tsx      # Aviso persistente de "simulación educativa"
│       └── TerminalText.tsx     # Efecto máquina de escribir
├── hooks/
│   └── useSound.ts          # Sonidos sintéticos (Web Audio API)
├── lib/
│   └── types.ts             # Tipos compartidos (SceneId, Credentials)
└── ...config (tailwind, tsconfig, next, postcss)
```

---

## 🚀 Cómo ejecutar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

Para producción:

```bash
npm run build
npm run start
```

---

## 💡 Notas para la exposición

- Funciona en pantalla completa y es **responsive** (móvil, tablet, proyector).
- El sonido se activa tras la primera interacción del usuario (política de autoplay
  de los navegadores) — el botón "Continuar" de la Escena 1 ya cumple ese requisito.
- Botón **"Repetir experiencia"** al final para reiniciar entre asistentes; limpia
  los datos en memoria.
- El distintivo verde inferior recuerda en todo momento que es una simulación.

> Construido con fines educativos. Concientizar es la primera línea de defensa.
