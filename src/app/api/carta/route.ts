import { GoogleGenAI } from "@google/genai";
import { NextResponse, connection } from "next/server";
import { guardarCartaEnFirestore } from "@/lib/firestore";
import {
  MAX_CARTA_CARACTERES,
  MAX_CIUDAD_CARACTERES,
  MAX_NOMBRE_CARACTERES,
  guardarCarta,
  obtenerCartasRecientes,
} from "@/lib/santa";

const MODELO_GEMINI = "gemini-3.8-flash";
const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT ?? "gdp-event-pwhfm3";
const LOCATION = "global";

const ai = new GoogleGenAI({
  vertexai: true,
  project: PROJECT_ID,
  location: LOCATION,
});

interface CartaPayload {
  nombre?: unknown;
  ciudad?: unknown;
  carta?: unknown;
}

async function generarRespuestaConSanta({
  nombre,
  ciudad,
  carta,
}: {
  nombre: string;
  ciudad: string;
  carta: string;
}): Promise<string> {
  const result = await ai.models.generateContent({
    model: MODELO_GEMINI,
    config: {
      systemInstruction:
        "Eres Santa Claus respondiendo cartas desde el Polo Norte en español con un humor sarcástico, ingenioso y muy buen onda, como un amigo con siglos de experiencia que ya lo ha visto todo. " +
        "Usa ironía ligera y cómplice sobre el caos logístico de diciembre, el frío polar o lo dudoso de haberse portado bien todo el año, pero asegurando siempre un fondo cálido, amable y festivo (nunca hiriente). " +
        "Estructura tu respuesta exactamente en 4 bloques separados por un salto de línea doble (máximo 40 palabras por párrafo): " +
        "1) Un saludo breve con un toque de humor seco. " +
        "2) Un primer párrafo corto comentando con ironía amable su ciudad y evaluando con ojo crítico pero cariñoso lo que pidió o contó en su carta. " +
        "3) Un segundo párrafo corto mencionando alguna queja divertida de los elfos por las horas extra o a Rodolfo pidiendo aumento antes de salir en el trineo. " +
        "4) Una despedida cálida y cómplice seguida de un salto de línea simple y la firma 'Santa Claus'. " +
        "Reglas estrictas: texto plano únicamente; no uses Markdown, asteriscos ni comillas innecesarias.",
      temperature: 0.85,
      maxOutputTokens: 2048,
      thinkingConfig: {
        thinkingBudget: 0,
      },
    },
    contents: `Nombre: ${nombre}\nCiudad: ${ciudad}\nCarta para Santa: ${carta}`,
  });

  const texto = result.text?.trim();
  if (!texto) {
    throw new Error("El modelo no devolvió texto en la respuesta.");
  }

  return texto;
}

export async function GET() {
  await connection();

  const cartas = obtenerCartasRecientes();
  return NextResponse.json(
    { cartas },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );
}

export async function POST(request: Request) {
  let cuerpo: CartaPayload;

  try {
    cuerpo = (await request.json()) as CartaPayload;
  } catch {
    return NextResponse.json(
      { error: "El formato de la solicitud debe ser JSON válido." },
      { status: 400 },
    );
  }

  if (
    typeof cuerpo.nombre !== "string" ||
    typeof cuerpo.ciudad !== "string" ||
    typeof cuerpo.carta !== "string"
  ) {
    return NextResponse.json(
      {
        error:
          "Los campos nombre, ciudad y carta son obligatorios y deben ser texto.",
      },
      { status: 400 },
    );
  }

  const nombre = cuerpo.nombre.trim();
  const ciudad = cuerpo.ciudad.trim();
  const carta = cuerpo.carta.trim();

  if (!nombre || !ciudad || !carta) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu ciudad y tu carta para Santa antes de enviarla.",
      },
      { status: 400 },
    );
  }

  if (nombre.length > MAX_NOMBRE_CARACTERES) {
    return NextResponse.json(
      {
        error: `Tu nombre no puede superar los ${MAX_NOMBRE_CARACTERES} caracteres.`,
      },
      { status: 400 },
    );
  }

  if (ciudad.length > MAX_CIUDAD_CARACTERES) {
    return NextResponse.json(
      {
        error: `Tu ciudad no puede superar los ${MAX_CIUDAD_CARACTERES} caracteres.`,
      },
      { status: 400 },
    );
  }

  if (carta.length > MAX_CARTA_CARACTERES) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_CARTA_CARACTERES} caracteres.`,
      },
      { status: 400 },
    );
  }

  let respuesta: string;
  try {
    respuesta = await generarRespuestaConSanta({ nombre, ciudad, carta });
  } catch (error) {
    console.error("Error al generar la respuesta de Santa con Vertex AI:", error);
    return NextResponse.json(
      {
        error:
          "No fue posible recibir la respuesta de Santa desde el Polo Norte en este momento. Inténtalo de nuevo más tarde.",
      },
      { status: 500 },
    );
  }

  let firestoreId: string | undefined;
  try {
    firestoreId = await guardarCartaEnFirestore({
      nombre,
      ciudad,
      carta,
      respuesta,
    });
  } catch (firestoreError) {
    console.error(
      "Error al guardar la carta en Firestore (la respuesta igual se mostrará al usuario):",
      firestoreError,
    );
  }

  const registroMemoria = guardarCarta({ nombre, ciudad, carta, respuesta });
  const registro = firestoreId
    ? { ...registroMemoria, id: firestoreId }
    : registroMemoria;

  return NextResponse.json(
    {
      carta: registro,
      respuesta,
    },
    { status: 201 },
  );
}
