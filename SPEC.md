# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña en la que cualquier persona puede escribir una carta dirigida a Santa Claus indicando su nombre, su ciudad y su mensaje, y recibir al instante una respuesta cálida en formato de postal desde el Polo Norte, además de consultar las cartas enviadas recientemente en el buzón compartido.

La aplicación está diseñada desde el inicio con una arquitectura limpia y lista para producción en **Google Cloud Run**, permitiendo evolucionar fácilmente tanto la generación de respuestas (hacia un modelo de IA) como el almacenamiento (hacia una base de datos persistente).

---

## 2. Stack técnico

- **Framework**: Next.js `16.5.1` (App Router, Turbopack, `output: "standalone"`)
- **Lenguaje**: TypeScript (`^5`)
- **UI y estilos**: React `19.3.1` y Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`)
- **Calidad de código**: ESLint (`eslint-config-next`) y verificación estricta de tipos (`tsc --noEmit`)
- **Contenedor y despliegue**: Docker multi-etapa (`node:24-alpine`) configurado para escuchar en `0.0.0.0:8080` en **Google Cloud Run**

---

## 3. Funcionalidades

### Formulario de envío (panel izquierdo)
- Tres campos obligatorios con validación en cliente y servidor:
  - **Tu nombre** (máximo `80` caracteres).
  - **Tu ciudad** (máximo `80` caracteres).
  - **Tu carta para Santa** (máximo `500` caracteres, con contador en tiempo real `X / 500`).
- **Sugerencias rápidas**: chips interactivos (`Deseo familiar`, `Regalo especial`, `Saludo a Rodolfo`, `Gratitud y paz`) con íconos minimalistas monocromáticos (árbol, regalo, estrella y corazón) en tonos verde bosque y rojo carmesí con elevación suave (`-translate-y-[1px]`) y cambio de borde/color en `hover`, que rellenan o complementan el texto de la carta con un clic.
- **Botón limpiar y tarjeta del formulario**: la tarjeta del formulario usa un borde doble fino en dorado cálido (`#D4AF37`) sin franja rayada superior para dar protagonismo al elfo, e incluye junto al título un botón crema/dorado (`#F3E8D2`) con ícono de pluma para limpiar el texto de la carta.
- **Envío y retroalimentación**: botón principal **"Enviar carta al Polo Norte"** en rojo carmesí profundo (`#B91C1C` / `#C81E1E`) con texto crema (`#FFFDF7`), borde fino dorado (`#D4AF37`) y brillo dorado sutil al pasar el cursor (`hover`). Deshabilita el formulario durante `POST /api/carta` y mantiene una transición de espera mínima (`3600` ms) para apreciar completa la animación de envío.

### Postal de Santa (panel derecho — pestaña *"Postal de Santa"*)
- En estado vacío (*"Tu postal aparecerá aquí"*), muestra una estampilla postal clásica con bordes dentados e ilustración de pino navideño (`EstampillaPostalVacia`) y un matasellos circular tenue (*"CORREO AÉREO · POLO NORTE"*, `MatasellosTenue`) en la esquina superior derecha.
- Durante el envío, muestra un trineo navideño con un duende sosteniendo una carta con sello rojo desplazándose de izquierda a derecha hacia un pino del Polo Norte (`TrineoDuendeProgreso`) sincronizado sobre una barra de carga en degradado navideño (`3.5s ease-in-out`, sin números de porcentaje) junto al mensaje **"Despachando en el trineo..."**.
- Al recibir respuesta del servidor, renderiza la contestación de Santa sobre papel marfil con textura sutil (`.cotton-paper`), saludo inicial en tipografía serif destacada, cuerpo en líneas de papel, firma autógrafa vectorial (`FirmaSantaSvg`) con rúbrica y destello dorado, estampilla `NOEL / ★ 25¢` en rojo ladrillo (`#9A3412`), sello de lacre rojo con inicial `"S"` (`SelloLacreSanta`), resumen de la carta enviada (truncada por palabras completas en `crearExtractoCarta`) y botones de acción para **Descargar postal** (PNG generado con Canvas 2D), **Imprimir** (`@media print`) y **Escribir otra carta**.

### Cartas recientes (panel derecho — pestaña *"Cartas recientes"*)
- Consulta `GET /api/carta` al cargar la página y se actualiza automáticamente tras enviar una nueva carta.
- Muestra el listado ordenado de la carta más reciente a la más antigua (con un tope de `50` registros retenidos en memoria y hasta `20` devueltos por defecto).
- Permite expandir inline la respuesta de Santa (**"Leer respuesta de Santa"**) o abrir cualquier registro en la vista principal (**"Abrir como postal"**).

### Experiencia visual y adornos navideños
- **Animación de bienvenida al iniciar el navegador** (`IntroSantaTrineo`): al abrir la aplicación por primera vez en la sesión del navegador (`sessionStorage` con clave `correspondencia-santa:intro-trineo-v3`), se muestra una escena nocturna a pantalla completa con cielo estrellado y luna llena brillante donde Santa Claus viaja en su trineo tirado por dos renos de izquierda a derecha mientras deja caer regalos. La animación inicia únicamente cuando la pestaña está visible (`document.visibilityState === "visible"`), dura alrededor de `5.2` segundos (`4.6s` de vuelo + `0.55s` de desvanecimiento, sin superar el límite de 5–6 segundos), incluye un botón discreto **"Saltar"** y guarda la marca en `sessionStorage` solo al completarse o saltarse, revelando la página principal al desaparecer.
- **Fondo nocturno atmosférico** (`FondoNocturno` y `NieveFondo`): degradado radial azul medianoche profundo (`#16335b` → `#0d1f38` → `#071222`) con capa fija detrás del contenido (`fixed inset-0 z-0 pointer-events-none`) que combina una aurora boreal sutil difuminada (`12%`–`16%` de opacidad con desplazamiento lateral `aurora-drift`), `18` estrellas discretas en el tercio superior, copos de nieve ligeros (`20%`–`35%` de opacidad animados con `translate3d`, menos elementos en móvil) y un horizonte nevado responsivo (`clamp(76px, 12vw, 156px)`) con colinas oscuras, pinos laterales, cabaña lejana con dos ventanitas iluminadas en ámbar cálido y una línea de nieve tenue en primer plano.
- **Adornos en la página principal** (`AdornosNavidenos`):
  - **Guirnalda superior continua** (`GuirnaldaSuperior`): cable oscuro fino con `6` ondas naturales pegado al borde superior (`top: 0; left: 0; width: 100%; z-index: 10; pointer-events: none`) y `24` bombillas clásicas C7/C9 (`12` en móvil) alternando entre champán cálido (`#FEF3C7`), ámbar suave (`#F59E0B`) y destellos puntuales de rojo carmesí (`#DC2626`) con casquillo oscuro, halo difuso y parpadeo suave (`flicker` de `4s` entre `0.85` y `1`), con margen superior suficiente para despejar la insignia y el título.
  - Un **gorro de Navidad** (`GorroSanta`) colocado sobre la última letra `a` de la palabra **Santa** en el título principal.
  - Un **elfo** (`ElfoAsomado`) y un **duende** navideño (`DuendeAsomado`) asomándose respectivamente por detrás de la esquina superior izquierda del formulario y de la esquina superior derecha del buzón, con toda su cara visible, sus manos sujetando el borde y micro-animación al hacer `hover` en su tarjeta o al enviar una carta.
  - **Píldora superior y profundidad de tarjetas**: la insignia *"SERVICIO POSTAL DEL POLO NORTE"* luce un borde fino dorado cálido (`#D4AF37`), y ambas tarjetas crema flotan por encima del cielo nocturno (`z-10`) con sombras profundas y suaves para maximizar el contraste.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts        # Route Handlers GET y POST para /api/carta
│   │   ├── globals.css             # Estilos globales, paleta navideña, nieve y animaciones CSS
│   │   ├── layout.tsx              # Layout raíz con lang="es" y metadatos SEO
│   │   └── page.tsx                # Interfaz principal de dos paneles (formulario + buzón)
│   ├── components/
│   │   ├── AdornosNavidenos.tsx    # Guirnalda superior, gorro, elfo, duende, lacre y firma vectorial
│   │   ├── FondoNocturno.tsx       # Aurora boreal, estrellas, nieve y horizonte nevado con cabaña
│   │   ├── IntroSantaTrineo.tsx    # Animación de entrada (Santa, trineo, renos y regalos)
│   │   └── NieveFondo.tsx          # Partículas sutiles de nieve en el fondo
│   └── lib/
│       └── santa.ts                # Plantillas de respuesta (generarRespuesta) y almacén en memoria
├── public/                     # Activos estáticos servidos por Next.js
├── Dockerfile                  # Build multi-etapa de producción para Cloud Run (0.0.0.0:8080)
├── .dockerignore               # Exclusiones para contexto de Docker (node_modules, .next, .git, .env*)
├── .gcloudignore               # Exclusiones para despliegue con Google Cloud CLI
├── .gitignore                  # Ignorados estándar de Next.js y archivos .env*
├── next.config.ts              # Configuración de Next.js con output: "standalone"
├── package.json                # Dependencias y scripts (dev, build, start, lint)
├── tsconfig.json               # Configuración de TypeScript con alias @/* -> ./src/*
└── SPEC.md                     # Documentación de especificación del proyecto
```

---

## 5. Cómo correr en local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Ejecutar servidor de desarrollo**:
   ```bash
   npm run dev
   ```
   Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

3. **Verificar calidad y compilación de producción**:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

4. **Probar localmente el servidor `standalone`** (opcional, equivalente al contenedor):
   ```bash
   PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
   ```
   *(Recuerda copiar previamente `public` a `.next/standalone/public` y `.next/static` a `.next/standalone/.next/static` si ejecutas `server.js` fuera de Docker).*

---

## 6. Cómo desplegar en Cloud Run

El proyecto incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa escuchando en `0.0.0.0:8080` y los archivos `.dockerignore` / `.gcloudignore`.

### Opción A: Despliegue directo desde el código fuente
```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

### Opción B: Construir imagen con Docker / Cloud Build y desplegar
```bash
gcloud builds submit --tag gcr.io/TU_PROJECT_ID/correspondencia-santa

gcloud run deploy correspondencia-santa \
  --image gcr.io/TU_PROJECT_ID/correspondencia-santa \
  --platform managed \
  --region us-central1 \
  --port 8080 \
  --allow-unauthenticated
```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas mediante plantillas por ahora**: La función `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` elige entre 5 plantillas cálidas en español y se declara como `async` devolviendo `Promise<string>`. Esto permite sustituirla más adelante por una llamada a un modelo de IA sin alterar `src/app/api/carta/route.ts`.
- **Almacenamiento en memoria del servidor**: Las cartas y respuestas se guardan en un arreglo en memoria respaldado en `globalThis.__santaCartasStore` (limitado a `50` registros recientes). Se eligió para evitar dependencias de base de datos en esta primera versión y mantener el estado entre recargas en desarrollo; en Cloud Run cada instancia mantiene su propia memoria efímera.
- **Route Handler `GET` dinámico en Next.js 16**: Con `cacheComponents: true` activo en `next.config.ts`, `GET /api/carta` invoca `await connection()` de `next/server` y devuelve `Cache-Control: no-store` para garantizar que la pestaña **"Cartas recientes"** nunca reciba una respuesta prerenderizada estáticamente.
- **Tipografías del sistema sin descargas externas en build**: En `src/app/layout.tsx` y `src/app/globals.css` se utilizan pilas tipográficas locales en lugar de `next/font/google` para que `npm run build` dentro del `Dockerfile` funcione de manera fiable incluso sin acceso a internet durante la compilación.
- **Animación de bienvenida sin bloqueo SSR, condicionada a pestaña visible y con `sessionStorage`**: `IntroSantaTrineo` parte en estado `"inicial"` (no renderiza capa bloqueante en SSR), espera a que `document.visibilityState === "visible"` para no desperdiciar la animación en pestañas en segundo plano (por ejemplo durante Fast Refresh), utiliza animaciones CSS aceleradas por GPU (`transform` y `opacity`) con temporizadores independientes más respaldo `onAnimationEnd` (~5.2 s totales), y solo escribe `correspondencia-santa:intro-trineo-v3` en `sessionStorage` cuando la animación termina o el usuario pulsa **"Saltar"**. Las animaciones ambientales de fondo (`NieveFondo`, `aurora-drift`, `star-twinkle`, `bulb-flicker`) respetan `prefers-reduced-motion`.
- **Salida `standalone` y usuario sin privilegios en Docker**: Se habilitó `output: "standalone"` y una etapa `runner` en `Dockerfile` que ejecuta bajo el usuario `nextjs` (`UID 1001`) exponiendo el puerto `8080`, reduciendo el tamaño de imagen y cumpliendo con las recomendaciones de seguridad de Cloud Run.

---

## 8. Pendientes

- [ ] **Conectar un modelo de IA para generar las respuestas de Santa**: Integrar la SDK de IA (por ejemplo, Gemini API / Vertex AI) dentro de `generarRespuesta` en `src/lib/santa.ts`, conservando las plantillas actuales como respaldo ante fallos o cuotas.
- [ ] **Persistencia permanente de las cartas**: Reemplazar el almacén en memoria (`globalThis.__santaCartasStore`) por una base de datos gestionada (como Cloud Firestore, Cloud SQL o Supabase) para conservar las cartas entre reinicios e instancias escaladas en Cloud Run.
- [ ] **Moderación y protección anti-abuso**: Añadir filtrado de contenido inapropiado y limitación de tasa (*rate limiting*) en `POST /api/carta` antes de habilitar un buzón público persistente con IA.
