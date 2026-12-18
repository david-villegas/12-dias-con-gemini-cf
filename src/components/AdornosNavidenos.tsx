/**
 * Gorro de Navidad posicionado sobre la última letra "a" de la palabra "Santa".
 */
export function GorroSanta() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 56"
      className="pointer-events-none absolute -top-[0.58em] -right-[0.28em] h-[0.82em] w-[0.92em] rotate-[14deg] drop-shadow-[0_3px_5px_rgba(0,0,0,0.4)] select-none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M11 40 C13 18 28 6 44 10 C51 12 54 19 54 27 C46 21 37 22 33 38 Z"
        fill="#c1121f"
      />
      <path
        d="M35 12 C44 12 50 18 53 26 C46 20 39 20 34 28 Z"
        fill="#9e121b"
        opacity="0.55"
      />
      <rect x="6" y="35" width="34" height="10" rx="5" fill="#fffdf8" />
      <circle cx="11" cy="40" r="5" fill="#fffdf8" />
      <circle cx="35" cy="40" r="5" fill="#fffdf8" />
      <circle cx="54" cy="28" r="6" fill="#fffdf8" />
      <circle cx="52" cy="26" r="2" fill="#f3efe6" />
    </svg>
  );
}

interface PersonajeAsomadoProps {
  activo?: boolean;
}

/**
 * Elfo navideño asomándose por detrás de la esquina superior izquierda del formulario
 * y sujetándose de los bordes con ambas manos. Reacciona al hover de la tarjeta y al envío.
 */
export function ElfoAsomado({ activo = false }: PersonajeAsomadoProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[82px] left-1 z-0 h-[104px] w-[114px] -rotate-6 transition-transform duration-300 ease-out select-none group-hover:-translate-y-[3px] group-hover:-rotate-[4deg] sm:-top-[94px] sm:left-1 sm:h-[120px] sm:w-[132px] ${
          activo ? "character-excited" : ""
        }`}
      >
        <svg
          viewBox="0 0 110 100"
          className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M29 58 L12 47 L25 66 Z" fill="#f6c79f" />
          <path d="M81 58 L98 47 L85 66 Z" fill="#f6c79f" />
          <path d="M36 82 Q55 76 74 82 L78 98 H32 Z" fill="#15803d" />
          <circle cx="55" cy="59" r="24" fill="#fbd3b0" />
          <ellipse cx="41" cy="64" rx="4.5" ry="2.8" fill="#f48c8c" opacity="0.7" />
          <ellipse cx="69" cy="64" rx="4.5" ry="2.8" fill="#f48c8c" opacity="0.7" />
          <circle cx="46" cy="56" r="3" fill="#1c1917" />
          <circle cx="64" cy="56" r="3" fill="#1c1917" />
          <circle cx="47" cy="55" r="1" fill="#ffffff" />
          <circle cx="65" cy="55" r="1" fill="#ffffff" />
          <circle cx="55" cy="61" r="2.2" fill="#e59d73" />
          <path
            d="M47 67 Q55 74 63 67"
            stroke="#7c2d12"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M35 46 Q45 39 55 45 Q65 39 75 46 Q67 36 55 37 Q43 36 35 46 Z"
            fill="#92400e"
          />
          <path
            d="M30 43 C33 20 52 8 72 10 C64 18 68 29 80 43 Z"
            fill="#15803d"
          />
          <path
            d="M27 42 Q55 34 82 42 L79 49 Q55 42 30 49 Z"
            fill="#c1121f"
          />
          <circle cx="74" cy="12" r="5" fill="#D4AF37" />
          <circle cx="72.5" cy="10.5" r="1.5" fill="#fef9c3" />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-7 z-20 transition-transform duration-300 ease-out select-none group-hover:-translate-y-[1px] sm:left-9"
      >
        <svg
          viewBox="0 0 64 26"
          className="h-5 w-14 drop-shadow-xs sm:h-6 sm:w-16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="4" y="6" width="17" height="13" rx="6.5" fill="#15803d" />
          <circle cx="19" cy="11" r="3.5" fill="#15803d" />
          <rect x="6" y="4" width="12" height="4" rx="2" fill="#D4AF37" />

          <rect x="43" y="6" width="17" height="13" rx="6.5" fill="#15803d" />
          <circle cx="45" cy="11" r="3.5" fill="#15803d" />
          <rect x="46" y="4" width="12" height="4" rx="2" fill="#D4AF37" />
        </svg>
      </div>
    </>
  );
}

/**
 * Duende navideño asomándose por detrás de la esquina superior derecha del buzón
 * y sujetándose del borde con sus manos. Reacciona al hover de la tarjeta y al envío.
 */
export function DuendeAsomado({ activo = false }: PersonajeAsomadoProps) {
  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-[82px] right-1 z-0 h-[104px] w-[114px] rotate-6 transition-transform duration-300 ease-out select-none group-hover:-translate-y-[3px] group-hover:rotate-[4deg] sm:-top-[94px] sm:right-1 sm:h-[120px] sm:w-[132px] ${
          activo ? "character-excited" : ""
        }`}
      >
        <svg
          viewBox="0 0 110 100"
          className="h-full w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.35)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M31 56 L12 44 L26 65 Z" fill="#f5c69d" />
          <path d="M81 56 L100 44 L86 65 Z" fill="#f5c69d" />
          <path d="M37 82 Q56 76 75 82 L79 98 H33 Z" fill="#b91c1c" />
          <circle cx="56" cy="59" r="23" fill="#fad2af" />
          <path
            d="M41 50 Q46 47 51 50"
            stroke="#5c3a21"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M61 50 Q66 47 71 50"
            stroke="#5c3a21"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="47" cy="56" r="2.9" fill="#1c1917" />
          <circle cx="65" cy="56" r="2.9" fill="#1c1917" />
          <circle cx="48" cy="55" r="1" fill="#ffffff" />
          <circle cx="66" cy="55" r="1" fill="#ffffff" />
          <ellipse cx="41" cy="64" rx="4.2" ry="2.6" fill="#f48c8c" opacity="0.65" />
          <ellipse cx="71" cy="64" rx="4.2" ry="2.6" fill="#f48c8c" opacity="0.65" />
          <ellipse cx="56" cy="61" rx="4" ry="3" fill="#e5966a" />
          <path
            d="M47 68 Q56 75 65 67"
            stroke="#7c2d12"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <path
            d="M32 43 C34 23 45 10 63 9 C74 9 83 15 86 22 C76 17 70 23 79 43 Z"
            fill="#b91c1c"
          />
          <path
            d="M38 31 Q56 24 73 30"
            stroke="#D4AF37"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M30 42 Q56 35 82 42 L79 49 Q56 43 33 49 Z"
            fill="#14532d"
          />
          <circle cx="86" cy="22" r="4.8" fill="#fef3c7" />
        </svg>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 right-7 z-20 transition-transform duration-300 ease-out select-none group-hover:-translate-y-[1px] sm:right-9"
      >
        <svg
          viewBox="0 0 64 26"
          className="h-5 w-14 drop-shadow-xs sm:h-6 sm:w-16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="4" y="6" width="17" height="13" rx="6.5" fill="#b91c1c" />
          <circle cx="19" cy="11" r="3.5" fill="#b91c1c" />
          <rect x="6" y="4" width="12" height="4" rx="2" fill="#fef3c7" />

          <rect x="43" y="6" width="17" height="13" rx="6.5" fill="#b91c1c" />
          <circle cx="45" cy="11" r="3.5" fill="#b91c1c" />
          <rect x="46" y="4" width="12" height="4" rx="2" fill="#fef3c7" />
        </svg>
      </div>
    </>
  );
}

interface BombillaSuperior {
  id: number;
  leftPct: number;
  topPx: number;
  color: string;
  glow: string;
  delaySec: number;
  soloEscritorio: boolean;
}

const PALETA_LUCES = [
  { color: "#FEF3C7", glow: "rgba(254, 243, 199, 0.65)" },
  { color: "#F59E0B", glow: "rgba(245, 158, 11, 0.6)" },
  { color: "#FEF3C7", glow: "rgba(254, 243, 199, 0.65)" },
  { color: "#DC2626", glow: "rgba(220, 38, 38, 0.55)" },
  { color: "#F59E0B", glow: "rgba(245, 158, 11, 0.6)" },
];

const POSICIONES_FESTON = [0.14, 0.38, 0.62, 0.86];

const BOMBILLAS_SUPERIORES: BombillaSuperior[] = Array.from(
  { length: 6 },
  (_, festonIdx) =>
    POSICIONES_FESTON.map((t, posIdx) => {
      const id = festonIdx * 4 + posIdx;
      const tono = PALETA_LUCES[id % PALETA_LUCES.length];
      return {
        id,
        leftPct: Number((((festonIdx + t) / 6) * 100).toFixed(2)),
        topPx: Number((4 + 48 * t * (1 - t)).toFixed(1)),
        color: tono.color,
        glow: tono.glow,
        delaySec: Number(((id * 0.55) % 4).toFixed(2)),
        soloEscritorio: id % 2 === 1,
      };
    }),
).flat();

/**
 * Guirnalda continua de luces C7/C9 colgada en el borde superior de la pantalla.
 */
export function GuirnaldaSuperior() {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none absolute top-0 left-0 z-10 h-14 w-full overflow-hidden select-none"
    >
      {/* Cable oscuro fino con 6 ondas naturales */}
      <svg
        viewBox="0 0 1440 36"
        preserveAspectRatio="none"
        className="block h-9 w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 4 Q120 28 240 4 Q360 28 480 4 Q600 28 720 4 Q840 28 960 4 Q1080 28 1200 4 Q1320 28 1440 4"
          stroke="#0a1322"
          strokeWidth="1.6"
          strokeOpacity="0.9"
        />
      </svg>

      {/* 24 bombillas clásicas C7/C9 (12 en móvil para evitar saturación) */}
      {BOMBILLAS_SUPERIORES.map((b) => (
        <div
          key={b.id}
          className={`bulb-flicker absolute -translate-x-1/2 ${
            b.soloEscritorio ? "hidden sm:block" : ""
          }`}
          style={{
            left: `${b.leftPct}%`,
            top: `${b.topPx - 1}px`,
            animationDelay: `${b.delaySec}s`,
          }}
        >
          <svg
            viewBox="0 0 14 24"
            className="h-5 w-3"
            style={{ filter: `drop-shadow(0 3px 6px ${b.glow})` }}
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Casquillo oscuro */}
            <rect x="4.5" y="0" width="5" height="4.5" rx="1" fill="#0f172a" />
            <rect x="4" y="4" width="6" height="2" rx="0.8" fill="#1e293b" />
            {/* Bombilla clásica alargada */}
            <path
              d="M4 6 H10 C11.4 9.5 12 13.5 10.6 17.5 C9.6 20.4 8.2 22 7 22 C5.8 22 4.4 20.4 3.4 17.5 C2 13.5 2.6 9.5 4 6 Z"
              fill={b.color}
            />
            {/* Brillo interno sutil */}
            <ellipse
              cx="5.8"
              cy="12.2"
              rx="1.1"
              ry="3.4"
              fill="#FFFFFF"
              opacity="0.45"
            />
          </svg>
        </div>
      ))}
    </div>
  );
}

/**
 * Estampilla postal clásica con bordes dentados e ilustración de pino navideño
 * para el estado vacío del buzón.
 */
export function EstampillaPostalVacia() {
  return (
    <div aria-hidden="true" className="mb-4 inline-flex select-none">
      <svg
        viewBox="0 0 88 104"
        className="h-24 w-20 drop-shadow-[0_4px_10px_rgba(20,54,40,0.14)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="5"
          y="5"
          width="78"
          height="94"
          rx="3"
          fill="#FFFDF7"
          stroke="#D4AF37"
          strokeWidth="1.4"
          strokeDasharray="3 3"
        />
        <rect
          x="11"
          y="11"
          width="66"
          height="82"
          rx="2"
          fill="#F7EFE0"
          stroke="#B91C1C"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <text
          x="44"
          y="23"
          textAnchor="middle"
          fill="#991B1B"
          fontSize="6.5"
          fontWeight="700"
          letterSpacing="1.1"
        >
          POLO NORTE
        </text>
        <path d="M44 31 L31 51 H57 Z" fill="#143628" />
        <path d="M44 41 L28 63 H60 Z" fill="#1B4D38" />
        <path d="M44 52 L26 73 H62 Z" fill="#143628" />
        <rect x="41" y="73" width="6" height="7" rx="1" fill="#78350F" />
        <path
          d="M44 25 L45.6 28.8 L49.6 29.1 L46.5 31.7 L47.5 35.6 L44 33.4 L40.5 35.6 L41.5 31.7 L38.4 29.1 L42.4 28.8 Z"
          fill="#D4AF37"
        />
        <circle cx="40" cy="54" r="1.8" fill="#B91C1C" />
        <circle cx="49" cy="61" r="1.8" fill="#D4AF37" />
        <circle cx="38" cy="67" r="1.8" fill="#D4AF37" />
        <circle cx="51" cy="69" r="1.8" fill="#B91C1C" />
        <text
          x="44"
          y="88"
          textAnchor="middle"
          fill="#143628"
          fontSize="6.5"
          fontWeight="700"
          letterSpacing="0.8"
        >
          ★ 25¢ ★
        </text>
      </svg>
    </div>
  );
}

/**
 * Matasellos circular tenue para la esquina superior derecha del área vacía del buzón.
 */
export function MatasellosTenue() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-4 right-4 -rotate-12 opacity-35 select-none sm:top-5 sm:right-5"
    >
      <svg
        viewBox="0 0 112 84"
        className="h-16 w-22 sm:h-20 sm:w-28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="42" cy="42" r="32" stroke="#991B1B" strokeWidth="1.6" />
        <circle
          cx="42"
          cy="42"
          r="26"
          stroke="#991B1B"
          strokeWidth="1"
          strokeDasharray="2.5 2.5"
        />
        <text
          x="42"
          y="33"
          textAnchor="middle"
          fill="#991B1B"
          fontSize="6.2"
          fontWeight="700"
          letterSpacing="0.8"
        >
          CORREO AÉREO
        </text>
        <line x1="21" y1="38" x2="63" y2="38" stroke="#991B1B" strokeWidth="0.9" />
        <text
          x="42"
          y="48"
          textAnchor="middle"
          fill="#991B1B"
          fontSize="7"
          fontWeight="700"
          letterSpacing="0.9"
        >
          POLO NORTE
        </text>
        <line x1="21" y1="53" x2="63" y2="53" stroke="#991B1B" strokeWidth="0.9" />
        <text
          x="42"
          y="62"
          textAnchor="middle"
          fill="#991B1B"
          fontSize="6"
          fontWeight="600"
        >
          ★ 24 DIC ★
        </text>
        <path
          d="M76 28 Q84 24 92 28 T108 28"
          stroke="#991B1B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M78 38 Q86 34 94 38 T110 38"
          stroke="#991B1B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M76 48 Q84 44 92 48 T108 48"
          stroke="#991B1B"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/**
 * Trineo navideño con un duende sosteniendo una carta desplazándose de izquierda a derecha
 * sincronizado con una barra de carga (sin números) mientras Santa responde.
 */
export function TrineoDuendeProgreso() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto mb-6 w-full max-w-sm px-2 select-none"
    >
      {/* Carril del trineo con meta sutil al extremo derecho */}
      <div className="relative h-16 w-full">
        {/* Pequeño pino del Polo Norte como meta en el extremo derecho */}
        <svg
          viewBox="0 0 28 36"
          className="absolute right-0 bottom-0.5 h-8 w-6 opacity-80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M14 5 L6 18 H22 Z" fill="#143628" />
          <path d="M14 13 L4 27 H24 Z" fill="#1B4D38" />
          <rect x="12" y="27" width="4" height="6" rx="1" fill="#78350F" />
          <circle cx="14" cy="4" r="2.2" fill="#D4AF37" />
        </svg>

        {/* Trineo con duende sosteniendo una carta desplazándose de 0% a 100% */}
        <div className="sleigh-progress-ride absolute bottom-0 left-0">
          <div className="mini-sleigh-bob">
            <svg
              viewBox="0 0 96 64"
              className="h-14 w-auto drop-shadow-[0_4px_6px_rgba(20,54,40,0.18)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Estela suave detrás del trineo */}
              <path
                d="M4 46 H16 M8 52 H18"
                stroke="#D4AF37"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeDasharray="3 3"
                opacity="0.75"
              />

              {/* Patín dorado del trineo */}
              <path
                d="M18 56 H76 C83 56 87 51 85 46"
                stroke="#D4AF37"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M30 56 L32 48 M62 56 L64 48"
                stroke="#B58E26"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Cuerpo del trineo en rojo carmesí con trazo limpio */}
              <path
                d="M22 36 C21 46 27 49 36 49 H68 C75 49 79 43 76 36 C74 32 69 33 67 37 H43 C38 37 33 30 27 30 C23 30 22 33 22 36 Z"
                fill="#B91C1C"
                stroke="#7F1D1D"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
              <path
                d="M29 42 H70"
                stroke="#FDE68A"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Duende dentro del trineo */}
              {/* Torso verde bosque */}
              <path
                d="M42 37 C42 29 47 26 52 26 C57 26 60 29 60 37 Z"
                fill="#143628"
              />
              {/* Oreja puntiaguda y cabeza */}
              <path d="M44 21 L38 17 L43 24 Z" fill="#F5C69D" />
              <circle
                cx="51"
                cy="21"
                r="7.5"
                fill="#FAD2AF"
                stroke="#8C5A3C"
                strokeWidth="1"
              />
              {/* Ojo y sonrisa */}
              <circle cx="54" cy="20" r="1.15" fill="#1C1917" />
              <path
                d="M52 24 Q55 26 57.5 23.8"
                stroke="#7C2D12"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              {/* Gorro puntiagudo verde con borde rojo y cascabel dorado */}
              <path
                d="M43 17 C43 9 50 5 57 7 C53 10 55 13 59 17 Z"
                fill="#15803D"
                stroke="#143628"
                strokeWidth="1"
              />
              <path
                d="M42 17 Q51 14.5 60 17"
                stroke="#B91C1C"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="58" cy="7" r="2.2" fill="#D4AF37" />

              {/* Brazo alzado sosteniendo la carta */}
              <path
                d="M58 31 L70 23"
                stroke="#143628"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              <circle cx="71" cy="22.5" r="2.1" fill="#FAD2AF" />

              {/* Carta en la mano del duende con sello de lacre rojo */}
              <g transform="translate(69, 10) rotate(-14)">
                <rect
                  x="0"
                  y="0"
                  width="18"
                  height="13"
                  rx="2"
                  fill="#FFFDF7"
                  stroke="#B58E26"
                  strokeWidth="1.3"
                />
                <path
                  d="M1 1.5 L9 7.5 L17 1.5"
                  stroke="#B58E26"
                  strokeWidth="1.1"
                  strokeLinejoin="round"
                />
                <circle cx="9" cy="7.2" r="2.2" fill="#B91C1C" />
              </g>
            </svg>
          </div>
        </div>
      </div>

      {/* Barra de progreso limpia (sin números) */}
      <div className="h-3 w-full overflow-hidden rounded-full border border-[#D4AF37]/50 bg-[#F3E8D2] p-0.5 shadow-inner">
        <div className="sleigh-progress-fill h-full w-full rounded-full bg-gradient-to-r from-[#143628] via-[#B91C1C] to-[#D4AF37]" />
      </div>
    </div>
  );
}

/**
 * Sobre sellándose con lacre rojo para el estado teatral de envío.
 */
export function SobreSellandoAnimacion() {
  return (
    <div aria-hidden="true" className="mb-5 inline-flex select-none">
      <svg
        viewBox="0 0 120 88"
        className="h-22 w-28 drop-shadow-[0_6px_14px_rgba(20,54,40,0.16)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="8"
          y="16"
          width="104"
          height="64"
          rx="8"
          fill="#F9F1E1"
          stroke="#D4AF37"
          strokeWidth="1.8"
        />
        <path
          d="M10 20 L60 54 L110 20"
          fill="#F2E4C9"
          stroke="#D4AF37"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M10 78 L44 48 M110 78 L76 48"
          stroke="#D4AF37"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
        {/* Sello de lacre rojo cayendo y sellando la solapa */}
        <g className="wax-seal-drop">
          <path
            d="M60 35 C66 34 71 38 72 44 C73 50 69 56 63 57 C57 59 50 56 48 50 C46 44 49 38 55 36 C57 35.4 58.5 35.1 60 35 Z"
            fill="#B91C1C"
          />
          <circle
            cx="60"
            cy="46.5"
            r="8.5"
            fill="#991B1B"
            stroke="#F5D0A9"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
          <text
            x="60"
            y="50.5"
            textAnchor="middle"
            fill="#FEF3C7"
            fontFamily="Georgia, serif"
            fontSize="11"
            fontWeight="700"
          >
            S
          </text>
        </g>
      </svg>
    </div>
  );
}

/**
 * Sello de lacre rojo con inicial "S" en relieve para la postal generada de Santa.
 */
export function SelloLacreSanta() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute right-5 bottom-5 -rotate-6 select-none sm:right-6 sm:bottom-6"
    >
      <svg
        viewBox="0 0 68 68"
        className="h-14 w-14 drop-shadow-[0_4px_6px_rgba(127,29,29,0.35)] sm:h-16 sm:w-16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="lacre-rojo" cx="35%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#DC2626" />
            <stop offset="60%" stopColor="#B91C1C" />
            <stop offset="100%" stopColor="#7F1D1D" />
          </radialGradient>
        </defs>
        <path
          d="M34 5 C42 4 49 8 55 13 C61 19 64 27 63 36 C62 45 57 54 49 59 C41 64 30 64 21 60 C12 56 6 47 5 37 C4 28 8 18 15 12 C21 7 27 6 34 5 Z"
          fill="url(#lacre-rojo)"
        />
        <circle
          cx="34"
          cy="34"
          r="21"
          fill="none"
          stroke="#FCA5A5"
          strokeWidth="1.2"
          strokeOpacity="0.55"
        />
        <circle
          cx="34"
          cy="34"
          r="17.5"
          fill="#991B1B"
          fillOpacity="0.65"
          stroke="#7F1D1D"
          strokeWidth="1"
        />
        <text
          x="34"
          y="42"
          textAnchor="middle"
          fill="#FEF3C7"
          fontFamily="Georgia, serif"
          fontSize="24"
          fontWeight="700"
        >
          S
        </text>
      </svg>
    </div>
  );
}

/**
 * Firma autógrafa vectorial de Santa Claus, nítida en pantallas Retina y sin dependencias de fuentes externas.
 */
export function FirmaSantaSvg() {
  return (
    <svg
      role="img"
      aria-label="Santa Claus"
      viewBox="0 0 260 66"
      className="mt-1 h-11 w-auto -rotate-1 select-none sm:h-12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Trazo caligráfico vectorial de "Santa Claus" */}
      <text
        x="4"
        y="40"
        fill="#B91C1C"
        fontFamily="Georgia, 'Times New Roman', serif"
        fontStyle="italic"
        fontWeight="700"
        fontSize="36"
        letterSpacing="0.5"
      >
        Santa Claus
      </text>
      {/* Rúbrica caligráfica nítida */}
      <path
        d="M8 50 C58 44 134 45 212 49 C174 52 128 54 92 56"
        stroke="#B91C1C"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.88"
      />
      {/* Destello dorado diminuto al final de la rúbrica */}
      <path
        d="M222 44 L224 48 L228 50 L224 52 L222 56 L220 52 L216 50 L220 48 Z"
        fill="#D4AF37"
      />
    </svg>
  );
}

/**
 * Horizonte nevado muy sutil con colinas y copas de pinos oscuros en la base de la ventana.
 */
export function HorizonteNevado() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-0 overflow-hidden opacity-[0.18] select-none"
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="h-24 w-full sm:h-32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Colina trasera nevada */}
        <path
          d="M0 118 Q240 62 490 98 T1020 86 T1440 110 V160 H0 Z"
          fill="#d7ede2"
          opacity="0.35"
        />
        {/* Siluetas suaves de pinos en el horizonte */}
        <path
          d="M65 118 L79 80 L93 118 Z M96 122 L114 72 L132 122 Z M142 124 L154 92 L166 124 Z M320 112 L334 78 L348 112 Z M354 116 L372 68 L390 116 Z M1050 108 L1068 64 L1086 108 Z M1092 114 L1106 80 L1120 114 Z M1275 118 L1292 70 L1309 118 Z M1318 122 L1336 62 L1354 122 Z M1362 124 L1376 88 L1390 124 Z"
          fill="#04100b"
        />
        {/* Colina delantera nevada */}
        <path
          d="M0 134 Q320 96 680 126 T1440 118 V160 H0 Z"
          fill="#e7f5ee"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
