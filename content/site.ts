/**
 * ============================================================================
 *  AGRO HEXA — CONTENIDO DEL SITIO
 * ============================================================================
 *  Todo el texto y los datos del sitio viven acá. Para cambiar un texto,
 *  una cifra o una foto, editá este archivo y nada más.
 *
 *  Todo lo que está entre corchetes [ ... ] es un PLACEHOLDER: lo tiene que
 *  completar Agro Hexa con información real. No inventar cifras, clientes,
 *  premios ni testimonios.
 * ============================================================================
 */

/* ---------------------------------------------------------------------------
 * Contacto principal
 * ------------------------------------------------------------------------ */

/** Número de WhatsApp en formato internacional, sin "+", sin espacios. */
export const WHATSAPP = "595XXXXXXXXX";

export const site = {
  name: "Agro Hexa",
  legalName: "Agro Hexa",
  foundedYear: 2018,
  tagline: "Cultivando el futuro, cosechando el presente.",
  description:
    "Agro Hexa es una empresa agrícola paraguaya fundada en 2018. Producción de granos (soja y maíz), ganadería, silvicultura y alquiler de maquinaria agrícola.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://agrohexa.com",
  email: "contacto@agrohexa.com",
  phone: "[Teléfono +595...]",
  address: {
    full: "[Dirección completa]",
    street: "[Calle y número]",
    city: "[Ciudad]",
    region: "[Departamento]",
    country: "PY",
  },
  /** Coordenadas para el mapa y los datos estructurados. */
  geo: { lat: "[Latitud]", lng: "[Longitud]" },
  /** URL de "Insertar mapa" de Google Maps (src del iframe). */
  mapEmbedUrl: "[URL de Google Maps embebido]",
  hours: "[Horario de atención]",
  instagram: {
    handle: "@agro.hexa",
    url: "https://www.instagram.com/agro.hexa/",
  },
  /** Otras redes: dejar en null las que no se usen. */
  facebook: null as string | null,
  linkedin: null as string | null,
} as const;

/* ---------------------------------------------------------------------------
 * Navegación
 * ------------------------------------------------------------------------ */

export const nav = [
  { label: "Nosotros", href: "/#nosotros" },
  { label: "Servicios", href: "/#servicios" },
  { label: "Proceso", href: "/#proceso" },
  { label: "Maquinaria", href: "/#maquinaria" },
  { label: "Contacto", href: "/#contacto" },
] as const;

/* ---------------------------------------------------------------------------
 * Mensajes prellenados de WhatsApp
 * ------------------------------------------------------------------------ */

export const waMessages = {
  general: "Hola Agro Hexa, quiero hacer una consulta.",
  header: "Hola Agro Hexa, los contacto desde su sitio web.",
  float: "Hola Agro Hexa, necesito ayuda con una consulta.",
  hero: "Hola Agro Hexa, quiero conocer la maquinaria disponible.",
  contacto: "Hola Agro Hexa, quiero hablar de mi próxima cosecha.",
  maquina: (nombre: string) => `Hola Agro Hexa, quiero cotizar la ${nombre}.`,
  servicio: (nombre: string) =>
    `Hola Agro Hexa, quiero más información sobre ${nombre}.`,
} as const;

/* ---------------------------------------------------------------------------
 * Hero
 * ------------------------------------------------------------------------ */

export const hero = {
  title: "AGRO HEXA",
  eyebrow: "Paraguay · Desde 2018",
  tagline: site.tagline,
  /** Lema con las palabras que van en letra manuscrita (script: true). */
  taglineRich: [
    { text: "Cultivando el " },
    { text: "futuro", script: true },
    { text: ", cosechando el " },
    { text: "presente", script: true },
    { text: "." },
  ],
  video: "/assets/hero.mp4",
  poster: "/assets/hero-poster.jpg",
  ctaPrimary: { label: "Ver maquinaria", href: "/#maquinaria" },
  ctaSecondary: { label: "Nuestros servicios", href: "/#servicios" },
  scrollHint: "Deslizá",
} as const;

/* ---------------------------------------------------------------------------
 * Nosotros + cifras
 * ------------------------------------------------------------------------ */

export type Stat = {
  /** Valor numérico final del contador. null = todavía no hay dato real. */
  value: number | null;
  /** Texto que se muestra cuando value es null. */
  placeholder?: string;
  suffix?: string;
  label: string;
  /** Si es true, el número no lleva separador de miles (ej: un año). */
  plain?: boolean;
};

export const nosotros = {
  eyebrow: "Nosotros",
  title: ["Trabajamos la tierra", "con la mirada puesta", "en lo que viene."],
  body: [
    "Agro Hexa nació en Paraguay en 2018 con una idea simple: producir bien, cuidar el campo y cumplir con cada cliente.",
    "Hoy trabajamos en cuatro rubros que se complementan: producción de granos, ganadería, silvicultura y alquiler de maquinaria agrícola.",
    "[Párrafo sobre la historia, los fundadores o la zona de trabajo]",
  ],
  stats: [
    { value: 2018, label: "Año de fundación", plain: true },
    { value: null, placeholder: "[X]", suffix: " ha", label: "Hectáreas trabajadas" },
    { value: null, placeholder: "[X]", suffix: " t", label: "Toneladas cosechadas" },
    { value: null, placeholder: "[X]", suffix: "", label: "Máquinas en flota" },
  ] satisfies Stat[],
};

/* ---------------------------------------------------------------------------
 * Cinta de rubros (marquee)
 * ------------------------------------------------------------------------ */

export const marquee = [
  "SOJA",
  "MAÍZ",
  "GANADO",
  "SILVICULTURA",
  "ALQUILER DE MÁQUINAS",
] as const;

/* ---------------------------------------------------------------------------
 * Escena "De la semilla al camión"
 * ------------------------------------------------------------------------ */

export const proceso = {
  eyebrow: "Proceso",
  title: "De la semilla al camión",
  finalTitle: "CONFIANZA EN CADA ETAPA",
  stages: [
    {
      id: "siembra",
      number: "01",
      title: "Siembra",
      text: "Preparamos el suelo y sembramos en el momento justo. Todo empieza en la semilla.",
    },
    {
      id: "crecimiento",
      number: "02",
      title: "Crecimiento",
      text: "Acompañamos el cultivo día a día hasta que el lote está listo.",
    },
    {
      id: "cosecha",
      number: "03",
      title: "Cosecha",
      text: "Cosechadoras propias, operadas por gente que conoce el campo.",
    },
    {
      id: "descarga",
      number: "04",
      title: "Descarga",
      text: "El grano pasa de la tolva al camión sin perder tiempo ni producto.",
    },
    {
      id: "ruta",
      number: "05",
      title: "Ruta",
      text: "Logística coordinada para que la carga salga a tiempo.",
    },
    {
      id: "destino",
      number: "06",
      title: "Destino",
      text: "La cosecha llega a destino. Cumplimos lo que prometemos.",
    },
  ],
} as const;

/* ---------------------------------------------------------------------------
 * Servicios
 * ------------------------------------------------------------------------ */

export const serviciosIntro = {
  eyebrow: "Servicios",
  title: "Cuatro rubros, un mismo compromiso",
  body: "Producimos, criamos, forestamos y ponemos nuestra maquinaria al servicio de tu campo.",
  hint: "Deslizá para ver más",
};

export type Servicio = {
  slug: string;
  title: string;
  short: string;
  description: string[];
  bullets: string[];
  image: string;
  imageAlt: string;
  seoTitle: string;
  seoDescription: string;
};

export const servicios: Servicio[] = [
  {
    slug: "granos",
    title: "Granos",
    short: "Producción de soja y maíz en campos propios.",
    description: [
      "Producimos soja y maíz con manejo técnico en cada etapa: preparación del suelo, siembra, cuidado del cultivo y cosecha.",
      "[Descripción ampliada: zonas, superficie, variedades, comercialización]",
    ],
    bullets: ["Soja", "Maíz", "[Otro cultivo o servicio]"],
    image: "/assets/servicio-granos.jpg",
    imageAlt: "Campo de soja de Agro Hexa listo para la cosecha",
    seoTitle: "Producción de soja y maíz en Paraguay | Agro Hexa",
    seoDescription:
      "Agro Hexa produce soja y maíz en Paraguay con manejo técnico en cada etapa del cultivo.",
  },
  {
    slug: "ganaderia",
    title: "Ganadería",
    short: "Cría de ganado con manejo responsable.",
    description: [
      "Nuestra unidad ganadera complementa la producción agrícola con un manejo responsable del rodeo.",
      "[Descripción ampliada: tipo de producción, razas, cantidad de cabezas]",
    ],
    bullets: ["[Cría / recría / engorde]", "[Raza principal]", "[Otro dato]"],
    image: "/assets/servicio-ganaderia.jpg",
    imageAlt: "Ganado de Agro Hexa en la pastura",
    seoTitle: "Ganadería en Paraguay | Agro Hexa",
    seoDescription:
      "Agro Hexa desarrolla ganadería con manejo responsable, complementando su producción agrícola en Paraguay.",
  },
  {
    slug: "silvicultura",
    title: "Silvicultura",
    short: "Forestación y manejo de bosques implantados.",
    description: [
      "Trabajamos en forestación y manejo de bosques implantados, con una mirada de largo plazo.",
      "[Descripción ampliada: especies, hectáreas forestadas, destino de la madera]",
    ],
    bullets: ["[Especie principal]", "[Servicio forestal]", "[Otro dato]"],
    image: "/assets/servicio-silvicultura.jpg",
    imageAlt: "Bosque implantado de Agro Hexa",
    seoTitle: "Silvicultura y forestación en Paraguay | Agro Hexa",
    seoDescription:
      "Agro Hexa trabaja en forestación y manejo de bosques implantados en Paraguay.",
  },
  {
    slug: "alquiler-de-maquinaria",
    title: "Alquiler de máquinas",
    short: "Cosechadoras, sembradoras y pulverizadoras para tu lote.",
    description: [
      "Alquilamos maquinaria agrícola para cosecha, siembra y pulverización. Escribinos con el tipo de trabajo, las hectáreas y la ubicación del lote.",
      "[Condiciones de alquiler: con o sin operador, zonas, mínimos]",
    ],
    bullets: ["Cosecha", "Siembra", "Pulverización"],
    image: "/assets/servicio-maquinaria.jpg",
    imageAlt: "Cosechadora de Agro Hexa trabajando en el campo",
    seoTitle: "Alquiler de cosechadoras en Paraguay | Agro Hexa",
    seoDescription:
      "Alquiler de cosechadoras, sembradoras y pulverizadoras en Paraguay. Pedí tu presupuesto por WhatsApp.",
  },
];

/* ---------------------------------------------------------------------------
 * Maquinaria (catálogo)
 * ------------------------------------------------------------------------ */

export const maquinariaIntro = {
  eyebrow: "Maquinaria",
  title: "Maquinaria lista para tu lote",
  body: "Elegí la máquina, mirá la ficha técnica y pedí tu cotización por WhatsApp.",
  precioLabel: "Precio",
  fichaTitle: "Ficha técnica",
  verPagina: "Ver página de la máquina",
  vacio: "No hay máquinas en esta categoría por ahora.",
};

export type CategoriaMaquina = "cosecha" | "siembra" | "pulverizacion";

export const categoriasMaquina: { id: "todas" | CategoriaMaquina; label: string }[] = [
  { id: "todas", label: "Todas" },
  { id: "cosecha", label: "Cosecha" },
  { id: "siembra", label: "Siembra" },
  { id: "pulverizacion", label: "Pulverización" },
];

export type Maquina = {
  slug: string;
  categoria: CategoriaMaquina;
  tipo: string;
  modelo: string;
  resumen: string;
  specs: { label: string; value: string }[];
  precio: string;
  images: { src: string; alt: string }[];
};

export const maquinas: Maquina[] = [
  {
    slug: "cosechadora-1",
    categoria: "cosecha",
    tipo: "Cosechadora",
    modelo: "[Modelo de cosechadora]",
    resumen: "[Descripción breve de la cosechadora]",
    specs: [
      { label: "Potencia", value: "[X] HP" },
      { label: "Plataforma", value: "[X] pies" },
      { label: "Tolva", value: "[X] litros" },
      { label: "Operador", value: "[Con / sin operador]" },
    ],
    precio: "[Precio por ha / día]",
    images: [
      { src: "/assets/maquina-cosechadora-1.jpg", alt: "[Modelo de cosechadora] de Agro Hexa" },
    ],
  },
  {
    slug: "cosechadora-2",
    categoria: "cosecha",
    tipo: "Cosechadora",
    modelo: "[Modelo de cosechadora 2]",
    resumen: "[Descripción breve de la cosechadora]",
    specs: [
      { label: "Potencia", value: "[X] HP" },
      { label: "Plataforma", value: "[X] pies" },
      { label: "Tolva", value: "[X] litros" },
      { label: "Operador", value: "[Con / sin operador]" },
    ],
    precio: "[Precio por ha / día]",
    images: [
      { src: "/assets/maquina-cosechadora-2.jpg", alt: "[Modelo de cosechadora 2] de Agro Hexa" },
    ],
  },
  {
    slug: "sembradora-1",
    categoria: "siembra",
    tipo: "Sembradora",
    modelo: "[Modelo de sembradora]",
    resumen: "[Descripción breve de la sembradora]",
    specs: [
      { label: "Líneas", value: "[X]" },
      { label: "Distancia entre líneas", value: "[X] cm" },
      { label: "Tolva", value: "[X] kg" },
      { label: "Operador", value: "[Con / sin operador]" },
    ],
    precio: "[Precio por ha / día]",
    images: [
      { src: "/assets/maquina-sembradora-1.jpg", alt: "[Modelo de sembradora] de Agro Hexa" },
    ],
  },
  {
    slug: "pulverizadora-1",
    categoria: "pulverizacion",
    tipo: "Pulverizadora",
    modelo: "[Modelo de pulverizadora]",
    resumen: "[Descripción breve de la pulverizadora]",
    specs: [
      { label: "Ancho de barra", value: "[X] m" },
      { label: "Tanque", value: "[X] litros" },
      { label: "Autopropulsada", value: "[Sí / No]" },
      { label: "Operador", value: "[Con / sin operador]" },
    ],
    precio: "[Precio por ha / día]",
    images: [
      { src: "/assets/maquina-pulverizadora-1.jpg", alt: "[Modelo de pulverizadora] de Agro Hexa" },
    ],
  },
];

/* ---------------------------------------------------------------------------
 * Galería (fotos de Instagram)
 * ------------------------------------------------------------------------ */

export const galeria = {
  eyebrow: "Campo en movimiento",
  title: "EL DÍA A DÍA EN EL CAMPO",
  cta: { label: "Seguinos en Instagram", href: site.instagram.url },
  images: [
    { src: "/assets/galeria-1.jpg", alt: "[Descripción de la foto 1]" },
    { src: "/assets/galeria-2.jpg", alt: "[Descripción de la foto 2]" },
    { src: "/assets/galeria-3.jpg", alt: "[Descripción de la foto 3]" },
    { src: "/assets/galeria-4.jpg", alt: "[Descripción de la foto 4]" },
    { src: "/assets/galeria-5.jpg", alt: "[Descripción de la foto 5]" },
    { src: "/assets/galeria-6.jpg", alt: "[Descripción de la foto 6]" },
    { src: "/assets/galeria-7.jpg", alt: "[Descripción de la foto 7]" },
    { src: "/assets/galeria-8.jpg", alt: "[Descripción de la foto 8]" },
    { src: "/assets/galeria-9.jpg", alt: "[Descripción de la foto 9]" },
  ],
};

/* ---------------------------------------------------------------------------
 * Testimonios — SOLO testimonios reales. Hasta tenerlos, quedan placeholders.
 * ------------------------------------------------------------------------ */

export const testimonios = {
  eyebrow: "Testimonios",
  title: "LO QUE DICEN QUIENES TRABAJAN CON NOSOTROS",
  items: [
    { quote: "[Testimonio real del cliente]", name: "[Nombre del cliente]", role: "[Cargo / empresa / zona]" },
    { quote: "[Testimonio real del cliente]", name: "[Nombre del cliente]", role: "[Cargo / empresa / zona]" },
    { quote: "[Testimonio real del cliente]", name: "[Nombre del cliente]", role: "[Cargo / empresa / zona]" },
  ],
};

/* ---------------------------------------------------------------------------
 * Preguntas frecuentes
 * ------------------------------------------------------------------------ */

export const faq = {
  eyebrow: "Preguntas frecuentes",
  title: "LO QUE NOS PREGUNTAN SEGUIDO",
  items: [
    {
      q: "¿Alquilan maquinaria con operador?",
      a: "[Respuesta: condiciones del alquiler con y sin operador]",
    },
    {
      q: "¿En qué zonas trabajan?",
      a: "[Respuesta: departamentos y zonas donde trabaja Agro Hexa]",
    },
    {
      q: "¿Cómo pido un presupuesto?",
      a: "Escribinos por WhatsApp con el tipo de trabajo, las hectáreas y la ubicación del lote.",
    },
    {
      q: "¿Compran o comercializan granos?",
      a: "[Respuesta: si compran o comercializan granos y en qué condiciones]",
    },
  ],
};

/* ---------------------------------------------------------------------------
 * Contacto
 * ------------------------------------------------------------------------ */

export const contacto = {
  eyebrow: "Contacto",
  title: "¿HABLAMOS DE TU PRÓXIMA COSECHA?",
  body: "Contanos qué necesitás y te respondemos a la brevedad.",
  whatsappCta: "Escribinos por WhatsApp",
  form: {
    title: "O dejanos tus datos",
    fields: {
      nombre: "Nombre",
      telefono: "Teléfono",
      servicio: "Servicio",
      hectareas: "Hectáreas",
      mensaje: "Mensaje",
    },
    servicioOptions: [
      "Alquiler de maquinaria",
      "Granos",
      "Ganadería",
      "Silvicultura",
      "Otro",
    ],
    submit: "Enviar consulta",
    sending: "Enviando…",
    success: "¡Gracias! Recibimos tu consulta y te vamos a contactar pronto.",
    fallback: "Te abrimos WhatsApp con tu mensaje listo para enviar.",
    error: "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.",
  },
};

/* ---------------------------------------------------------------------------
 * Footer y textos generales
 * ------------------------------------------------------------------------ */

export const ui = {
  whatsappButton: "Escribinos por WhatsApp",
  whatsappTooltip: "¿Te ayudamos?",
  cotizar: "Cotizar por WhatsApp",
  verFicha: "Ver ficha técnica",
  verMas: "Conocé más",
  ver: "Ver",
  menu: "Menú",
  cerrar: "Cerrar",
  privacidad: "Política de privacidad",
  derechos: "Todos los derechos reservados.",
};
