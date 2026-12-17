import type { Localized } from "@/lib/i18n";
import coverMakerShots from "./screenshots/cover-maker.json";

/** Alt text (what the picture shows) and caption (why it matters) of each screenshot. */
const coverMakerShotText: Record<string, { alt: Localized; caption: Localized }> = {
  mixer: {
    alt: {
      es: "Mezclador de Cover_Maker con seis pistas (voz, guitarra, batería, bajo, piano y resto), cada una con su forma de onda de color, botones M y S, panorama y volumen; la guitarra está silenciada.",
      en: "Cover_Maker's mixer with six tracks (vocals, guitar, drums, bass, piano and other), each with its coloured waveform, M and S buttons, pan and volume; the guitar is muted.",
    },
    caption: {
      es: "Mezclador: silencia, aísla, panoramiza y compara cada stem.",
      en: "Mixer: mute, solo, pan and compare every stem.",
    },
  },
  practice: {
    alt: {
      es: "Panel de práctica bajo el mezclador: perillas de tono, afinación fina y tempo, metrónomo, cuenta atrás, entrenador de velocidad del 70 al 100 % y marcadores de sección Intro, Verse, Chorus y Outro.",
      en: "Practice panel under the mixer: pitch, fine tune and tempo knobs, click, count-in, a speed trainer from 70 to 100 % and Intro, Verse, Chorus and Outro section markers.",
    },
    caption: {
      es: "Práctica: tono y tempo en tiempo real, metrónomo, secciones y entrenador de velocidad.",
      en: "Practice: real-time pitch and tempo, click, sections and a speed trainer.",
    },
  },
  loop: {
    alt: {
      es: "Mezclador con un bucle de 0:19 a 0:29 resaltado en naranja sobre la forma de onda de la mezcla y la pantalla del transporte con BPM, tonalidad y afinación.",
      en: "Mixer with a loop from 0:19 to 0:29 highlighted in orange over the mix waveform and the transport display with BPM, key and tuning.",
    },
    caption: {
      es: "Bucles ajustados a compases, con BPM, tonalidad y afinación detectados.",
      en: "Bar-snapped loops, with detected BPM, key and tuning.",
    },
  },
  meters: {
    alt: {
      es: "Mezclador reproduciendo un bucle de práctica en la menor, con los medidores LED de cada pista encendidos, la voz a −6 dB y la batería panoramizada a la izquierda.",
      en: "Mixer playing a practice loop in A minor, with every track's LED meters lit, the vocals at −6 dB and the drums panned left.",
    },
    caption: {
      es: "Medidores LED por pista, panorama y comparación A/B.",
      en: "Per-track LED meters, pan and A/B comparison.",
    },
  },
  "new-job": {
    alt: {
      es: "Pantalla de nuevo trabajo: zona para soltar archivos o pegar un enlace, una canción de ejemplo en la lista, voz y guitarra seleccionadas y la opción de exportar la canción sin ellas.",
      en: "New job screen: a drop zone for files or a pasted link, an example song in the list, vocals and guitar selected and the option to export the song without them.",
    },
    caption: {
      es: "Nuevo trabajo: suelta canciones o pega un enlace y elige qué stems quitar o extraer.",
      en: "New job: drop songs or paste a link and pick which stems to remove or extract.",
    },
  },
  queue: {
    alt: {
      es: "Cola con un trabajo terminado: seis stems y una canción de ejemplo con su forma de onda y un enlace al mezclador.",
      en: "Queue with one finished job: six stems and an example song with its waveform and a link to the mixer.",
    },
    caption: {
      es: "Cola: sigue cada canción mientras se separa y se exporta.",
      en: "Queue: follow every song as it is separated and exported.",
    },
  },
  "quick-start": {
    alt: {
      es: "Asistente del primer arranque en su tercer paso, Modelos: recomienda un modelo para el equipo y ofrece probarlo con una canción de ejemplo con licencia CC BY 4.0.",
      en: "First-run assistant on its third step, Models: it recommends a model for the PC and offers to try it on an example song licensed CC BY 4.0.",
    },
    caption: {
      es: "Primer arranque: tus primeros stems en minutos con una canción de ejemplo CC BY.",
      en: "First run: your first stems in minutes with a CC BY example song.",
    },
  },
};

export type Screenshot = {
  /** Image in public/, per language. `npm run screenshots` refreshes Cover_Maker's. */
  src: Localized;
  width: number;
  height: number;
  alt: Localized;
  caption: Localized;
};

export type FeatureGroup = {
  title: Localized;
  items: Localized<string[]>;
  /** Small picture shown under the group title. */
  image?: Screenshot;
};

export type ProjectLink = { label: Localized; href: string };

export type Project = {
  slug: string;
  name: string;
  /** Context above the name: course, research group. */
  kicker?: Localized;
  tagline: Localized;
  /** One line under the tagline, for the card and the page. */
  summary: Localized;
  description: Localized<string[]>;
  features: FeatureGroup[];
  /** Technologies, shown as chips on the project page. */
  stack?: string[];
  requirements?: Localized<string[]>;
  /** GitHub repository, "owner/name". */
  repo: string;
  /** Version shown on the card and the page. */
  version?: string;
  /** Shown in place of the version while there is no release. */
  status?: Localized;
  /** Fixed download links of a desktop app. */
  download?: { installer: string; release: string };
  /** Other header buttons (live app, DOI, release); the first one is the primary button. */
  links?: ProjectLink[];
  platforms?: Localized<string[]>;
  licence?: string;
  tags: Localized<string[]>;
  /** Square icon in public/, shown on the card and the project page. */
  icon: string;
  /** Open Graph image in public/ (1200×630 PNG); otherwise one is drawn in the site's look. */
  ogImage?: string;
  screenshots: Screenshot[];
  /** Class that gives the card and the page the project's own look (see globals.css). */
  theme?: string;
  /** Shown on the project page, below the requirements. */
  notice?: Localized;
};

/** A screenshot in public/projects/, the same in both languages. */
const screenshot = (path: string, width: number, height: number, alt: Localized, caption: Localized): Screenshot => ({
  src: { es: `/projects/${path}`, en: `/projects/${path}` },
  width,
  height,
  alt,
  caption,
});

/** A picture of SwipeSort's mock-up, per language (`npm run swipesort` refreshes them). */
const swipeSortShot = (name: string, alt: Localized, caption: Localized): Screenshot => ({
  src: { es: `/projects/swipesort/${name}-es.webp`, en: `/projects/swipesort/${name}-en.webp` },
  width: 1920,
  height: 1200,
  alt,
  caption,
});

type Shot = (typeof coverMakerShots)[number];
const withText = (shot: Shot): Screenshot => ({ ...shot, ...coverMakerShotText[shot.name] });
const lcd = coverMakerShots.find((shot) => shot.name === "lcd")!;

export const projects: Project[] = [
  {
    slug: "cover-maker",
    icon: "/projects/cover-maker/logo.svg",
    ogImage: "/projects/cover-maker/og.png",
    theme: "theme-tape",
    name: "Cover_Maker",
    version: "0.4.0",
    tagline: {
      es: "El estudio del músico de covers",
      en: "The cover musician's studio",
    },
    summary: {
      es: "Separa cualquier canción en stems, practica encima y llévala a tu DAW. Gratis, de código abierto y 100 % en local.",
      en: "Split any song into stems, practise over it and take it to your DAW. Free, open source and 100 % local.",
    },
    description: {
      es: [
        "Cover_Maker separa una canción en voz, guitarra, batería, bajo, piano y resto, o te da la canción \"sin X\": la pista de acompañamiento sin el instrumento que tocas. Después puedes practicar encima con cambio de tono y tempo en tiempo real, bucles por compases y metrónomo, y exportar la sesión a tu DAW.",
        "Todo se procesa en tu ordenador, sin cuenta ni telemetría. La interfaz está en seis idiomas (español, inglés, portugués de Brasil, francés, alemán e italiano) y el primer arranque te guía con una canción de ejemplo con licencia CC BY.",
      ],
      en: [
        "Cover_Maker splits a song into vocals, guitar, drums, bass, piano and other, or gives you the song \"without X\": the backing track without the instrument you play. Then you can practise over it with real-time pitch and tempo, bar-snapped loops and a click, and export the session to your DAW.",
        "Everything runs on your computer, with no account and no telemetry. The interface comes in six languages (English, Spanish, Brazilian Portuguese, French, German and Italian), and the first run walks you through it with a CC BY example song.",
      ],
    },
    features: [
      {
        title: { es: "Separar", en: "Separate" },
        items: {
          es: [
            "Voz, guitarra, batería, bajo, piano y resto: extrae los stems, quítalos (\"la canción sin X\") o ambas cosas.",
            "Voz principal y coros por separado.",
            "Archivos locales, enlaces de vídeo pegados y listas de reproducción enteras.",
            "Catálogo de modelos con la licencia de cada uno. Todo en local, sin cuenta ni telemetría.",
          ],
          en: [
            "Vocals, guitar, drums, bass, piano and other: extract the stems, remove them (\"the song without X\") or both.",
            "Lead and backing vocals on their own.",
            "Local files, pasted video links and whole playlists.",
            "Model catalogue showing each model's licence. 100 % local, with no account or telemetry.",
          ],
        },
      },
      {
        title: { es: "Practicar", en: "Practise" },
        image: {
          ...lcd,
          alt: {
            es: "Pantalla del transporte: posición 00:21.3 de 00:39.4, 75 BPM al 75 %, tonalidad Fa sostenido, afinación ±0 y entrenador de velocidad al 75 %.",
            en: "Transport display: position 00:21.3 of 00:39.4, 75 BPM at 75 %, key F sharp, tuning ±0 and the speed trainer at 75 %.",
          },
          caption: { es: "", en: "" },
        },
        items: {
          es: [
            "Mezclador con panorama, medidores LED, comparación A/B y bucle.",
            "Detección de tonalidad, afinación y BPM.",
            "Tono de ±12 semitonos y tempo del 50 al 150 %, en tiempo real.",
            "Bucles ajustados a compases, cuenta atrás, metrónomo y entrenador de velocidad.",
          ],
          en: [
            "Mixer with pan, LED meters, A/B comparison and loop.",
            "Key, tuning and BPM detection.",
            "Pitch ±12 semitones and tempo from 50 to 150 %, in real time.",
            "Bar-snapped loops, count-in, click and a speed trainer.",
          ],
        },
      },
      {
        title: { es: "Producir", en: "Produce" },
        items: {
          es: [
            "Exporta la sesión a REAPER o DAWproject.",
            "Audio a MIDI por stem.",
            "Plugin VST3 y script para REAPER.",
            "Biblioteca con carpetas vigiladas, importación de listas y fuentes Creative Commons.",
          ],
          en: [
            "Export the session to REAPER or DAWproject.",
            "Audio to MIDI per stem.",
            "VST3 plugin and REAPER script.",
            "Library with watched folders, playlist import and Creative Commons sources.",
          ],
        },
      },
    ],
    requirements: {
      es: [
        "Windows 10 u 11 de 64 bits.",
        "GPU NVIDIA opcional para ir más rápido; también funciona con la CPU.",
        "Conexión a internet en el primer arranque (descarga el entorno de ejecución y los modelos que elijas).",
      ],
      en: [
        "Windows 10 or 11, 64-bit.",
        "Optional NVIDIA GPU for speed; it also runs on the CPU.",
        "An internet connection on first launch (it downloads the runtime and the models you pick).",
      ],
    },
    repo: "asanzhuerta/Cover_Maker",
    download: {
      installer: "https://github.com/asanzhuerta/Cover_Maker/releases/latest/download/Cover_Maker_x64-setup.exe",
      release: "https://github.com/asanzhuerta/Cover_Maker/releases/latest",
    },
    platforms: { es: ["Windows"], en: ["Windows"] },
    licence: "MIT",
    tags: { es: ["stems", "práctica", "DAW", "VST3"], en: ["stems", "practice", "DAW", "VST3"] },
    screenshots: coverMakerShots.filter((shot) => shot.name in coverMakerShotText).map(withText),
    notice: {
      es: "Usa solo audio que tengas derecho a procesar. Los modelos de IA se descargan desde su origen tras aceptar su licencia; algunos son de uso no comercial.",
      en: "Only use audio you have the right to process. AI models are downloaded from their source after you accept their licence; some are for non-commercial use only.",
    },
  },
  {
    slug: "swipesort",
    icon: "/projects/swipesort/logo.svg",
    ogImage: "/projects/swipesort/og.png",
    theme: "theme-deck",
    name: "SwipeSort",
    status: { es: "En desarrollo", en: "In development" },
    tagline: {
      es: "Ordena tu disco como si fuera Tinder",
      en: "Sort your drive as if it were Tinder",
    },
    summary: {
      es: "Una app de escritorio para vaciar carpetas desordenadas carta a carta, que avisa antes de que mover algo lo rompa. De código abierto y 100 % en local.",
      en: "A desktop app to empty messy folders card by card, warning you before a move breaks something. Open source and 100 % local.",
    },
    description: {
      es: [
        "SwipeSort convierte una carpeta llena de cosas en una baraja. Cada archivo sale como una carta con su vista previa y lo que hace falta saber para decidir: de dónde vino, quién lo usa y si se podría recuperar. Con las flechas del teclado se queda, se mueve, se aparta o se deja para luego, y mientras tanto se va formando una estructura de carpetas con sentido.",
        "La parte difícil es mover sin romper. Un proyecto de REAPER guarda la ruta de sus audios, incluso dentro del estado de los plugins; un acceso directo, un entorno de Python o un worktree de git también dependen de dónde está cada cosa. SwipeSort buscará esos vínculos, reparará los que pueda comprobar y bloqueará el resto explicando el motivo. Ahora mismo está en fase de diseño: la especificación está escrita y hay una maqueta que se puede probar.",
      ],
      en: [
        "SwipeSort turns a cluttered folder into a deck. Each file comes up as a card with a preview and what you need to know to decide: where it came from, what uses it and whether you could get it back. With the arrow keys you keep it, move it, set it aside or leave it for later, and a folder structure that makes sense takes shape along the way.",
        "The hard part is moving without breaking. A REAPER project stores the path of its audio files, even inside the state of its plugins; a shortcut, a Python environment or a git worktree also depend on where things are. SwipeSort will look for those links, repair the ones it can verify and block the rest, saying why. It is at the design stage: the specification is written and there is a mock-up you can try.",
      ],
    },
    features: [
      {
        title: { es: "Decidir", en: "Decide" },
        items: {
          es: [
            "Cuatro decisiones con las flechas, con botones o arrastrando la carta.",
            "Vista previa de imágenes, documentos, audio, vídeo, tablaturas y proyectos.",
            "Un proyecto entero es una sola carta; los archivos parecidos se agrupan.",
            "Duplicados lado a lado, comparados por contenido.",
          ],
          en: [
            "Four decisions with the arrow keys, with buttons or by dragging the card.",
            "Previews of images, documents, audio, video, tabs and projects.",
            "A whole project is a single card, and similar files are grouped.",
            "Duplicates side by side, compared by content.",
          ],
        },
      },
      {
        title: { es: "Mover sin romper", en: "Move without breaking" },
        items: {
          es: [
            "Busca quién depende de cada archivo antes de moverlo.",
            "Repara accesos directos, proyectos de REAPER y worktrees de git, y comprueba el resultado.",
            "Lo que no puede comprobar no se mueve, y explica por qué.",
          ],
          en: [
            "Finds what depends on each file before moving it.",
            "Repairs shortcuts, REAPER projects and git worktrees, then checks the result.",
            "What it cannot verify does not move, and it says why.",
          ],
        },
      },
      {
        title: { es: "Sin sustos", en: "No surprises" },
        items: {
          es: [
            "Nada se borra en el momento: pasa por una carpeta de revisión y por la Papelera.",
            "Las decisiones se aplican por lotes, tras un resumen que se puede corregir.",
            "Cada cambio queda anotado y se puede deshacer.",
            "Sin cuenta, sin telemetría y sin subir nada.",
          ],
          en: [
            "Nothing is deleted on the spot: it goes through a review folder and the Recycle Bin.",
            "Decisions are applied in batches, after a summary you can correct.",
            "Every change is recorded and can be undone.",
            "No account, no telemetry and no uploads.",
          ],
        },
      },
    ],
    stack: ["Rust", "Tauri 2", "Svelte 5", "TypeScript", "SQLite"],
    repo: "asanzhuerta/SwipeSort",
    links: [{ label: { es: "Probar la maqueta", en: "Try the mock-up" }, href: "/projects/swipesort/maqueta.html" }],
    platforms: { es: ["Windows"], en: ["Windows"] },
    licence: "MIT",
    tags: { es: ["Rust", "Tauri", "archivos", "duplicados"], en: ["Rust", "Tauri", "files", "duplicates"] },
    screenshots: [
      swipeSortShot(
        "carta",
        {
          es: "Maqueta de SwipeSort: carta con una foto de una playa, su tamaño y fecha, el aviso de que es la única copia y la carpeta propuesta; debajo, los botones Fuera, Luego, Mover y Se queda.",
          en: "SwipeSort mock-up: a card with a beach photo, its size and date, a note saying it is the only copy and the suggested folder; below, the Out, Later, Move and Keep buttons.",
        },
        { es: "Cada archivo es una carta con su contexto y un destino propuesto.", en: "Every file is a card with its context and a suggested folder." },
      ),
      swipeSortShot(
        "duplicado",
        {
          es: "Maqueta: el mismo PDF en dos carpetas, marcado como A y B, con B señalado como mejor colocado.",
          en: "Mock-up: the same PDF in two folders, labelled A and B, with B marked as better placed.",
        },
        { es: "Duplicados lado a lado para elegir con cuál quedarse.", en: "Duplicates side by side, to choose which one stays." },
      ),
      swipeSortShot(
        "proyecto",
        {
          es: "Maqueta: un proyecto de REAPER con sus audios y nueve sin usar, bloqueado porque un plugin guarda rutas que no se pueden reparar.",
          en: "Mock-up: a REAPER project with its audio files and nine unused ones, blocked because a plugin stores paths that cannot be repaired.",
        },
        { es: "Un proyecto se bloquea si moverlo lo rompería, y dice por qué.", en: "A project is blocked when moving it would break it, and it says why." },
      ),
      swipeSortShot(
        "resumen",
        {
          es: "Maqueta: resumen del lote con diez decisiones, cada una con su destino y un botón para cambiarla.",
          en: "Mock-up: batch summary with ten decisions, each with its destination and a button to change it.",
        },
        { es: "Nada se aplica hasta revisar el lote.", en: "Nothing is applied until the batch is reviewed." },
      ),
    ],
    notice: {
      es: "SwipeSort está en fase de diseño y todavía no se puede descargar. Las imágenes son de una maqueta con archivos inventados.",
      en: "SwipeSort is at the design stage and cannot be downloaded yet. The pictures show a mock-up with invented files.",
    },
  },
  {
    slug: "kinestilistas",
    icon: "/projects/kinestilistas/icon.svg",
    name: "Kinestilistas",
    kicker: { es: "Trabajo Fin de Grado · Universidad de Cádiz", en: "Bachelor's thesis · University of Cádiz" },
    tagline: {
      es: "Gestión comercial B2B para una distribuidora de peluquería",
      en: "B2B sales platform for a professional haircare distributor",
    },
    summary: {
      es: "Catálogo, pedidos, rutas, comunicaciones y fichas técnicas de salón en una sola aplicación web, con un espacio propio para administración, comerciales y salones.",
      en: "Catalogue, orders, routes, communications and salon technical sheets in one web app, with its own space for admins, sales reps and salons.",
    },
    description: {
      es: [
        "Kinestilistas centraliza el trabajo diario entre una distribuidora de productos profesionales de peluquería, sus comerciales y los salones a los que vende. Sustituye hojas de cálculo, mensajes y papel por una aplicación con tres roles: la administración gestiona usuarios, catálogo, comunicaciones y auditoría; cada comercial planifica sus visitas y repartos, y cada salón hace sus pedidos y documenta sus servicios.",
        "Es mi Trabajo Fin de Grado. La aplicación está desplegada y se puede instalar como PWA, y el repositorio incluye la memoria en LaTeX, las migraciones de la base de datos y las pruebas de cada módulo.",
      ],
      en: [
        "Kinestilistas brings together the daily work between a distributor of professional haircare products, its sales reps and the salons it supplies. It replaces spreadsheets, messages and paper with an app built around three roles: admins manage users, the catalogue, communications and auditing; each sales rep plans their visits and deliveries; and each salon places orders and documents its services.",
        "It is my bachelor's thesis. The app is deployed and installable as a PWA, and the repository includes the LaTeX report, the database migrations and the tests of each module.",
      ],
    },
    features: [
      {
        title: { es: "Ventas y rutas", en: "Sales and routes" },
        items: {
          es: [
            "Clientes asignados a cada comercial, visitas y agenda diaria.",
            "Ruta del día sobre el mapa, con tiempos estimados y el margen que queda de jornada.",
            "Pedidos con borradores, confirmación, pagos parciales e historial.",
            "Repartos parciales con etiquetas QR, entregados por el comercial o por agencia.",
          ],
          en: [
            "Clients assigned to each sales rep, visits and a daily agenda.",
            "The day's route on a map, with estimated times and the time left in the working day.",
            "Orders with drafts, confirmation, partial payments and history.",
            "Partial deliveries with QR labels, handed over by the sales rep or a courier.",
          ],
        },
      },
      {
        title: { es: "Catálogo y salón", en: "Catalogue and salon" },
        items: {
          es: [
            "Catálogo por líneas y categorías, con formatos y documentación técnica.",
            "Cartas de color y consulta de tonos por filas o por cartas.",
            "Fichas técnicas de cada cliente del salón: servicios, fórmulas, productos usados y fotos del resultado.",
            "Plantillas reutilizables para registrar un servicio en segundos.",
          ],
          en: [
            "Catalogue by product line and category, with formats and technical documents.",
            "Colour charts and shade lookup by row or by chart.",
            "Technical sheets for each salon client: services, formulas, products used and photos of the result.",
            "Reusable templates to record a service in seconds.",
          ],
        },
      },
      {
        title: { es: "Comunicación y administración", en: "Communication and admin" },
        items: {
          es: [
            "Promociones y descuentos por rango de cliente, avisos y formaciones.",
            "Roles de administración, comercial y salón, con alta supervisada.",
            "Auditoría de accesos y cambios, soporte, informes y límite de peticiones.",
            "Aplicación instalable (PWA) y adaptada al móvil.",
          ],
          en: [
            "Promotions and discounts by client tier, notices and training sessions.",
            "Admin, sales rep and salon roles, with supervised sign-up.",
            "Audit of sign-ins and changes, support, reports and rate limiting.",
            "Installable (PWA) and mobile-friendly.",
          ],
        },
      },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "Auth.js", "PostgreSQL 16", "TypeORM", "Cloudinary", "Leaflet", "OSRM", "Netlify"],
    repo: "asanzhuerta/kinestilistas",
    links: [{ label: { es: "Ver la aplicación", en: "Open the app" }, href: "https://kinestilistas-tfg.netlify.app/" }],
    platforms: { es: ["Web", "PWA"], en: ["Web", "PWA"] },
    tags: { es: ["Next.js", "PostgreSQL", "PWA", "TFG"], en: ["Next.js", "PostgreSQL", "PWA", "Thesis"] },
    screenshots: [
      screenshot(
        "kinestilistas/pedidos.webp",
        1424,
        900,
        {
          es: "Lista de pedidos de un comercial con su estado (confirmado, entregado, cobrado), el salón, el importe con promociones y el número de bultos.",
          en: "A sales rep's list of orders with their status (confirmed, delivered, paid), the salon, the total with promotions and the number of packages.",
        },
        { es: "Pedidos: estado, cobro y reparto de cada pedido.", en: "Orders: status, payment and delivery of each order." },
      ),
      screenshot(
        "kinestilistas/catalogo.webp",
        1424,
        900,
        {
          es: "Catálogo con tarjetas de producto que muestran la foto, la categoría, el formato y las unidades por caja.",
          en: "Catalogue with product cards showing the photo, the category, the format and the units per box.",
        },
        { es: "Catálogo con formatos y documentación técnica.", en: "Catalogue with formats and technical documents." },
      ),
      screenshot(
        "kinestilistas/coloracion.webp",
        1440,
        900,
        {
          es: "Consulta de coloración: una escala de tonos del 1 al 12 y las muestras disponibles de cada tono.",
          en: "Colour lookup: a scale of levels from 1 to 12 and the swatches available for each level.",
        },
        { es: "Coloración: tonos por filas o por cartas.", en: "Colour: shades by row or by chart." },
      ),
      screenshot(
        "kinestilistas/repartos.webp",
        1440,
        900,
        {
          es: "Preparación de repartos: un pedido pendiente a la izquierda y, a la derecha, el formulario para separar sus productos en un reparto con bultos y notas.",
          en: "Delivery preparation: a pending order on the left and, on the right, the form to split its products into a delivery with packages and notes.",
        },
        { es: "Repartos parciales antes de planificar la visita.", en: "Partial deliveries before planning the visit." },
      ),
      screenshot(
        "kinestilistas/ficha-tecnica.webp",
        1440,
        900,
        {
          es: "Ficha técnica de un cliente de prueba del salón, con sus datos, el último servicio y el formulario para registrar un servicio nuevo a partir de una plantilla.",
          en: "Technical sheet of a test salon client, with their details, the last service and the form to record a new service from a template.",
        },
        { es: "Fichas técnicas de salón con historial y plantillas.", en: "Salon technical sheets with history and templates." },
      ),
    ],
  },
  {
    slug: "aoi360",
    icon: "/projects/aoi360/icon.svg",
    name: "AOI360",
    kicker: { es: "Investigación · Universidad de Cádiz", en: "Research · University of Cádiz" },
    version: "1.0-pilot.2",
    tagline: {
      es: "Seguimiento ocular en vídeo 360° con realidad virtual",
      en: "Eye tracking in 360° video with virtual reality",
    },
    summary: {
      es: "Mide hacia dónde mira cada persona dentro de un vídeo 360° en realidad virtual, con áreas de interés dinámicas generadas con IA y analítica de fijaciones.",
      en: "Measures where each person looks inside a 360° video in virtual reality, with AI-generated dynamic areas of interest and fixation analytics.",
    },
    description: {
      es: [
        "AOI360 es un sistema de investigación para estudiar la atención visual en vídeo 360°. Un modelo de detección marca en cada fotograma las áreas de interés (personas, animales, objetos) y, durante la sesión de realidad virtual, el visor registra la mirada y la asigna al área que se está mirando en ese momento.",
        "Lo desarrollo con un equipo de investigación de la Universidad de Cádiz. El flujo completo se ha probado en un estudio piloto con ocho participantes, y esa versión está archivada en Zenodo con DOI para poder citarla.",
      ],
      en: [
        "AOI360 is a research system for studying visual attention in 360° video. A detection model marks the areas of interest (people, animals, objects) in every frame and, during the virtual reality session, the headset records the gaze and maps it to the area being looked at.",
        "I develop it with a research team at the University of Cádiz. The whole workflow has been tested in a pilot study with eight participants, and that version is archived on Zenodo with a DOI so it can be cited.",
      ],
    },
    features: [
      {
        title: { es: "Preparar (Python)", en: "Prepare (Python)" },
        items: {
          es: [
            "Detección con IA de las áreas de interés de cada fotograma del vídeo 360°.",
            "Mapas de identificadores por color para saber al instante qué área se mira.",
            "Comparativa de detectores y validación frente a anotación manual (IoU).",
          ],
          en: [
            "AI detection of the areas of interest in every frame of the 360° video.",
            "Colour-coded ID maps to tell instantly which area is being looked at.",
            "Detector benchmark and validation against manual annotation (IoU).",
          ],
        },
      },
      {
        title: { es: "Medir (Unity · OpenXR)", en: "Measure (Unity · OpenXR)" },
        items: {
          es: [
            "Reproducción del vídeo 360° en el visor HTC VIVE Focus Vision.",
            "Captura de la mirada con OpenXR, con la API de HTC VIVE como respaldo.",
            "Proyección esférica de la mirada sobre el vídeo equirrectangular.",
            "Exportación de cada fijación a CSV, con el diámetro de la pupila si está disponible.",
          ],
          en: [
            "360° video playback on the HTC VIVE Focus Vision headset.",
            "Gaze capture with OpenXR, with the HTC VIVE API as a fallback.",
            "Spherical mapping of the gaze onto the equirectangular video.",
            "Every fixation exported to CSV, with pupil diameter when available.",
          ],
        },
      },
      {
        title: { es: "Analizar (Python)", en: "Analyse (Python)" },
        items: {
          es: [
            "Resúmenes por participante, sesión, vídeo, área de interés y transiciones.",
            "Control de calidad e inclusión de cada sesión.",
            "Explorador HTML de las áreas con métricas de atención inicial y sostenida.",
          ],
          en: [
            "Summaries by participant, session, video, area of interest and transition.",
            "Quality and inclusion checks for every session.",
            "HTML explorer of the areas with early and sustained attention metrics.",
          ],
        },
      },
    ],
    stack: ["Unity", "C#", "OpenXR", "HTC VIVE Focus Vision", "Python", "Zenodo"],
    repo: "asanzhuerta/aoi360-eye-tracking-system",
    links: [
      { label: { es: "Versión archivada (DOI)", en: "Archived release (DOI)" }, href: "https://doi.org/10.5281/zenodo.20486031" },
      {
        label: { es: "Versión en GitHub", en: "GitHub release" },
        href: "https://github.com/asanzhuerta/aoi360-eye-tracking-system/releases/tag/v1.0-pilot.2",
      },
    ],
    platforms: { es: ["Windows", "Realidad virtual"], en: ["Windows", "Virtual reality"] },
    licence: "Apache-2.0",
    tags: { es: ["RV", "eye tracking", "Unity", "IA"], en: ["VR", "eye tracking", "Unity", "AI"] },
    screenshots: [],
  },
  {
    slug: "smart-health",
    icon: "/projects/smart-health/icon.svg",
    name: "Smart Health",
    kicker: { es: "Internet de las Cosas · Universidad de Cádiz", en: "Internet of Things · University of Cádiz" },
    tagline: {
      es: "Monitorización IoT de la salud de un equipo de fútbol",
      en: "IoT health monitoring for a football team",
    },
    summary: {
      es: "Once futbolistas con wearables simulados envían pulso, temperatura y movimiento por MQTT; una API en Node.js aplica las reglas de alerta y avisa al cuerpo médico en tiempo real.",
      en: "Eleven footballers with simulated wearables send heart rate, temperature and movement over MQTT; a Node.js API applies the alert rules and warns the medical staff in real time.",
    },
    description: {
      es: [
        "Smart Health simula un partido o un entrenamiento: cada jugador lleva GPS, acelerómetro, giroscopio, pulsómetro, sensor de temperatura interna y plantillas de presión. Los datos pasan por un broker MQTT y una pasarela de Node-RED hasta una API REST, que los guarda en MongoDB, calcula el estado de cada jugador y lanza alertas como un golpe de calor o una sobrecarga.",
        "El cuerpo médico lo sigue en un campograma en directo y en un panel desde el que confirma las alertas, interviene y pauta la readaptación. Es la práctica de la asignatura de Internet de las Cosas (curso 2026/27), hecha en equipo de dos.",
      ],
      en: [
        "Smart Health simulates a match or a training session: each player wears GPS, an accelerometer, a gyroscope, a heart rate monitor, a core temperature sensor and pressure insoles. The data travels through an MQTT broker and a Node-RED gateway to a REST API, which stores it in MongoDB, works out each player's status and raises alerts such as heat stress or overload.",
        "The medical staff follow it on a live pitch view and on a dashboard where they confirm alerts, step in and set return-to-play guidelines. It is the practical assignment of the Internet of Things course (2026/27), built by a team of two.",
      ],
    },
    features: [
      {
        title: { es: "Sensores y transporte", en: "Sensors and transport" },
        items: {
          es: [
            "Simulador de wearables en Node-RED para los once jugadores.",
            "MQTT con Mosquitto, usuarios y listas de control de acceso.",
            "Pasarela de Node-RED que envía a la API un lote de lecturas por segundo.",
          ],
          en: [
            "Node-RED wearable simulator for all eleven players.",
            "MQTT with Mosquitto, users and access control lists.",
            "Node-RED gateway that sends the API one batch of readings per second.",
          ],
        },
      },
      {
        title: { es: "API y alertas", en: "API and alerts" },
        items: {
          es: [
            "API REST en Express con MongoDB, documentada con OpenAPI (Swagger) y con colección de Postman.",
            "Reglas de alerta con umbrales por jugador: calor (ámbar y rojo) y sobrecarga.",
            "Alertas de vuelta por MQTT (QoS 1) y telemetría en directo por WebSocket.",
            "Sesiones con un resumen por jugador al cerrarlas, y tests de la API.",
          ],
          en: [
            "Express REST API with MongoDB, documented with OpenAPI (Swagger) and a Postman collection.",
            "Alert rules with per-player thresholds: heat (amber and red) and overload.",
            "Alerts sent back over MQTT (QoS 1) and live telemetry over WebSocket.",
            "Sessions with a per-player summary when they close, and API tests.",
          ],
        },
      },
      {
        title: { es: "Paneles", en: "Dashboards" },
        items: {
          es: [
            "Campograma en tiempo real: posiciones, fase de juego y semáforo de cada jugador.",
            "Panel médico para confirmar alertas, intervenir y pautar la readaptación.",
            "Laboratorio de simulación para forzar el pulso, la temperatura o la fase de juego.",
          ],
          en: [
            "Real-time pitch view: positions, phase of play and each player's traffic light.",
            "Medical dashboard to confirm alerts, step in and set return-to-play guidelines.",
            "Simulation lab to force heart rate, temperature or the phase of play.",
          ],
        },
      },
    ],
    stack: ["Node-RED", "MQTT", "Mosquitto", "Node.js", "Express", "MongoDB", "WebSocket", "OpenAPI", "Docker"],
    repo: "asanzhuerta/Smart-Health",
    platforms: { es: ["Web", "IoT"], en: ["Web", "IoT"] },
    tags: { es: ["IoT", "MQTT", "Node.js", "MongoDB"], en: ["IoT", "MQTT", "Node.js", "MongoDB"] },
    screenshots: [
      screenshot(
        "smart-health/campograma.webp",
        1600,
        1111,
        {
          es: "Campograma: los once jugadores sobre el campo con su número y su semáforo, los indicadores del equipo arriba y, a la derecha, la ficha del mediapunta con una alerta de calor.",
          en: "Pitch view: the eleven players on the pitch with their number and traffic light, team indicators on top and, on the right, the attacking midfielder's card with a heat alert.",
        },
        { es: "Campograma en tiempo real con semáforo por jugador.", en: "Real-time pitch view with a traffic light per player." },
      ),
      screenshot(
        "smart-health/dashboard-medico.webp",
        1600,
        1111,
        {
          es: "Panel médico: tarjetas de los once jugadores con pulso, temperatura y velocidad, una en rojo, y dos alertas de calor activas con los botones Enfriar y Confirmar.",
          en: "Medical dashboard: cards for the eleven players with heart rate, temperature and speed, one in red, and two active heat alerts with Cool down and Confirm buttons.",
        },
        { es: "Panel médico: confirmar alertas e intervenir.", en: "Medical dashboard: confirm alerts and step in." },
      ),
      screenshot(
        "smart-health/control-sensores.webp",
        1300,
        903,
        {
          es: "Control de sensores: selector de jugador del P1 al P11 y botones para forzar la temperatura y la frecuencia cardiaca que publica el simulador.",
          en: "Sensor control: a player picker from P1 to P11 and buttons to force the temperature and heart rate the simulator publishes.",
        },
        { es: "Laboratorio de simulación para provocar alertas.", en: "Simulation lab to trigger alerts." },
      ),
      screenshot(
        "smart-health/swagger.webp",
        1600,
        1111,
        {
          es: "Documentación interactiva de la API en Swagger, con los grupos Telemetría y Jugadores y sus rutas GET, POST y PUT.",
          en: "Interactive API documentation in Swagger, with the Telemetry and Players groups and their GET, POST and PUT routes.",
        },
        { es: "API REST documentada con OpenAPI.", en: "REST API documented with OpenAPI." },
      ),
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
