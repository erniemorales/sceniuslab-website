// Site-wide constants

// Datos legales: deben coincidir con lo registrado en Meta para la verificación del negocio (3-dic-2026).
// El nombre legal va exacto como «Scenius Lab A.C.». El domicilio se decide con el documento que se suba a Meta.
export const SITE = {
  name: "Scenius Lab A.C.",
  rfc: "SLA250224E78",
  url: "https://sceniuslab.com",
  email: "contact@sceniuslab.com",
  // Número real de WhatsApp (el de Moon Spot y el registrado en Meta); antes había un número de ejemplo.
  whatsapp: "+525636026093",
  whatsappLegible: "+52 56 3602 6093",
  privacyUrl: "https://moonspotmx.com/privacidad",
  termsUrl: "https://moonspotmx.com/terminos",
  dataDeletionUrl: "https://moonspotmx.com/eliminar-datos",
  moonspotUrl: "https://moonspotmx.com",
  address: "General Manuel Rincon 103, Col. Gral. Pedro Maria Anaya, Benito Juarez, CDMX, 03340",
  instagram: "https://instagram.com/sceniuslab",
  tiktok: "https://tiktok.com/@sceniuslab",
  github: "https://github.com/erniemorales",
} as const;

export const NAV_LINKS = [
  { href: "/comunidad", label: "Comunidad" },
  { href: "/disciplinas", label: "Disciplinas" },
  { href: "/eventos", label: "Eventos" },
  { href: "/nosotros", label: "Nosotros" },
] as const;

// Discipline data with category colors
export interface Discipline {
  slug: string;
  name: string;
  description: string;
  color: string;
  colorClass: string;
  bgClass: string;
  borderClass: string;
  tagBgClass: string;
  tagTextClass: string;
  instructor: string;
  schedule: string;
}

export const DISCIPLINES: Discipline[] = [
  {
    slug: "parkour",
    name: "Parkour",
    description: "El arte del desplazamiento. Aprende a moverte por cualquier entorno con fluidez, fuerza y creatividad. Clases para todos los niveles.",
    color: "#8b5cf6",
    colorClass: "text-scenius-400",
    bgClass: "bg-scenius-400/20",
    borderClass: "border-scenius-400/30",
    tagBgClass: "bg-scenius-400/10",
    tagTextClass: "text-scenius-400",
    instructor: "Por confirmar",
    schedule: "Lun, Mie, Vie 17:00-19:00",
  },
  {
    slug: "danza-aerea",
    name: "Danza Aerea",
    description: "Telas, aro y trapecio. Combina fuerza, flexibilidad y expresion artistica mientras desafias la gravedad en cada clase.",
    color: "#f472b6",
    colorClass: "text-pink-400",
    bgClass: "bg-pink-400/20",
    borderClass: "border-pink-400/30",
    tagBgClass: "bg-pink-400/10",
    tagTextClass: "text-pink-400",
    instructor: "Por confirmar",
    schedule: "Mar, Jue 18:00-20:00",
  },
  {
    slug: "trampolin",
    name: "Trampolin Freestyle",
    description: "Saltos, giros y acrobacias en trampolines profesionales. Desde principiantes hasta atletas avanzados en la Zona de Despegue.",
    color: "#22d3ee",
    colorClass: "text-cyan-400",
    bgClass: "bg-cyan-400/20",
    borderClass: "border-cyan-400/30",
    tagBgClass: "bg-cyan-400/10",
    tagTextClass: "text-cyan-400",
    instructor: "Por confirmar",
    schedule: "Lun-Sab 16:00-20:00",
  },
  {
    slug: "breaking",
    name: "Breaking",
    description: "La danza urbana original. Toprock, footwork, power moves y freezes. Cultura, ritmo y expresion en cada sesion.",
    color: "#fbbf24",
    colorClass: "text-amber-400",
    bgClass: "bg-amber-400/20",
    borderClass: "border-amber-400/30",
    tagBgClass: "bg-amber-400/10",
    tagTextClass: "text-amber-400",
    instructor: "Por confirmar",
    schedule: "Mar, Jue 19:00-21:00",
  },
  {
    slug: "pilates",
    name: "Pilates Reformer",
    description: "Fortalecimiento, postura y control corporal con equipos de reformer profesional. Ideal para rehabilitacion y bienestar.",
    color: "#34d399",
    colorClass: "text-emerald-400",
    bgClass: "bg-emerald-400/20",
    borderClass: "border-emerald-400/30",
    tagBgClass: "bg-emerald-400/10",
    tagTextClass: "text-emerald-400",
    instructor: "Por confirmar",
    schedule: "Lun-Vie 8:00-10:00, 18:00-20:00",
  },
  {
    slug: "yoga",
    name: "Yoga",
    description: "Vinyasa, hatha y restaurativo. Conecta cuerpo, mente y respiracion en un espacio disenado para la calma y el movimiento.",
    color: "#818cf8",
    colorClass: "text-indigo-400",
    bgClass: "bg-indigo-400/20",
    borderClass: "border-indigo-400/30",
    tagBgClass: "bg-indigo-400/10",
    tagTextClass: "text-indigo-400",
    instructor: "Por confirmar",
    schedule: "Lun, Mie, Vie 7:00-8:30",
  },
  {
    slug: "salsa-cumbia",
    name: "Salsa y Cumbia",
    description: "Baile social, ritmo y comunidad. Noches de practica, clases para principiantes y fiestas de baile cada semana.",
    color: "#fb7185",
    colorClass: "text-rose-400",
    bgClass: "bg-rose-400/20",
    borderClass: "border-rose-400/30",
    tagBgClass: "bg-rose-400/10",
    tagTextClass: "text-rose-400",
    instructor: "Por confirmar",
    schedule: "Vie, Sab 20:00-23:00",
  },
];

// Sample events data
export interface Event {
  slug: string;
  title: string;
  description: string;
  date: string;
  time: string;
  category: string;
  color: string;
  colorClass: string;
  tagBgClass: string;
  tagTextClass: string;
  location: string;
  capacity: string;
}

export const EVENTS: Event[] = [
  {
    slug: "jam-parkour-marzo",
    title: "Jam de Parkour",
    description: "Sesion abierta de parkour para todos los niveles. Trae ropa comoda y muchas ganas de moverte. Musica en vivo y comunidad.",
    date: "2026-03-15",
    time: "16:00 - 20:00",
    category: "Jam",
    color: "#8b5cf6",
    colorClass: "text-scenius-400",
    tagBgClass: "bg-scenius-400/10",
    tagTextClass: "text-scenius-400",
    location: "Moon Spot - Zona Centrifuga",
    capacity: "Abierto",
  },
  {
    slug: "noche-salsa-marzo",
    title: "Noche de Salsa Social",
    description: "Clase de introduccion + practica social abierta. DJ en vivo, buena vibra y ritmo latino. No necesitas pareja ni experiencia.",
    date: "2026-03-22",
    time: "20:00 - 23:00",
    category: "Social",
    color: "#fb7185",
    colorClass: "text-rose-400",
    tagBgClass: "bg-rose-400/10",
    tagTextClass: "text-rose-400",
    location: "Moon Spot - Foro Principal",
    capacity: "60 personas",
  },
  {
    slug: "taller-danza-aerea-abril",
    title: "Taller Intensivo de Danza Aerea",
    description: "Workshop de fin de semana con artista invitado. Telas y aro, nivel intermedio-avanzado. Incluye video de tu progreso.",
    date: "2026-04-05",
    time: "10:00 - 14:00",
    category: "Taller",
    color: "#f472b6",
    colorClass: "text-pink-400",
    tagBgClass: "bg-pink-400/10",
    tagTextClass: "text-pink-400",
    location: "Moon Spot - Zona de Despegue",
    capacity: "15 personas",
  },
  {
    slug: "open-mat-breaking",
    title: "Open Mat: Breaking Session",
    description: "Practica libre de breaking con sonido profesional. Cyphers, batallas amistosas y mucha cultura hip-hop.",
    date: "2026-03-29",
    time: "17:00 - 21:00",
    category: "Open Mat",
    color: "#fbbf24",
    colorClass: "text-amber-400",
    tagBgClass: "bg-amber-400/10",
    tagTextClass: "text-amber-400",
    location: "Moon Spot - Foro Principal",
    capacity: "Abierto",
  },
];

// Testimonials
export interface Testimonial {
  name: string;
  discipline: string;
  quote: string;
  since: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Sofia R.",
    discipline: "Danza Aerea",
    quote: "Llegue sin saber nada y en tres meses ya estaba haciendo mi primera rutina. El ambiente es increible, te sientes parte de algo mas grande.",
    since: "Miembro desde 2025",
  },
  {
    name: "Carlos M.",
    discipline: "Parkour",
    quote: "Moon Spot cambio mi forma de ver la ciudad. Ahora cada pared y cada banca es una oportunidad para moverse. La comunidad es lo mejor.",
    since: "Miembro desde 2024",
  },
  {
    name: "Ana L.",
    discipline: "Yoga y Pilates",
    quote: "Me encanta que puedo tomar yoga en la manana y quedarme a ver las clases de parkour en la tarde. Es un espacio unico en CDMX.",
    since: "Miembro desde 2025",
  },
];

// Space zones at Moon Spot
export const ZONES = [
  {
    name: "Zona Centrifuga",
    description: "Barras, obstaculos y modulos de parkour profesional",
    icon: "Zap",
  },
  {
    name: "Zona de Despegue",
    description: "Trampolines profesionales y area de acrobacias aereas",
    icon: "Rocket",
  },
  {
    name: "Desinfeccion",
    description: "Area de calentamiento, estiramiento y preparacion",
    icon: "Shield",
  },
  {
    name: "Recarga de Combustible",
    description: "Espacio comunitario, cafe y area social",
    icon: "Coffee",
  },
  {
    name: "Descarga",
    description: "Zona de enfriamiento, masaje y recuperacion",
    icon: "Heart",
  },
] as const;
