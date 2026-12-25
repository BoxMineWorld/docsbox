import { IconPower } from "@tabler/icons-react";
import React, { useEffect, useState } from "react";
import styles from "./home.module.css";

/** Isometric point: x goes down-right, y down-left, z up. */
const at = (x: number, y: number, z: number) =>
  `${((x - y) * 0.866).toFixed(1)},${((x + y) * 0.5 - z).toFixed(1)}`;

/** The three visible faces of a box standing on (x, y, z). */
function Box({ x, y, z, w, d, h }: Record<"x" | "y" | "z" | "w" | "d" | "h", number>) {
  const top = z + h;
  return (
    <>
      <polygon
        className={styles.top}
        points={[at(x, y, top), at(x + w, y, top), at(x + w, y + d, top), at(x, y + d, top)].join(" ")}
      />
      <polygon
        className={styles.left}
        points={[at(x, y + d, top), at(x + w, y + d, top), at(x + w, y + d, z), at(x, y + d, z)].join(" ")}
      />
      <polygon
        className={styles.right}
        points={[at(x + w, y, top), at(x + w, y + d, top), at(x + w, y + d, z), at(x + w, y, z)].join(" ")}
      />
    </>
  );
}

/** One unit of the rack: two slots and three lights on its front. */
function Unit({ z, on }: { z: number; on: boolean }) {
  const mark = (from: number, to: number, low: number, high: number) =>
    [at(from, 160, z + high), at(to, 160, z + high), at(to, 160, z + low), at(from, 160, z + low)].join(" ");
  return (
    <g className={`${styles.unit} ${on ? styles.lit : ""}`} style={{ "--z": z } as React.CSSProperties}>
      <Box x={0} y={0} z={z} w={160} d={160} h={38} />
      <polygon className={styles.slot} points={mark(14, 92, 22, 27)} />
      <polygon className={styles.slot} points={mark(14, 92, 11, 16)} />
      {[108, 122, 136].map((x) => (
        <polygon key={x} className={styles.led} points={mark(x, x + 8, 15, 23)} />
      ))}
    </g>
  );
}

const LINES = [
  { text: 'POST /power { "action": "start" }', tone: "sent" },
  { text: "200 Power action executed", tone: "ok" },
  { text: "Starting minecraft server version 1.21.4", tone: "" },
  { text: 'Preparing level "world"', tone: "" },
  { text: 'Done (3.214s)! For help, type "help"', tone: "done" },
];

/** What a call to the API does, acted out: nothing here talks to a real server. */
export default function ServerDemo() {
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(0);

  // Turns itself on once, so the drawing explains itself.
  useEffect(() => {
    const timer = setTimeout(() => setOn(true), 900);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!on || step >= LINES.length) return;
    const timer = setTimeout(() => setStep((s) => s + 1), step === 0 ? 150 : 520);
    return () => clearTimeout(timer);
  }, [on, step]);

  const toggle = () => {
    setStep(0);
    setOn((value) => !value);
  };
  const running = on && step >= LINES.length;

  return (
    <div className={styles.demo}>
      <svg
        className={`${styles.rack} ${running ? styles.running : ""}`}
        viewBox="-160 -230 320 400"
        role="img"
        aria-label={running ? "Dibujo de un servidor encendido" : "Dibujo de un servidor apagado"}
      >
        <ellipse className={styles.glow} cx="0" cy="84" rx="150" ry="82" />
        <Unit z={0} on={on && step > 1} />
        <Unit z={46} on={on && step > 2} />
        <Unit z={92} on={on && step > 3} />
        <g className={styles.cube}>
          <Box x={50} y={50} z={134} w={60} d={60} h={60} />
        </g>
      </svg>
      <div className={styles.console}>
        <div className={styles.consoleBar}>
          <span className={styles.state} data-on={running || undefined}>
            {running ? "Encendido" : on ? "Arrancando" : "Apagado"}
          </span>
          <button type="button" className={styles.power} data-on={on || undefined} onClick={toggle}>
            <IconPower size={18} aria-hidden />
            {on ? "Apagar" : "Encender"}
          </button>
        </div>
        <ol className={styles.lines}>
          {LINES.slice(0, on ? step : 0).map((line) => (
            <li key={line.text} className={styles[line.tone]}>
              {line.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
