"use client";

import { useEffect, useState, type CSSProperties } from "react";

const INTRO_STORAGE_KEY = "correspondencia-santa:intro-trineo-v3";
const DURACION_DESVANECIDO_MS = 4600;
const DURACION_TOTAL_MS = 5200;

interface Estrella {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: string;
}

interface RegaloCayendo {
  id: number;
  left: string;
  top: string;
  delay: string;
  drift: string;
  spin: string;
  cajaColor: string;
  cintaColor: string;
}

const ESTRELLAS: Estrella[] = [
  { id: 1, left: "5%", top: "10%", size: 3, delay: "0s" },
  { id: 2, left: "11%", top: "24%", size: 2, delay: "0.8s" },
  { id: 3, left: "16%", top: "14%", size: 4, delay: "0.3s" },
  { id: 4, left: "22%", top: "32%", size: 2, delay: "1.4s" },
  { id: 5, left: "28%", top: "9%", size: 3, delay: "0.6s" },
  { id: 6, left: "34%", top: "21%", size: 2, delay: "1.1s" },
  { id: 7, left: "41%", top: "12%", size: 4, delay: "0.2s" },
  { id: 8, left: "47%", top: "27%", size: 2, delay: "1.7s" },
  { id: 9, left: "53%", top: "8%", size: 3, delay: "0.5s" },
  { id: 10, left: "59%", top: "19%", size: 2, delay: "1.3s" },
  { id: 11, left: "65%", top: "11%", size: 3, delay: "0.9s" },
  { id: 12, left: "72%", top: "29%", size: 2, delay: "0.4s" },
  { id: 13, left: "78%", top: "44%", size: 3, delay: "1.2s" },
  { id: 14, left: "86%", top: "38%", size: 2, delay: "0.7s" },
  { id: 15, left: "92%", top: "22%", size: 3, delay: "1.5s" },
  { id: 16, left: "9%", top: "48%", size: 2, delay: "1.0s" },
  { id: 17, left: "19%", top: "56%", size: 3, delay: "0.4s" },
  { id: 18, left: "31%", top: "45%", size: 2, delay: "1.6s" },
  { id: 19, left: "44%", top: "52%", size: 3, delay: "0.9s" },
  { id: 20, left: "56%", top: "42%", size: 2, delay: "0.2s" },
  { id: 21, left: "68%", top: "54%", size: 3, delay: "1.1s" },
  { id: 22, left: "82%", top: "58%", size: 2, delay: "0.6s" },
  { id: 23, left: "94%", top: "50%", size: 3, delay: "1.4s" },
  { id: 24, left: "14%", top: "70%", size: 2, delay: "0.5s" },
  { id: 25, left: "38%", top: "68%", size: 2, delay: "1.3s" },
  { id: 26, left: "62%", top: "72%", size: 2, delay: "0.8s" },
  { id: 27, left: "88%", top: "69%", size: 3, delay: "0.3s" },
  { id: 28, left: "26%", top: "17%", size: 3, delay: "1.8s" },
];

const REGALOS_CAYENDO: RegaloCayendo[] = [
  {
    id: 1,
    left: "16%",
    top: "33%",
    delay: "0.95s",
    drift: "-16px",
    spin: "-160deg",
    cajaColor: "#c1121f",
    cintaColor: "#f4d35e",
  },
  {
    id: 2,
    left: "32%",
    top: "30%",
    delay: "1.55s",
    drift: "20px",
    spin: "195deg",
    cajaColor: "#1b6b46",
    cintaColor: "#fff8eb",
  },
  {
    id: 3,
    left: "48%",
    top: "33%",
    delay: "2.15s",
    drift: "-12px",
    spin: "-210deg",
    cajaColor: "#d4a017",
    cintaColor: "#9e2a2b",
  },
  {
    id: 4,
    left: "64%",
    top: "29%",
    delay: "2.75s",
    drift: "18px",
    spin: "175deg",
    cajaColor: "#2b59c3",
    cintaColor: "#fde68a",
  },
  {
    id: 5,
    left: "79%",
    top: "31%",
    delay: "3.35s",
    drift: "-18px",
    spin: "-185deg",
    cajaColor: "#b5173d",
    cintaColor: "#fef3c7",
  },
];

type EstadoIntro = "inicial" | "reproduciendo" | "desvaneciendo" | "terminada";

interface IntroSantaTrineoProps {
  claveReproduccion?: number;
  forzarReproduccion?: boolean;
  onFinalizar?: () => void;
}

function marcarIntroComoVista() {
  try {
    window.sessionStorage.setItem(INTRO_STORAGE_KEY, "1");
  } catch {
    // Ignorar si sessionStorage no está disponible
  }
}

export function IntroSantaTrineo({
  claveReproduccion = 0,
  forzarReproduccion = false,
  onFinalizar,
}: IntroSantaTrineoProps) {
  const [estado, setEstado] = useState<EstadoIntro>("inicial");

  useEffect(() => {
    let inicioTimer: number | undefined;

    const iniciarSiVisible = () => {
      if (document.visibilityState !== "visible") {
        return;
      }

      document.removeEventListener("visibilitychange", iniciarSiVisible);

      inicioTimer = window.setTimeout(() => {
        let yaVista = false;
        if (!forzarReproduccion) {
          try {
            yaVista = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === "1";
          } catch {
            yaVista = false;
          }
        }

        if (yaVista) {
          setEstado("terminada");
          onFinalizar?.();
          return;
        }

        setEstado("reproduciendo");
      }, 0);
    };

    if (document.visibilityState === "visible") {
      iniciarSiVisible();
    } else {
      document.addEventListener("visibilitychange", iniciarSiVisible);
    }

    return () => {
      document.removeEventListener("visibilitychange", iniciarSiVisible);
      if (inicioTimer) window.clearTimeout(inicioTimer);
    };
  }, [claveReproduccion, forzarReproduccion, onFinalizar]);

  useEffect(() => {
    if (estado !== "reproduciendo") {
      return;
    }

    const timerDesvanecer = window.setTimeout(() => {
      setEstado("desvaneciendo");
    }, DURACION_DESVANECIDO_MS);

    const timerFailsafe = window.setTimeout(() => {
      marcarIntroComoVista();
      setEstado("terminada");
      onFinalizar?.();
    }, DURACION_TOTAL_MS + 400);

    return () => {
      window.clearTimeout(timerDesvanecer);
      window.clearTimeout(timerFailsafe);
    };
  }, [estado, onFinalizar]);

  useEffect(() => {
    if (estado !== "desvaneciendo") {
      return;
    }

    const timerFinalizar = window.setTimeout(() => {
      marcarIntroComoVista();
      setEstado("terminada");
      onFinalizar?.();
    }, 550);

    return () => {
      window.clearTimeout(timerFinalizar);
    };
  }, [estado, onFinalizar]);

  function saltarIntro() {
    marcarIntroComoVista();
    setEstado("terminada");
    onFinalizar?.();
  }

  if (estado === "inicial" || estado === "terminada") {
    return null;
  }

  return (
    <div
      role="status"
      aria-label="Santa Claus volando en su trineo rumbo al buzón navideño"
      className={`fixed inset-0 z-50 overflow-hidden transition-opacity duration-500 ${
        estado === "desvaneciendo" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{
        background:
          "linear-gradient(180deg, #050b1a 0%, #0b1936 52%, #122949 85%, #16332c 100%)",
      }}
    >
      {/* Cielo estrellado */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {ESTRELLAS.map((estrella) => (
          <span
            key={estrella.id}
            className="star-twinkle absolute rounded-full bg-amber-100"
            style={{
              left: estrella.left,
              top: estrella.top,
              width: `${estrella.size}px`,
              height: `${estrella.size}px`,
              animationDelay: estrella.delay,
              boxShadow: "0 0 6px rgba(254, 243, 199, 0.85)",
            }}
          />
        ))}
      </div>

      {/* Luna llena brillante */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-8 right-8 h-24 w-24 rounded-full sm:top-12 sm:right-16 sm:h-36 sm:w-36"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, #fffef5 0%, #fef3c7 55%, #f5d47a 100%)",
          boxShadow:
            "0 0 40px 14px rgba(254, 243, 199, 0.35), 0 0 95px 32px rgba(253, 224, 71, 0.18)",
        }}
      >
        <span className="absolute top-6 left-6 h-4 w-4 rounded-full bg-amber-200/45 sm:top-9 sm:left-9 sm:h-6 sm:w-6" />
        <span className="absolute right-6 bottom-7 h-3 w-3 rounded-full bg-amber-300/35 sm:right-9 sm:bottom-10 sm:h-5 sm:w-5" />
        <span className="absolute top-12 right-5 h-2.5 w-2.5 rounded-full bg-amber-200/40 sm:top-16 sm:right-8 sm:h-3.5 sm:w-3.5" />
      </div>

      {/* Escena del vuelo de Santa */}
      <div
        aria-hidden="true"
        onAnimationEnd={(evento) => {
          if (evento.animationName === "sleigh-flight") {
            setEstado((prev) =>
              prev === "reproduciendo" ? "desvaneciendo" : prev,
            );
          }
        }}
        className="sleigh-flight pointer-events-none absolute top-[24%] left-0 sm:top-[22%]"
      >
            <div className="sleigh-bob">
              <svg
                viewBox="0 0 420 135"
                className="h-24 w-auto drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)] sm:h-32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Estela mágica dorada */}
                <path
                  d="M8 82 Q 40 72, 74 84"
                  stroke="#fde68a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeDasharray="4 6"
                  opacity="0.7"
                />
                <circle cx="24" cy="70" r="2.2" fill="#fef08a" opacity="0.85" />
                <circle cx="48" cy="92" r="1.8" fill="#fde68a" opacity="0.75" />

                {/* Patines del trineo */}
                <path
                  d="M52 104 H168 C184 104 192 94 188 84"
                  stroke="#eab308"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path d="M78 104 L82 90 M144 104 L148 90" stroke="#ca8a04" strokeWidth="3.5" />

                {/* Bolsa de regalos en el trineo */}
                <ellipse cx="88" cy="64" rx="22" ry="20" fill="#7c2d12" />
                <rect x="74" y="46" width="12" height="12" rx="2" fill="#16a34a" transform="rotate(-12 74 46)" />
                <rect x="86" y="42" width="11" height="11" rx="2" fill="#eab308" transform="rotate(10 86 42)" />

                {/* Cuerpo del trineo */}
                <path
                  d="M58 66 C56 84 68 92 84 92 H158 C172 92 178 78 172 64 C168 56 158 58 154 66 H102 C92 66 84 54 70 54 C62 54 58 60 58 66 Z"
                  fill="#b91c1c"
                  stroke="#facc15"
                  strokeWidth="2.5"
                />
                <path
                  d="M72 78 H160"
                  stroke="#fde047"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />

                {/* Santa Claus */}
                <circle cx="132" cy="56" r="13" fill="#dc2626" />
                <circle cx="135" cy="40" r="9.5" fill="#fed7aa" />
                {/* Barba y bigote */}
                <path
                  d="M128 42 C128 52 144 53 145 43 C142 47 132 47 128 42 Z"
                  fill="#ffffff"
                />
                <circle cx="138" cy="38" r="1.4" fill="#1c1917" />
                {/* Gorro de Santa */}
                <path d="M126 35 C128 24 140 23 146 31 L143 36 Z" fill="#dc2626" />
                <rect x="125" y="33" width="19" height="4" rx="2" fill="#ffffff" />
                <circle cx="125" cy="27" r="3" fill="#ffffff" />
                {/* Brazo sujetando riendas */}
                <path
                  d="M138 54 L156 50"
                  stroke="#dc2626"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <circle cx="157" cy="50" r="3" fill="#1c1917" />

                {/* Riendas doradas hacia los dos renos */}
                <path
                  d="M158 50 Q 212 64, 260 54 Q 308 46, 358 46"
                  stroke="#fde047"
                  strokeWidth="1.8"
                  fill="none"
                />

                {/* Reno trasero */}
                <g transform="translate(215, 28)">
                  {/* Piernas */}
                  <path
                    d="M18 46 L6 62 M26 46 L22 65 M44 45 L56 61 M50 44 L66 54"
                    stroke="#78350f"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Cuerpo */}
                  <ellipse cx="34" cy="39" rx="21" ry="11" fill="#92400e" />
                  {/* Cola */}
                  <path d="M13 36 L6 31" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
                  {/* Cuello y cabeza */}
                  <path d="M48 34 L58 20" stroke="#92400e" strokeWidth="8" strokeLinecap="round" />
                  <ellipse cx="62" cy="18" rx="9" ry="6" fill="#92400e" />
                  {/* Collar rojo */}
                  <path d="M46 31 L55 25" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
                  {/* Astas */}
                  <path
                    d="M58 13 L53 3 M55 8 L49 7 M62 12 L62 2 M62 7 L67 5"
                    stroke="#d6b48a"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="65" cy="17" r="1.3" fill="#1c1917" />
                  <circle cx="71" cy="18" r="2.2" fill="#451a03" />
                </g>

                {/* Reno delantero (Rodolfo con nariz roja brillante) */}
                <g transform="translate(312, 20)">
                  {/* Piernas */}
                  <path
                    d="M18 46 L5 61 M26 46 L20 66 M44 45 L58 60 M50 44 L68 52"
                    stroke="#78350f"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  {/* Cuerpo */}
                  <ellipse cx="34" cy="39" rx="21" ry="11" fill="#a14d17" />
                  {/* Cola */}
                  <path d="M13 36 L6 31" stroke="#fef3c7" strokeWidth="3" strokeLinecap="round" />
                  {/* Cuello y cabeza */}
                  <path d="M48 34 L58 20" stroke="#a14d17" strokeWidth="8" strokeLinecap="round" />
                  <ellipse cx="62" cy="18" rx="9" ry="6" fill="#a14d17" />
                  {/* Collar rojo con cascabel */}
                  <path d="M46 31 L55 25" stroke="#dc2626" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="52" cy="31" r="2.4" fill="#facc15" />
                  {/* Astas */}
                  <path
                    d="M58 13 L53 3 M55 8 L49 7 M62 12 L62 2 M62 7 L67 5"
                    stroke="#e7cba4"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="65" cy="17" r="1.3" fill="#1c1917" />
                  {/* Nariz brillante de Rodolfo */}
                  <circle cx="72" cy="18" r="5.5" fill="#ef4444" opacity="0.35" />
                  <circle cx="72" cy="18" r="2.8" fill="#ff2e2e" />
                </g>
              </svg>
            </div>
          </div>

          {/* Regalos soltados durante el vuelo */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {REGALOS_CAYENDO.map((regalo) => {
              const estilo = {
                left: regalo.left,
                top: regalo.top,
                animationDelay: regalo.delay,
                "--gift-drift": regalo.drift,
                "--gift-spin": regalo.spin,
              } as CSSProperties;

              return (
                <div key={regalo.id} style={estilo} className="gift-drop absolute">
                  <svg
                    viewBox="0 0 36 36"
                    className="h-8 w-8 drop-shadow-md sm:h-10 sm:w-10"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="5"
                      y="11"
                      width="26"
                      height="21"
                      rx="3"
                      fill={regalo.cajaColor}
                    />
                    <rect
                      x="3"
                      y="9"
                      width="30"
                      height="6"
                      rx="2"
                      fill={regalo.cajaColor}
                    />
                    <rect x="15.5" y="9" width="5" height="23" fill={regalo.cintaColor} />
                    <rect x="5" y="18" width="26" height="4" fill={regalo.cintaColor} />
                    <path
                      d="M18 9 C13 2 9 5 12 9 M18 9 C23 2 27 5 24 9"
                      stroke={regalo.cintaColor}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              );
            })}
          </div>

      {/* Silueta sutil de horizonte nevado y mensaje */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 flex flex-col items-center pb-10 text-center">
        <p className="font-serif text-lg font-semibold tracking-wide text-amber-100/95 sm:text-xl">
          ¡Santa Claus está llegando al buzón navideño!
        </p>
      </div>

      {/* Botón discreto para saltar */}
      <button
        type="button"
        onClick={saltarIntro}
        className="absolute right-4 bottom-4 cursor-pointer rounded-full border border-amber-200/35 bg-slate-950/55 px-3.5 py-1.5 text-xs font-medium text-amber-100 backdrop-blur-xs transition hover:bg-slate-900/80 focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none"
      >
        Saltar
      </button>
    </div>
  );
}
