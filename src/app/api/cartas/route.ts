import { NextResponse, connection } from "next/server";
import { obtenerCartasRecientesFirestore } from "@/lib/firestore";

const LIMITE_CARTAS_RECIENTES = 20;

export async function GET() {
  await connection();

  try {
    const cartas = await obtenerCartasRecientesFirestore(
      LIMITE_CARTAS_RECIENTES,
    );

    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("Error al consultar las cartas recientes en Firestore:", error);
    return NextResponse.json(
      {
        error:
          "No fue posible consultar el buzón de cartas recientes en este momento.",
      },
      {
        status: 500,
        headers: {
          "Cache-Control": "no-store",
        },
      },
    );
  }
}
