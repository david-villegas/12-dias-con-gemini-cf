export const MAX_CARTA_CARACTERES = 500;
export const MAX_NOMBRE_CARACTERES = 80;
export const MAX_CIUDAD_CARACTERES = 80;
const MAX_CARTAS_GUARDADAS = 50;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRegistro {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  fechaIso: string;
}

type PlantillaRespuesta = (params: {
  nombre: string;
  ciudad: string;
  extracto: string;
}) => string;

const PLANTILLAS_SANTA: PlantillaRespuesta[] = [
  ({ nombre, ciudad, extracto }) =>
    `Querido/a ${nombre},

¡Ho, ho, ho! Acabo de recibir tu carta aquí en el Polo Norte mientras revisaba los mapas de vuelo rumbo a ${ciudad}. Muchas gracias por tomarte el tiempo de escribirme y compartir tus palabras conmigo ("${extracto}").

Los elfos del taller se pusieron muy contentos al leer tu mensaje y ya están preparando cada detalle con muchísimo cariño. Incluso Rodolfo se acercó a la ventana con su nariz brillante para asegurarse de que nuestra ruta sobre ${ciudad} esté completamente despejada esta Nochebuena.

Sigue conservando esa alegría e ilusión en tu corazón. ¡Nos vemos muy pronto cuando el trineo surque el cielo nocturno!

Con todo mi cariño navideño,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `Estimado/a ${nombre},

Qué alegría tan grande encontrar tu sobre junto a la chimenea del Polo Norte, viajando desde ${ciudad}. Te agradezco de corazón por esta carta tan especial ("${extracto}").

Aquí en el taller nevado no paramos de sonreír: los elfos terminan de pulir los últimos juguetes entre villancicos y chocolate caliente, mientras yo reviso el trineo para que todo esté listo para pasar por ${ciudad}. Rodolfo ya está calentando motores y prometió iluminar cada rincón del camino.

Nunca dejes de creer en la magia de los pequeños gestos. ¡Te mando un abrazo enorme lleno de espíritu navideño!

Con afecto desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `¡Hola, ${nombre}!

¡Ho, ho, ho! Qué maravilla recibir noticias tuyas desde ${ciudad}. Leí cada línea de tu carta ("${extracto}") y quiero darte las gracias por enviarme tus buenos deseos hasta estas tierras cubiertas de nieve.

En cuanto llegó el correo aéreo, reuní a los elfos para anotar tu mensaje en nuestro gran libro dorado. El trineo ya reluce bajo la aurora boreal y Rodolfo tiene su nariz más luminosa que nunca, listo para guiarnos directo hacia ${ciudad} en la noche más mágica del año.

Deseo que estos días estén llenos de paz, risas y momentos inolvidables junto a quienes más quieres.

Con muchísimo cariño,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `Querido/a ${nombre} de ${ciudad},

Gracias por enviarme tu carta hasta el Polo Norte. Me emocionó muchísimo leer lo que me contaste ("${extracto}"), y te aseguro que tus palabras iluminaron todo nuestro taller hoy.

Los elfos ya guardaron tu carta en el cofre especial de deseos, y justo ahora estamos cargando el trineo entre campanas y cascabeles. Rodolfo me pidió que te envíe un saludo especial: tiene marcada en su brújula una parada muy importante en ${ciudad}.

Cuídate mucho, comparte sonrisas y mantén viva la magia de la Navidad.

Tu amigo de siempre,
Santa Claus`,

  ({ nombre, ciudad, extracto }) =>
    `¡Muy felices fiestas, ${nombre}!

Desde mi escritorio cubierto de escarcha en el Polo Norte, te agradezco enormemente por tu carta enviada desde ${ciudad} ("${extracto}"). Cada mensaje que llega hasta aquí hace que el invierno se sienta mucho más cálido.

Mientras los elfos envuelven regalos con lazos rojos y dorados, yo afinaba las riendas del trineo junto a Rodolfo. Ya confirmamos las coordenadas de ${ciudad} para asegurarnos de no perdernos ni un solo tejado cuando llegue la Nochebuena.

Gracias por hacerme parte de tu Navidad. ¡Te envío un abrazo gigante y mis mejores deseos!

Con todo cariño,
Santa Claus`,
];

function crearExtractoCarta(carta: string): string {
  const limpia = carta.replace(/\s+/g, " ").trim();
  if (limpia.length <= 72) {
    return limpia;
  }

  const recorte = limpia.slice(0, 69);
  const ultimoEspacio = recorte.lastIndexOf(" ");
  const base = ultimoEspacio > 20 ? recorte.slice(0, ultimoEspacio) : recorte;

  return `${base.replace(/[,.;:!?]+$/, "").trimEnd()}...`;
}

/**
 * Genera la respuesta navideña de Santa a partir de los datos de la carta.
 *
 * Esta función está aislada deliberadamente con firma asíncrona para poder
 * reemplazar las plantillas por una llamada a un modelo de IA en el futuro
 * sin modificar el contrato del endpoint `/api/carta`.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const extracto = crearExtractoCarta(carta);

  const indiceAleatorio = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantilla = PLANTILLAS_SANTA[indiceAleatorio];

  return plantilla({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    extracto,
  });
}

declare global {
  var __santaCartasStore: CartaRegistro[] | undefined;
}

function obtenerAlmacen(): CartaRegistro[] {
  if (!globalThis.__santaCartasStore) {
    globalThis.__santaCartasStore = [];
  }
  return globalThis.__santaCartasStore;
}

export function guardarCarta(
  datos: CartaInput & { respuesta: string },
): CartaRegistro {
  const registro: CartaRegistro = {
    id: crypto.randomUUID(),
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    carta: datos.carta,
    respuesta: datos.respuesta,
    fechaIso: new Date().toISOString(),
  };

  const almacen = obtenerAlmacen();
  almacen.unshift(registro);

  if (almacen.length > MAX_CARTAS_GUARDADAS) {
    almacen.length = MAX_CARTAS_GUARDADAS;
  }

  return registro;
}

export function obtenerCartasRecientes(limite = 20): CartaRegistro[] {
  return obtenerAlmacen().slice(0, limite);
}
