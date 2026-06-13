"use client";

import { useEffect, useRef, useState } from "react";

interface Line {
  text: string;
  /** Clase de color opcional para la línea. */
  className?: string;
  /** Prefijo tipo prompt, p.ej. "$" o ">". */
  prompt?: string;
}

/**
 * Escribe líneas de texto con efecto "máquina de escribir" tipo terminal.
 * Llama a onDone() cuando termina de teclear todas las líneas.
 */
export default function TerminalText({
  lines,
  speed = 24,
  startDelay = 200,
  lineDelay = 350,
  onChar,
  onDone,
}: {
  lines: Line[];
  speed?: number;
  startDelay?: number;
  lineDelay?: number;
  onChar?: () => void;
  onDone?: () => void;
}) {
  const [rendered, setRendered] = useState<Line[]>([]);
  const [current, setCurrent] = useState("");
  const [lineIdx, setLineIdx] = useState(0);
  const [done, setDone] = useState(false);
  const onDoneRef = useRef(onDone);
  const onCharRef = useRef(onChar);
  onDoneRef.current = onDone;
  onCharRef.current = onChar;

  useEffect(() => {
    if (lineIdx >= lines.length) {
      if (!done) {
        setDone(true);
        onDoneRef.current?.();
      }
      return;
    }

    const line = lines[lineIdx];
    let charIdx = 0;
    let timer: ReturnType<typeof setTimeout>;

    const kickoff = setTimeout(
      () => {
        const typeNext = () => {
          charIdx++;
          setCurrent(line.text.slice(0, charIdx));
          onCharRef.current?.();
          if (charIdx < line.text.length) {
            timer = setTimeout(typeNext, speed);
          } else {
            timer = setTimeout(() => {
              setRendered((prev) => [...prev, line]);
              setCurrent("");
              setLineIdx((i) => i + 1);
            }, lineDelay);
          }
        };
        typeNext();
      },
      lineIdx === 0 ? startDelay : 0
    );

    return () => {
      clearTimeout(kickoff);
      clearTimeout(timer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lineIdx]);

  return (
    <div className="font-mono text-sm leading-relaxed sm:text-base">
      {rendered.map((line, i) => (
        <div key={i} className={line.className ?? "text-terminal-green"}>
          {line.prompt && (
            <span className="mr-2 text-cyber-accent">{line.prompt}</span>
          )}
          {line.text}
        </div>
      ))}
      {lineIdx < lines.length && (
        <div className={lines[lineIdx]?.className ?? "text-terminal-green"}>
          {lines[lineIdx]?.prompt && (
            <span className="mr-2 text-cyber-accent">
              {lines[lineIdx].prompt}
            </span>
          )}
          <span className="terminal-cursor">{current}</span>
        </div>
      )}
    </div>
  );
}
