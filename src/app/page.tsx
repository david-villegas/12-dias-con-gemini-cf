"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";
import {
  DuendeAsomado,
  ElfoAsomado,
  EstampillaPostalVacia,
  FirmaSantaSvg,
  GorroSanta,
  GuirnaldaSuperior,
  MatasellosTenue,
  SelloLacreSanta,
  TrineoDuendeProgreso,
} from "@/components/AdornosNavidenos";
import { FondoNocturno } from "@/components/FondoNocturno";
import { IntroSantaTrineo } from "@/components/IntroSantaTrineo";

const MAX_CARTA_CARACTERES = 500;
const TIEMPO_MINIMO_ENTREGA_MS = 3600;

interface CartaRegistro {
  id: string;
  nombre: string;
  ciudad: string;
  carta?: string;
  respuesta: string;
  fechaIso: string;
}

interface CartaRecienteApi {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

function mapearCartasRecientes(lista: unknown): CartaRegistro[] {
  if (!Array.isArray(lista)) {
    return [];
  }

  return lista.map((item: CartaRecienteApi) => ({
    id: item.id,
    nombre: item.nombre,
    ciudad: item.ciudad,
    respuesta: item.respuesta,
    fechaIso: item.createdAt,
  }));
}

type IconoSugerencia = "arbol" | "regalo" | "estrella" | "corazon";

interface SugerenciaRapida {
  etiqueta: string;
  texto: string;
  icono: IconoSugerencia;
  tono: "verde" | "rojo";
}

const SUGERENCIAS_RAPIDAS: SugerenciaRapida[] = [
  {
    etiqueta: "Deseo familiar",
    texto:
      "Querido Santa, este año deseo mucha salud, unión y momentos felices junto a toda mi familia.",
    icono: "arbol",
    tono: "verde",
  },
  {
    etiqueta: "Regalo especial",
    texto:
      "Hola Santa, me esforcé mucho este año y me encantaría recibir un libro de aventuras o un juego para compartir en casa.",
    icono: "regalo",
    tono: "rojo",
  },
  {
    etiqueta: "Saludo a Rodolfo",
    texto:
      "Querido Santa, mándale un abrazo gigante a Rodolfo y diles a los elfos que admiro muchísimo todo su trabajo en el taller.",
    icono: "estrella",
    tono: "rojo",
  },
  {
    etiqueta: "Gratitud y paz",
    texto:
      "Querido Santa, te escribo para darte las gracias por las alegrías de este año y pedir mucha paz para mi ciudad.",
    icono: "corazon",
    tono: "verde",
  },
];

function IconoChip({ tipo }: { tipo: IconoSugerencia }) {
  switch (tipo) {
    case "arbol":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path d="M8 1.5 L4 7 H6 L3 11.5 H13 L10 7 H12 L8 1.5 Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M8 11.5 V14.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "regalo":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <rect x="2.5" y="6.5" width="11" height="7.5" rx="1.2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2 5 H14 V6.5 H2 Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 5 V14" stroke="currentColor" strokeWidth="1.3" />
          <path d="M8 5 C6.5 2.5 4.8 3.2 5.6 5 M8 5 C9.5 2.5 11.2 3.2 10.4 5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "estrella":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path d="M8 1.8 L9.8 5.8 L14.2 6.2 L10.9 9.1 L11.9 13.4 L8 11.1 L4.1 13.4 L5.1 9.1 L1.8 6.2 L6.2 5.8 Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        </svg>
      );
    case "corazon":
      return (
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0" fill="none" aria-hidden="true">
          <path d="M8 13.5 C8 13.5 2.5 10.1 2.5 6.1 C2.5 4.2 3.9 2.8 5.6 2.8 C6.7 2.8 7.5 3.4 8 4.2 C8.5 3.4 9.3 2.8 10.4 2.8 C12.1 2.8 13.5 4.2 13.5 6.1 C13.5 10.1 8 13.5 8 13.5 Z" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" />
        </svg>
      );
  }
}

type PestanaBuzon = "postal" | "recientes";

function formatearFecha(fechaIso: string): string {
  const fecha = new Date(fechaIso);
  if (Number.isNaN(fecha.getTime())) {
    return "Hace un momento";
  }

  return new Intl.DateTimeFormat("es-ES", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(fecha);
}

interface PartesRespuesta {
  saludo: string;
  parrafos: string[];
  despedida: string;
  firma: string;
}

const PATRON_FIRMA_SANTA = /^[-–—\s]*santa\s+claus[.!]?$/i;

function normalizarFirma(texto: string): string {
  return PATRON_FIRMA_SANTA.test(texto) ? "Santa Claus" : texto;
}

function separarPartesRespuesta(respuesta: string): PartesRespuesta {
  const bloques = respuesta
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  if (bloques.length === 0) {
    return { saludo: "", parrafos: [], despedida: "", firma: "Santa Claus" };
  }

  const saludo = bloques[0];
  if (bloques.length === 1) {
    return { saludo, parrafos: [], despedida: "", firma: "" };
  }

  const ultimo = bloques[bloques.length - 1];
  const lineasUltimo = ultimo
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  if (lineasUltimo.length >= 2) {
    return {
      saludo,
      parrafos: bloques.slice(1, -1),
      despedida: lineasUltimo.slice(0, -1).join("\n"),
      firma: normalizarFirma(lineasUltimo[lineasUltimo.length - 1]),
    };
  }

  if (lineasUltimo.length === 1 && PATRON_FIRMA_SANTA.test(lineasUltimo[0])) {
    const penultimo = bloques.length >= 3 ? bloques[bloques.length - 2] : "";
    const tieneDespedidaSeparada =
      bloques.length >= 3 && penultimo.length <= 140 && !penultimo.includes("\n");

    return {
      saludo,
      parrafos: tieneDespedidaSeparada
        ? bloques.slice(1, -2)
        : bloques.slice(1, -1),
      despedida: tieneDespedidaSeparada ? penultimo : "",
      firma: "Santa Claus",
    };
  }

  return {
    saludo,
    parrafos: bloques.slice(1),
    despedida: "",
    firma: "",
  };
}

function envolverTextoCanvas(
  ctx: CanvasRenderingContext2D,
  texto: string,
  maxWidth: number,
): string[] {
  const palabras = texto.split(/\s+/);
  const lineas: string[] = [];
  let actual = "";

  for (const palabra of palabras) {
    const prueba = actual ? `${actual} ${palabra}` : palabra;
    if (ctx.measureText(prueba).width > maxWidth && actual) {
      lineas.push(actual);
      actual = palabra;
    } else {
      actual = prueba;
    }
  }

  if (actual) {
    lineas.push(actual);
  }
  return lineas;
}

function descargarPostalComoImagen(postal: CartaRegistro) {
  const partes = separarPartesRespuesta(postal.respuesta);
  const width = 1080;
  const paddingX = 92;
  const maxWidth = width - paddingX * 2;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Calcular altura dinámica según el contenido
  ctx.font = "28px Georgia, serif";
  const lineasParrafos = partes.parrafos.map((p) =>
    envolverTextoCanvas(ctx, p, maxWidth),
  );
  const totalLineasCuerpo = lineasParrafos.reduce(
    (acc, arr) => acc + arr.length,
    0,
  );
  const height = Math.max(
    1180,
    560 + totalLineasCuerpo * 42 + partes.parrafos.length * 24 + 260,
  );

  canvas.width = width;
  canvas.height = height;

  // Borde exterior de correo aéreo
  ctx.fillStyle = "#143628";
  ctx.fillRect(0, 0, width, height);

  ctx.save();
  for (let x = -height; x < width + height; x += 64) {
    ctx.fillStyle = "#B91C1C";
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 22, 0);
    ctx.lineTo(x + 22 - height, height);
    ctx.lineTo(x - height, height);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FCFAF2";
    ctx.beginPath();
    ctx.moveTo(x + 22, 0);
    ctx.lineTo(x + 34, 0);
    ctx.lineTo(x + 34 - height, height);
    ctx.lineTo(x + 22 - height, height);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Hoja de papel marfil interior
  const margin = 24;
  ctx.fillStyle = "#FFFCF7";
  ctx.fillRect(margin, margin, width - margin * 2, height - margin * 2);

  ctx.strokeStyle = "rgba(212, 175, 55, 0.45)";
  ctx.lineWidth = 3;
  ctx.strokeRect(
    margin + 14,
    margin + 14,
    width - (margin + 14) * 2,
    height - (margin + 14) * 2,
  );

  // Encabezado postal
  ctx.fillStyle = "#143628";
  ctx.fillRect(paddingX, 82, 310, 38);
  ctx.fillStyle = "#F4DC8B";
  ctx.font = "bold 16px sans-serif";
  ctx.fillText("CORREO AÉREO · POLO NORTE", paddingX + 18, 107);

  ctx.fillStyle = "#44403C";
  ctx.font = "22px sans-serif";
  ctx.fillText(`Para: ${postal.nombre} · ${postal.ciudad}`, paddingX, 152);
  ctx.fillStyle = "#78716C";
  ctx.font = "18px sans-serif";
  ctx.fillText(`Matasellos: ${formatearFecha(postal.fechaIso)}`, paddingX, 182);

  // Estampilla vintage arriba a la derecha
  const stampX = width - paddingX - 102;
  const stampY = 76;
  ctx.fillStyle = "#FDF4E7";
  ctx.fillRect(stampX, stampY, 102, 118);
  ctx.strokeStyle = "#9A3412";
  ctx.setLineDash([4, 4]);
  ctx.lineWidth = 2.5;
  ctx.strokeRect(stampX, stampY, 102, 118);
  ctx.setLineDash([]);
  ctx.fillStyle = "#9A3412";
  ctx.font = "bold 15px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("NOEL", stampX + 51, stampY + 26);
  ctx.font = "38px serif";
  ctx.fillText("🎅", stampX + 51, stampY + 74);
  ctx.font = "bold 15px sans-serif";
  ctx.fillText("★ 25¢", stampX + 51, stampY + 104);
  ctx.textAlign = "left";

  // Línea divisoria
  ctx.strokeStyle = "#E7E5E4";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(paddingX, 218);
  ctx.lineTo(width - paddingX, 218);
  ctx.stroke();

  // Saludo en serif
  let y = 278;
  ctx.fillStyle = "#143628";
  ctx.font = "bold 36px Georgia, serif";
  ctx.fillText(partes.saludo, paddingX, y);
  y += 58;

  // Cuerpo de la carta
  ctx.fillStyle = "#292524";
  ctx.font = "28px Georgia, serif";
  for (const lineas of lineasParrafos) {
    for (const linea of lineas) {
      ctx.fillText(linea, paddingX, y);
      y += 42;
    }
    y += 22;
  }

  // Despedida y firma de Santa Claus
  if (partes.despedida) {
    y += 8;
    ctx.fillStyle = "#57534E";
    ctx.font = "italic 26px Georgia, serif";
    ctx.fillText(partes.despedida, paddingX, y);
    y += 56;
  }

  if (partes.firma) {
    ctx.fillStyle = "#B91C1C";
    ctx.font = "italic bold 48px Georgia, 'Times New Roman', serif";
    ctx.fillText(partes.firma, paddingX, y);
    ctx.strokeStyle = "#B91C1C";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(paddingX + 4, y + 14);
    ctx.bezierCurveTo(
      paddingX + 74,
      y + 6,
      paddingX + 180,
      y + 8,
      paddingX + 275,
      y + 13,
    );
    ctx.stroke();
  }

  // Sello de lacre rojo en la esquina inferior derecha
  const sealX = width - paddingX - 52;
  const sealY = height - 118;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 46, 0, Math.PI * 2);
  ctx.fillStyle = "#B91C1C";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(sealX, sealY, 35, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(254, 243, 199, 0.55)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = "#FEF3C7";
  ctx.font = "bold 38px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("S", sealX, sealY + 13);
  ctx.textAlign = "left";

  const nombreArchivo = postal.nombre
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const enlace = document.createElement("a");
  enlace.download = `postal-de-santa-${nombreArchivo || "navidad"}.png`;
  enlace.href = canvas.toDataURL("image/png");
  enlace.click();
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");
  const [enviando, setEnviando] = useState(false);
  const [errorFormulario, setErrorFormulario] = useState<string | null>(null);

  const [postalActual, setPostalActual] = useState<CartaRegistro | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaRegistro[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [errorRecientes, setErrorRecientes] = useState<string | null>(null);
  const [cartaExpandidaId, setCartaExpandidaId] = useState<string | null>(null);

  const cargarCartasRecientes = useCallback(async () => {
    setErrorRecientes(null);

    try {
      const respuesta = await fetch("/api/cartas", {
        method: "GET",
        cache: "no-store",
      });

      if (!respuesta.ok) {
        throw new Error("No se pudieron cargar las cartas recientes.");
      }

      const datos = (await respuesta.json()) as { cartas?: CartaRecienteApi[] };
      setCartasRecientes(mapearCartasRecientes(datos.cartas));
    } catch {
      setErrorRecientes(
        "No fue posible consultar el buzón de cartas recientes en este momento.",
      );
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    let cancelado = false;

    async function inicializarBuzon() {
      try {
        const respuesta = await fetch("/api/cartas", {
          method: "GET",
          cache: "no-store",
        });

        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar las cartas recientes.");
        }

        const datos = (await respuesta.json()) as {
          cartas?: CartaRecienteApi[];
        };
        if (!cancelado) {
          setCartasRecientes(mapearCartasRecientes(datos.cartas));
        }
      } catch {
        if (!cancelado) {
          setErrorRecientes(
            "No fue posible consultar el buzón de cartas recientes en este momento.",
          );
        }
      } finally {
        if (!cancelado) {
          setCargandoRecientes(false);
        }
      }
    }

    void inicializarBuzon();

    return () => {
      cancelado = true;
    };
  }, []);

  function aplicarSugerencia(textoSugerencia: string) {
    setErrorFormulario(null);
    const actual = carta.trim();
    const esPlantillaExistente = SUGERENCIAS_RAPIDAS.some(
      (item) => item.texto === actual,
    );

    if (!actual || esPlantillaExistente) {
      setCarta(textoSugerencia.slice(0, MAX_CARTA_CARACTERES));
      return;
    }

    const combinada = `${actual} ${textoSugerencia}`.slice(
      0,
      MAX_CARTA_CARACTERES,
    );
    setCarta(combinada);
  }

  async function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setErrorFormulario(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setErrorFormulario(
        "Por favor completa tu nombre, tu ciudad y tu carta para Santa.",
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_CARACTERES) {
      setErrorFormulario(
        `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`,
      );
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    const inicio = Date.now();

    try {
      const respuesta = await fetch("/api/carta", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          carta: cartaLimpia,
        }),
      });

      const datos = (await respuesta.json()) as {
        carta?: CartaRegistro;
        respuesta?: string;
        error?: string;
      };

      const transcurrido = Date.now() - inicio;
      if (transcurrido < TIEMPO_MINIMO_ENTREGA_MS) {
        await new Promise((resolve) =>
          setTimeout(resolve, TIEMPO_MINIMO_ENTREGA_MS - transcurrido),
        );
      }

      const respuestaTexto = datos.respuesta ?? datos.carta?.respuesta;
      const cartaPostal: CartaRegistro | undefined = datos.carta
        ? {
          ...datos.carta,
          respuesta: respuestaTexto ?? datos.carta.respuesta,
        }
        : respuestaTexto
          ? {
            id: crypto.randomUUID(),
            nombre: nombreLimpio,
            ciudad: ciudadLimpia,
            carta: cartaLimpia,
            respuesta: respuestaTexto,
            fechaIso: new Date().toISOString(),
          }
          : undefined;

      if (!respuesta.ok || !cartaPostal) {
        setErrorFormulario(
          datos.error ??
          "Ocurrió un problema al enviar tu carta. Inténtalo de nuevo.",
        );
        return;
      }

      setPostalActual(cartaPostal);
      setCarta("");
      await cargarCartasRecientes();
    } catch {
      setErrorFormulario(
        "No pudimos comunicarnos con el Polo Norte. Verifica tu conexión e inténtalo otra vez.",
      );
    } finally {
      setEnviando(false);
    }
  }

  const caracteresRestantes = MAX_CARTA_CARACTERES - carta.length;

  return (
    <div className="relative flex-1 px-4 pt-6 pb-6 sm:px-6 sm:pt-8 sm:pb-10 lg:px-8">
      <IntroSantaTrineo />
      <FondoNocturno />
      <GuirnaldaSuperior />
      <div className="relative z-10 mx-auto max-w-6xl">
        <header className="no-print mt-12 mb-16 text-center sm:mt-14 sm:mb-20">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/80 bg-[#0b2319]/85 px-4 py-1.5 text-xs font-semibold tracking-wider text-[#F4DC8B] uppercase shadow-[0_0_18px_rgba(212,175,55,0.2)]">
            <span className="text-[#D4AF37]" aria-hidden="true">✦</span>
            Servicio Postal del Polo Norte
            <span className="text-[#D4AF37]" aria-hidden="true">✦</span>
          </div>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-amber-50 sm:text-4xl lg:text-5xl">
            La Correspondencia de Sant
            <span className="relative inline-block">
              a
              <GorroSanta />
            </span>
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-emerald-100/90 sm:text-base">
            Escribe tu carta desde cualquier ciudad, envíala directo al taller
            nevado y recibe al instante una postal firmada por Santa Claus.
          </p>
        </header>

        <main className="grid grid-cols-1 items-start gap-24 lg:grid-cols-12 lg:gap-8">
          {/* Panel izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="no-print group relative lg:col-span-5"
          >
            <ElfoAsomado activo={enviando} />
            <div className="relative z-10 overflow-hidden rounded-2xl border border-[#D4AF37]/50 bg-[#fcf8ef] p-1.5 shadow-[0_28px_65px_-14px_rgba(2,8,20,0.72),0_10px_28px_-8px_rgba(2,8,20,0.5)]">
              <div className="rounded-[12px] border border-[#D4AF37]/30 p-4 sm:p-6">
                <div className="mb-5 flex items-start justify-between gap-3">
                  <div>
                    <h2
                      id="titulo-formulario"
                      className="font-serif text-2xl font-bold text-[#143628]"
                    >
                      Escribe tu carta
                    </h2>
                    <p className="mt-1 text-sm text-stone-700">
                      Completa los tres campos para enviarla en el trineo.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setCarta("");
                      if (errorFormulario) setErrorFormulario(null);
                    }}
                    disabled={enviando || carta.length === 0}
                    title={
                      carta.length > 0
                        ? "Limpiar carta"
                        : "Escribe tu carta con calma"
                    }
                    aria-label="Limpiar carta"
                    className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#D4AF37]/45 bg-[#F3E8D2] text-[#7A541C] shadow-xs transition hover:border-[#D4AF37] hover:bg-[#EBDCBE] hover:text-[#5C3D12] focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:outline-none disabled:cursor-default disabled:opacity-75"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
                      <path d="M16 8L2 22" />
                      <path d="M17.5 15H9" />
                    </svg>
                  </button>
                </div>

                <form onSubmit={manejarEnvio} className="space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="nombre"
                      className="mb-1.5 block text-sm font-semibold text-stone-900"
                    >
                      Tu nombre
                    </label>
                    <input
                      id="nombre"
                      name="nombre"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="name"
                      value={nombre}
                      onChange={(e) => {
                        setNombre(e.target.value);
                        if (errorFormulario) setErrorFormulario(null);
                      }}
                      placeholder="Ej. Sofía Martínez"
                      disabled={enviando}
                      className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900 placeholder:text-stone-400 shadow-xs transition focus:border-[#9e2a2b] focus:ring-2 focus:ring-[#9e2a2b]/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-stone-100"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ciudad"
                      className="mb-1.5 block text-sm font-semibold text-stone-900"
                    >
                      Tu ciudad
                    </label>
                    <input
                      id="ciudad"
                      name="ciudad"
                      type="text"
                      required
                      maxLength={80}
                      autoComplete="address-level2"
                      value={ciudad}
                      onChange={(e) => {
                        setCiudad(e.target.value);
                        if (errorFormulario) setErrorFormulario(null);
                      }}
                      placeholder="Ej. Bogotá, Madrid, Monterrey..."
                      disabled={enviando}
                      className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base text-stone-900 placeholder:text-stone-400 shadow-xs transition focus:border-[#9e2a2b] focus:ring-2 focus:ring-[#9e2a2b]/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-stone-100"
                    />
                  </div>

                  <div>
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <label
                        htmlFor="carta"
                        className="block text-sm font-semibold text-stone-900"
                      >
                        Tu carta para Santa
                      </label>
                      <span
                        className={`text-xs font-semibold tabular-nums ${caracteresRestantes <= 40
                          ? "text-[#9e2a2b]"
                          : "text-stone-600"
                          }`}
                      >
                        {carta.length} / {MAX_CARTA_CARACTERES}
                      </span>
                    </div>

                    <textarea
                      id="carta"
                      name="carta"
                      rows={5}
                      required
                      maxLength={MAX_CARTA_CARACTERES}
                      value={carta}
                      onChange={(e) => {
                        setCarta(e.target.value);
                        if (errorFormulario) setErrorFormulario(null);
                      }}
                      placeholder="Cuéntale a Santa tus deseos, agradecimientos o un saludo para los elfos y Rodolfo..."
                      disabled={enviando}
                      className="w-full resize-y rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-base leading-relaxed text-stone-900 placeholder:text-stone-400 shadow-xs transition focus:border-[#9e2a2b] focus:ring-2 focus:ring-[#9e2a2b]/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-stone-100"
                    />
                  </div>

                  <div>
                    <p className="mb-2 text-xs font-semibold tracking-wide text-stone-700 uppercase">
                      Sugerencias rápidas
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {SUGERENCIAS_RAPIDAS.map((sugerencia) => (
                        <button
                          key={sugerencia.etiqueta}
                          type="button"
                          disabled={enviando}
                          onClick={() => aplicarSugerencia(sugerencia.texto)}
                          className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition duration-200 hover:-translate-y-[1px] hover:shadow-xs active:translate-y-0 focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${sugerencia.tono === "rojo"
                            ? "border-[#B91C1C]/25 bg-red-50/70 text-[#8F1D1D] hover:border-[#B91C1C] hover:bg-[#B91C1C] hover:text-[#FFFDF7]"
                            : "border-[#143628]/25 bg-emerald-50/90 text-[#143628] hover:border-[#D4AF37] hover:bg-[#143628] hover:text-[#FFFDF7]"
                            }`}
                        >
                          <IconoChip tipo={sugerencia.icono} />
                          <span>{sugerencia.etiqueta}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {errorFormulario && (
                    <div
                      role="alert"
                      className="rounded-xl border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-900"
                    >
                      {errorFormulario}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={enviando}
                    className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-[#D4AF37]/75 bg-[#B91C1C] px-5 py-3.5 text-base font-semibold text-[#FFFDF7] shadow-md transition duration-200 hover:border-[#D4AF37] hover:bg-[#C81E1E] hover:shadow-[0_0_20px_rgba(212,175,55,0.42)] focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-wait disabled:bg-[#B91C1C]/75"
                  >
                    {enviando ? (
                      <>
                        <span
                          className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"
                          aria-hidden="true"
                        />
                        Los elfos están entregando tu carta...
                      </>
                    ) : (
                      <>
                        <span>Enviar carta al Polo Norte</span>
                        <span aria-hidden="true">🛷</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Panel derecho: Buzón postal navideño */}
          <section
            aria-labelledby="titulo-buzon"
            className="group relative lg:col-span-7"
          >
            <DuendeAsomado activo={enviando} />
            <div className="relative z-10 overflow-hidden rounded-2xl border border-[#D4AF37]/45 bg-[#fcf8ef] shadow-[0_28px_65px_-14px_rgba(2,8,20,0.72),0_10px_28px_-8px_rgba(2,8,20,0.5)]">
              <div className="no-print border-b border-stone-200/90 bg-[#f4ecdc] px-5 pt-5 pb-4 sm:px-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#9e2a2b] uppercase">
                      Oficina Postal · Polo Norte
                    </p>
                    <h2
                      id="titulo-buzon"
                      className="font-serif text-2xl font-bold text-[#143628]"
                    >
                      Buzón postal navideño
                    </h2>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Vistas del buzón"
                    className="inline-flex rounded-xl border border-stone-300/80 bg-white/80 p-1 shadow-xs"
                  >
                    <button
                      type="button"
                      role="tab"
                      id="tab-postal"
                      aria-selected={pestanaActiva === "postal"}
                      aria-controls="panel-postal"
                      onClick={() => setPestanaActiva("postal")}
                      className={`cursor-pointer rounded-lg px-3.5 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-[#143628] focus-visible:outline-none ${pestanaActiva === "postal"
                        ? "bg-[#143628] text-white shadow-xs"
                        : "text-stone-700 hover:bg-stone-100"
                        }`}
                    >
                      Postal de Santa
                    </button>
                    <button
                      type="button"
                      role="tab"
                      id="tab-recientes"
                      aria-selected={pestanaActiva === "recientes"}
                      aria-controls="panel-recientes"
                      onClick={() => setPestanaActiva("recientes")}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition focus-visible:ring-2 focus-visible:ring-[#143628] focus-visible:outline-none ${pestanaActiva === "recientes"
                        ? "bg-[#143628] text-white shadow-xs"
                        : "text-stone-700 hover:bg-stone-100"
                        }`}
                    >
                      <span>Cartas recientes</span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold tabular-nums ${pestanaActiva === "recientes"
                          ? "bg-amber-300 text-[#143628]"
                          : "bg-stone-200 text-stone-800"
                          }`}
                      >
                        {cartasRecientes.length}
                      </span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-5 sm:p-7">
                {pestanaActiva === "postal" ? (
                  <div
                    id="panel-postal"
                    role="tabpanel"
                    aria-labelledby="tab-postal"
                  >
                    {enviando ? (
                      <div className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#D4AF37]/45 bg-[#fffdf8] p-8 text-center">
                        <TrineoDuendeProgreso />
                        <p className="font-serif text-xl font-bold text-[#143628]">
                          Despachando en el trineo...
                        </p>
                        <p className="mt-2 max-w-md text-sm text-stone-600">
                          Un duende lleva tu carta en el trineo rumbo al taller
                          del Polo Norte para que Santa la responda.
                        </p>
                      </div>
                    ) : postalActual ? (
                      (() => {
                        const partes = separarPartesRespuesta(
                          postalActual.respuesta,
                        );
                        return (
                          <article className="postal-imprimible airmail-frame rounded-2xl p-2 shadow-lg">
                            <div className="cotton-paper relative rounded-xl px-5 pt-5 pb-7 sm:px-7 sm:pt-7 sm:pb-9">
                              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4">
                                <div>
                                  <span className="inline-block rounded-md bg-[#143628] px-2.5 py-1 text-[11px] font-bold tracking-wider text-amber-200 uppercase">
                                    Correo Aéreo · Polo Norte
                                  </span>
                                  <p className="mt-2 text-sm text-stone-600">
                                    Para:{" "}
                                    <strong className="text-stone-900">
                                      {postalActual.nombre}
                                    </strong>{" "}
                                    · {postalActual.ciudad}
                                  </p>
                                  <p className="text-xs text-stone-500">
                                    Matasellos:{" "}
                                    {formatearFecha(postalActual.fechaIso)}
                                  </p>
                                </div>

                                {/* Sello postal decorativo con contraste vintage mejorado */}
                                <div
                                  className="flex items-center gap-3"
                                  aria-hidden="true"
                                >
                                  <div className="hidden h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-dashed border-[#9A3412]/65 text-center text-[9px] font-bold tracking-tight text-[#9A3412] sm:flex">
                                    <span>POLO</span>
                                    <span>NORTE</span>
                                    <span>24 DIC</span>
                                  </div>
                                  <div className="flex h-16 w-14 flex-col items-center justify-between rounded-sm border-2 border-dotted border-[#9A3412]/75 bg-gradient-to-b from-[#FDF3E3] to-[#F7E5C8] p-1.5 text-center shadow-xs">
                                    <span className="text-[9px] font-extrabold tracking-wider text-[#9A3412] uppercase">
                                      NOEL
                                    </span>
                                    <span className="text-xl leading-none">
                                      🎅
                                    </span>
                                    <span className="text-[9px] font-extrabold text-[#9A3412]">
                                      ★ 25¢
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="paper-lines mt-5 space-y-4 rounded-lg px-1 py-1">
                                {partes.saludo && (
                                  <p className="font-serif text-xl font-bold tracking-tight text-[#143628] sm:text-2xl">
                                    {partes.saludo}
                                  </p>
                                )}

                                {partes.parrafos.map((parrafo, indice) => (
                                  <p
                                    key={indice}
                                    className="font-serif text-base leading-8 text-stone-800 sm:text-[17px]"
                                  >
                                    {parrafo}
                                  </p>
                                ))}

                                {(partes.despedida || partes.firma) && (
                                  <div className="pt-2">
                                    {partes.despedida && (
                                      <p className="font-serif text-base italic text-stone-700">
                                        {partes.despedida}
                                      </p>
                                    )}
                                    {partes.firma &&
                                      (partes.firma.toLowerCase() ===
                                        "santa claus" ? (
                                        <FirmaSantaSvg />
                                      ) : (
                                        <p className="mt-1 inline-block -rotate-1 font-serif text-2xl leading-tight font-bold italic text-[#B91C1C] sm:text-3xl">
                                          {partes.firma}
                                        </p>
                                      ))}
                                  </div>
                                )}
                              </div>

                              {postalActual.carta && (
                                <div className="mt-6 rounded-xl border border-stone-200 bg-[#f8f2e4] p-3.5 pr-16 text-xs text-stone-700 sm:pr-20">
                                  <span className="font-semibold text-stone-900">
                                    Tu carta enviada:
                                  </span>{" "}
                                  “{postalActual.carta}”
                                </div>
                              )}

                              {/* Acciones discretas al pie de la postal */}
                              <div className="no-print mt-4 flex flex-wrap items-center gap-2 pr-16 sm:pr-20">
                                <button
                                  type="button"
                                  onClick={() =>
                                    descargarPostalComoImagen(postalActual)
                                  }
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#D4AF37]/60 bg-[#FBF4E4] px-3 py-1.5 text-xs font-semibold text-[#7A541C] transition hover:-translate-y-[1px] hover:border-[#D4AF37] hover:bg-[#F5E7C8] focus-visible:ring-2 focus-visible:ring-[#D4AF37] focus-visible:outline-none"
                                >
                                  <svg
                                    viewBox="0 0 16 16"
                                    className="h-3.5 w-3.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d="M8 2.5 V10.5 M5 7.5 L8 10.5 L11 7.5 M2.5 13 H13.5" />
                                  </svg>
                                  Descargar postal
                                </button>

                                <button
                                  type="button"
                                  onClick={() => window.print()}
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-stone-300 bg-white/80 px-3 py-1.5 text-xs font-semibold text-stone-700 transition hover:-translate-y-[1px] hover:border-stone-400 hover:bg-stone-50 focus-visible:ring-2 focus-visible:ring-[#143628] focus-visible:outline-none"
                                >
                                  <svg
                                    viewBox="0 0 16 16"
                                    className="h-3.5 w-3.5"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <path d="M4.5 5.5 V2.5 H11.5 V5.5 M4.5 11 H3 A1.5 1.5 0 0 1 1.5 9.5 V7 A1.5 1.5 0 0 1 3 5.5 H13 A1.5 1.5 0 0 1 14.5 7 V9.5 A1.5 1.5 0 0 1 13 11 H11.5 M4.5 9.5 H11.5 V13.5 H4.5 Z" />
                                  </svg>
                                  Imprimir
                                </button>

                                <button
                                  type="button"
                                  onClick={() => {
                                    setPostalActual(null);
                                    setCarta("");
                                    setErrorFormulario(null);
                                    const campoCarta =
                                      document.getElementById("carta");
                                    if (campoCarta instanceof HTMLElement) {
                                      campoCarta.focus();
                                      campoCarta.scrollIntoView({
                                        behavior: "smooth",
                                        block: "center",
                                      });
                                    }
                                  }}
                                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#143628]/25 bg-emerald-50/70 px-3 py-1.5 text-xs font-semibold text-[#143628] transition hover:-translate-y-[1px] hover:border-[#143628] hover:bg-[#143628] hover:text-[#FFFDF7] focus-visible:ring-2 focus-visible:ring-[#143628] focus-visible:outline-none"
                                >
                                  Escribir otra carta
                                </button>
                              </div>

                              <SelloLacreSanta />
                            </div>
                          </article>
                        );
                      })()
                    ) : (
                      <div className="relative flex min-h-[360px] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-stone-300 bg-[#fffdf8] p-8 text-center">
                        <MatasellosTenue />
                        <EstampillaPostalVacia />
                        <h3 className="font-serif text-xl font-bold text-[#143628]">
                          Tu postal aparecerá aquí
                        </h3>
                        <p className="mt-2 max-w-md text-sm leading-relaxed text-stone-600">
                          Completa el formulario de la izquierda y pulsa{" "}
                          <strong className="text-stone-800">
                            “Enviar carta al Polo Norte”
                          </strong>
                          . Santa leerá tu mensaje y te responderá en formato de
                          postal navideña.
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    id="panel-recientes"
                    role="tabpanel"
                    aria-labelledby="tab-recientes"
                  >
                    {cargandoRecientes ? (
                      <div className="flex min-h-[300px] items-center justify-center text-sm font-medium text-stone-600">
                        Abriendo el registro del buzón...
                      </div>
                    ) : errorRecientes ? (
                      <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-center">
                        <p className="text-sm font-medium text-red-900">
                          {errorRecientes}
                        </p>
                        <button
                          type="button"
                          onClick={() => void cargarCartasRecientes()}
                          className="mt-3 cursor-pointer rounded-lg bg-[#9e2a2b] px-4 py-2 text-xs font-semibold text-white hover:bg-[#822021]"
                        >
                          Reintentar
                        </button>
                      </div>
                    ) : cartasRecientes.length === 0 ? (
                      <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-stone-300 bg-[#fffdf8] p-8 text-center">
                        <span className="mb-3 text-3xl" aria-hidden="true">
                          📬
                        </span>
                        <h3 className="font-serif text-lg font-bold text-[#143628]">
                          El buzón todavía está vacío
                        </h3>
                        <p className="mt-1.5 max-w-sm text-sm text-stone-600">
                          Sé la primera persona en enviar una carta al Polo
                          Norte hoy.
                        </p>
                      </div>
                    ) : (
                      <ul className="space-y-3.5">
                        {cartasRecientes.map((item) => {
                          const expandida = cartaExpandidaId === item.id;
                          return (
                            <li
                              key={item.id}
                              className="rounded-xl border border-stone-200 bg-[#fffdf8] p-4 shadow-xs transition hover:border-amber-700/30"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span className="font-semibold text-[#143628]">
                                    {item.nombre}
                                  </span>
                                  <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-900">
                                    {item.ciudad}
                                  </span>
                                </div>
                                <span className="text-xs text-stone-500">
                                  {formatearFecha(item.fechaIso)}
                                </span>
                              </div>

                              {item.carta && (
                                <p className="mt-2.5 text-sm leading-relaxed text-stone-700">
                                  “{item.carta}”
                                </p>
                              )}

                              <div className="mt-3 flex flex-wrap items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setCartaExpandidaId(
                                      expandida ? null : item.id,
                                    )
                                  }
                                  className="cursor-pointer text-xs font-semibold text-[#9e2a2b] underline-offset-2 hover:underline"
                                >
                                  {expandida
                                    ? "Ocultar respuesta de Santa"
                                    : "Leer respuesta de Santa"}
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPostalActual(item);
                                    setPestanaActiva("postal");
                                  }}
                                  className="cursor-pointer text-xs font-semibold text-[#143628] underline-offset-2 hover:underline"
                                >
                                  Abrir como postal
                                </button>
                              </div>

                              {expandida && (
                                <div className="mt-3 rounded-lg border border-amber-200 bg-[#fcf8ef] p-3.5 font-serif text-sm leading-relaxed whitespace-pre-line text-stone-800">
                                  {item.respuesta}
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
