import type { CSSProperties } from "react";

interface CopoConfig {
  id: number;
  left: string;
  sizePx: number;
  opacity: number;
  durationSec: number;
  delaySec: number;
  driftPx: number;
  soloEscritorio?: boolean;
}

const COPOS: CopoConfig[] = [
  { id: 1, left: "4%", sizePx: 5, opacity: 0.32, durationSec: 17, delaySec: -3, driftPx: 18 },
  { id: 2, left: "11%", sizePx: 4, opacity: 0.22, durationSec: 22, delaySec: -11, driftPx: -14, soloEscritorio: true },
  { id: 3, left: "18%", sizePx: 6, opacity: 0.3, durationSec: 19, delaySec: -7, driftPx: 22 },
  { id: 4, left: "25%", sizePx: 5, opacity: 0.21, durationSec: 24, delaySec: -15, driftPx: -18, soloEscritorio: true },
  { id: 5, left: "32%", sizePx: 5, opacity: 0.34, durationSec: 18, delaySec: -2, driftPx: 14 },
  { id: 6, left: "39%", sizePx: 4, opacity: 0.24, durationSec: 22, delaySec: -9, driftPx: -12, soloEscritorio: true },
  { id: 7, left: "46%", sizePx: 7, opacity: 0.28, durationSec: 20, delaySec: -14, driftPx: 20 },
  { id: 8, left: "53%", sizePx: 5, opacity: 0.22, durationSec: 23, delaySec: -6, driftPx: -16, soloEscritorio: true },
  { id: 9, left: "60%", sizePx: 6, opacity: 0.35, durationSec: 16, delaySec: -10, driftPx: 16 },
  { id: 10, left: "67%", sizePx: 4, opacity: 0.2, durationSec: 21, delaySec: -4, driftPx: -20, soloEscritorio: true },
  { id: 11, left: "74%", sizePx: 6, opacity: 0.29, durationSec: 18, delaySec: -12, driftPx: 18 },
  { id: 12, left: "81%", sizePx: 5, opacity: 0.24, durationSec: 22, delaySec: -8, driftPx: -14, soloEscritorio: true },
  { id: 13, left: "88%", sizePx: 6, opacity: 0.33, durationSec: 17, delaySec: -1, driftPx: 14 },
  { id: 14, left: "94%", sizePx: 5, opacity: 0.26, durationSec: 21, delaySec: -13, driftPx: -18 },
  { id: 15, left: "8%", sizePx: 5, opacity: 0.2, durationSec: 25, delaySec: -18, driftPx: 12, soloEscritorio: true },
  { id: 16, left: "29%", sizePx: 6, opacity: 0.27, durationSec: 19, delaySec: -16, driftPx: -15 },
  { id: 17, left: "57%", sizePx: 5, opacity: 0.23, durationSec: 21, delaySec: -17, driftPx: 19, soloEscritorio: true },
  { id: 18, left: "84%", sizePx: 6, opacity: 0.31, durationSec: 18, delaySec: -5, driftPx: -16 },
];

export function NieveFondo() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {COPOS.map((copo) => {
        const estilo = {
          left: copo.left,
          width: `${copo.sizePx}px`,
          height: `${copo.sizePx}px`,
          opacity: copo.opacity,
          animationDuration: `${copo.durationSec}s`,
          animationDelay: `${copo.delaySec}s`,
          "--drift": `${copo.driftPx}px`,
        } as CSSProperties;

        return (
          <span
            key={copo.id}
            style={estilo}
            className={`snowflake ${copo.soloEscritorio ? "hidden sm:block" : ""}`}
          />
        );
      })}
    </div>
  );
}
