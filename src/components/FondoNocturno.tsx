import { NieveFondo } from "@/components/NieveFondo";

interface EstrellaFondo {
  id: number;
  left: string;
  top: string;
  sizePx: number;
  calida?: boolean;
  delay: string;
  soloEscritorio?: boolean;
}

const ESTRELLAS_NOCTURNAS: EstrellaFondo[] = [
  { id: 1, left: "6%", top: "7%", sizePx: 2, delay: "0s" },
  { id: 2, left: "13%", top: "18%", sizePx: 2.5, calida: true, delay: "0.9s" },
  { id: 3, left: "19%", top: "9%", sizePx: 2, delay: "1.6s", soloEscritorio: true },
  { id: 4, left: "26%", top: "25%", sizePx: 2, calida: true, delay: "0.4s" },
  { id: 5, left: "34%", top: "6%", sizePx: 2.5, delay: "1.2s" },
  { id: 6, left: "41%", top: "15%", sizePx: 2, delay: "2.1s", soloEscritorio: true },
  { id: 7, left: "48%", top: "8%", sizePx: 2.5, calida: true, delay: "0.7s" },
  { id: 8, left: "55%", top: "22%", sizePx: 2, delay: "1.5s", soloEscritorio: true },
  { id: 9, left: "63%", top: "5%", sizePx: 2, calida: true, delay: "0.3s" },
  { id: 10, left: "70%", top: "14%", sizePx: 2.5, delay: "1.8s" },
  { id: 11, left: "77%", top: "9%", sizePx: 2, delay: "1.1s", soloEscritorio: true },
  { id: 12, left: "84%", top: "24%", sizePx: 2.5, calida: true, delay: "0.6s" },
  { id: 13, left: "91%", top: "11%", sizePx: 2, delay: "1.4s" },
  { id: 14, left: "96%", top: "28%", sizePx: 2, calida: true, delay: "2.0s", soloEscritorio: true },
  { id: 15, left: "9%", top: "31%", sizePx: 2, delay: "1.3s" },
  { id: 16, left: "22%", top: "33%", sizePx: 2, delay: "0.5s", soloEscritorio: true },
  { id: 17, left: "74%", top: "30%", sizePx: 2, calida: true, delay: "1.7s" },
  { id: 18, left: "89%", top: "34%", sizePx: 2, delay: "0.8s", soloEscritorio: true },
];

/**
 * Capa atmosférica fija detrás del contenido:
 * aurora boreal sutil, estrellas en el tercio superior, nieve y horizonte nevado con cabaña.
 */
export function FondoNocturno() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Aurora boreal sutil (12%–16% de opacidad) */}
      <div className="aurora-drift absolute -top-24 -left-[12%] h-72 w-[124%] blur-3xl sm:h-88">
        <div
          className="h-full w-full"
          style={{
            background:
              "radial-gradient(ellipse 46% 58% at 28% 42%, rgba(16, 185, 129, 0.16) 0%, transparent 72%), radial-gradient(ellipse 42% 54% at 54% 36%, rgba(20, 184, 166, 0.14) 0%, transparent 74%), radial-gradient(ellipse 44% 56% at 76% 48%, rgba(56, 189, 248, 0.12) 0%, transparent 74%)",
          }}
        />
      </div>

      {/* Estrellas discretas en el tercio superior */}
      {ESTRELLAS_NOCTURNAS.map((estrella) => (
        <span
          key={estrella.id}
          className={`star-twinkle absolute rounded-full ${
            estrella.calida ? "bg-amber-200/80" : "bg-white/75"
          } ${estrella.soloEscritorio ? "hidden sm:block" : ""}`}
          style={{
            left: estrella.left,
            top: estrella.top,
            width: `${estrella.sizePx}px`,
            height: `${estrella.sizePx}px`,
            animationDelay: estrella.delay,
          }}
        />
      ))}

      {/* Nieve sutil cayendo continuamente */}
      <NieveFondo />

      {/* Horizonte nevado en la base con pinos laterales y cabaña lejana */}
      <div className="absolute inset-x-0 bottom-0">
        <svg
          viewBox="0 0 1440 170"
          preserveAspectRatio="none"
          style={{ height: "clamp(76px, 12vw, 156px)" }}
          className="block w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Colina trasera oscura */}
          <path
            d="M0 112 Q260 58 560 98 T1120 82 T1440 106 V170 H0 Z"
            fill="#071324"
            opacity="0.88"
          />

          {/* Cabaña lejana con dos ventanitas iluminadas en ámbar cálido */}
          <g transform="translate(888, 70)">
            <rect x="4" y="10" width="22" height="14" rx="1" fill="#050e1b" />
            <path d="M1 11 L15 1 L29 11 Z" fill="#040b15" />
            <rect x="20" y="2" width="3.5" height="6" fill="#040b15" />
            {/* Ventanas iluminadas */}
            <rect x="8.5" y="14" width="4.5" height="5" rx="0.6" fill="#FBBF24" />
            <rect x="17" y="14" width="4.5" height="5" rx="0.6" fill="#F59E0B" />
            <circle cx="15" cy="16.5" r="10" fill="#FBBF24" opacity="0.14" />
          </g>

          {/* Pinos oscuros a los lados */}
          <path
            d="M36 122 L52 72 L68 122 Z M62 126 L82 60 L102 126 Z M96 128 L112 82 L128 128 Z M136 124 L150 90 L164 124 Z M1260 120 L1278 66 L1296 120 Z M1294 126 L1316 56 L1338 126 Z M1334 128 L1352 78 L1370 128 Z M1374 124 L1390 88 L1406 124 Z"
            fill="#040b16"
          />

          {/* Colina delantera oscura */}
          <path
            d="M0 132 Q340 94 710 126 T1440 116 V170 H0 Z"
            fill="#050e1b"
          />

          {/* Línea de nieve muy tenue en primer plano */}
          <path
            d="M0 148 Q360 126 740 146 T1440 138 V170 H0 Z"
            fill="#DCEBFA"
            opacity="0.14"
          />
        </svg>
      </div>
    </div>
  );
}
