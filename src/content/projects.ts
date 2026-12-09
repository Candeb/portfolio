export type Project = {
  slug: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  stack: readonly string[];
  highlights: readonly string[];
  accent: string;
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: readonly Project[] = [
  {
    slug: "panel-de-turnos",
    title: "Panel de turnos",
    year: "2025",
    category: "Producto",
    summary:
      "Reservas para un estudio chico: el cliente elige un horario y el equipo ve el día en un solo panel.",
    problem:
      "Los turnos llegaban por mensaje y se pisaban. No había una vista clara de la agenda ni un aviso automático cuando alguien reservaba.",
    solution:
      "Una web para reservar y un panel interno con la agenda del día, estados del turno y un endpoint que confirma la reserva.",
    role: "Interfaz, API y modelo de datos.",
    stack: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    highlights: [
      "Agenda del día con estados simples: reservado, confirmado, cancelado.",
      "Validación del horario en el servidor, no solo en el formulario.",
      "Vista usable en el teléfono, que es donde el equipo mira la agenda.",
    ],
    accent: "#e06c8f",
    featured: true,
  },
  {
    slug: "catalogo-con-pedidos",
    title: "Catálogo con pedidos",
    year: "2025",
    category: "Comercio",
    summary:
      "Un catálogo público y un flujo corto para armar un pedido sin convertir el proyecto en una tienda enorme.",
    problem:
      "El catálogo vivía en un PDF. Cada pedido se reescribía a mano y no quedaba registro de qué se había pedido.",
    solution:
      "Listado con búsqueda, ficha de producto y un pedido que se guarda con sus ítems. El equipo lo revisa desde un listado interno.",
    role: "De la ficha de producto al guardado del pedido.",
    stack: ["React", "TypeScript", "Node.js", "SQL"],
    highlights: [
      "Búsqueda en el catálogo sin recargar la página.",
      "El pedido guarda productos, cantidades y un estado.",
      "El alcance quedó en encargos, sin pagos ni carrito abandonado.",
    ],
    accent: "#ede4d3",
    featured: true,
  },
  {
    slug: "tablero-de-equipo",
    title: "Tablero de equipo",
    year: "2024",
    category: "Herramienta interna",
    summary:
      "Un tablero para seguir tareas de un equipo chico, con responsables y un estado que todo el mundo lee igual.",
    problem:
      "El seguimiento estaba repartido entre un documento y un chat. Nadie sabía qué estaba bloqueado.",
    solution:
      "Columnas con tareas, responsable y una nota corta. Un API guarda los movimientos y deja el historial mínimo del cambio de estado.",
    role: "Diseño del flujo, componentes de la UI y endpoints.",
    stack: ["React", "TypeScript", "Node.js"],
    highlights: [
      "Tres estados y nada más: por hacer, en curso, listo.",
      "Cada tarjeta muestra responsable y el último cambio.",
      "Pensado para un equipo, no para reemplazar una suite completa.",
    ],
    accent: "#e8bc6b",
    featured: false,
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return undefined;

  const next = projects[(index + 1) % projects.length];
  return next?.slug === slug ? undefined : next;
}
