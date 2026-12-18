import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT ?? "gdp-event-pwhfm3";
const COLECCION_CARTAS = "cartas";

export interface CartaFirestoreInput {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
}

export interface CartaRecientePublica {
  id: string;
  nombre: string;
  ciudad: string;
  respuesta: string;
  createdAt: string;
}

declare global {
  var __santaFirestoreClient: Firestore | undefined;
}

function obtenerFirestore(): Firestore {
  if (!globalThis.__santaFirestoreClient) {
    globalThis.__santaFirestoreClient = new Firestore({
      projectId: PROJECT_ID,
    });
  }

  return globalThis.__santaFirestoreClient;
}

function serializarCreatedAt(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (valor instanceof Date) {
    return valor.toISOString();
  }
  if (typeof valor === "string" && valor.trim()) {
    return valor;
  }
  if (
    valor &&
    typeof valor === "object" &&
    "toDate" in valor &&
    typeof (valor as { toDate?: unknown }).toDate === "function"
  ) {
    return (valor as { toDate: () => Date }).toDate().toISOString();
  }
  return new Date().toISOString();
}

export async function guardarCartaEnFirestore({
  nombre,
  ciudad,
  carta,
  respuesta,
}: CartaFirestoreInput): Promise<string> {
  const db = obtenerFirestore();
  const docRef = await db.collection(COLECCION_CARTAS).add({
    nombre,
    ciudad,
    carta,
    respuesta,
    createdAt: FieldValue.serverTimestamp(),
  });

  return docRef.id;
}

export async function obtenerCartasRecientesFirestore(
  limite = 20,
): Promise<CartaRecientePublica[]> {
  const db = obtenerFirestore();
  const snapshot = await db
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(limite)
    .select("nombre", "ciudad", "respuesta", "createdAt")
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt: serializarCreatedAt(data.createdAt),
    };
  });
}
