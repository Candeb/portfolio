export const profile = {
  name: "<Candev/>",
  role: "Desarrolladora full stack",
  location: "San Juan, Argentina",
  email: "devcandelabustos@gmail.com",
  github: "https://github.com/tu-usuario",
  linkedin: "https://www.linkedin.com/in/tu-usuario",
  availability: "Abierta a proyectos y equipos",
  headline: "Imagino, luego existo",
  summary:
    "Diseño la experiencia, la programo y la conecto con los datos. El resultado es una aplicación que se puede usar, no solo una pantalla.",
};

export const navItems = [
  { to: "/", label: "Inicio" },
  { to: "/proyectos", label: "Proyectos" },
  { to: "/sobre-mi", label: "Sobre mí" },
  { to: "/contacto", label: "Contacto" },
] as const;

export const socialLinks = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Correo", href: `mailto:${profile.email}` },
] as const;

export const heroNotes = [
  {
    label: "Interfaz",
    value: "React, TypeScript y una UI que se entiende en el celular y en el escritorio.",
  },
  {
    label: "Servidor",
    value: "APIs, validación, autenticación y una base de datos con un modelo claro.",
  },
  {
    label: "Cierre",
    value: "Una versión usable, con el código ordenado para que otra persona pueda seguirlo.",
  },
] as const;

export const principles = [
  {
    title: "Contexto antes que código",
    text: "Entender quién usa el producto y qué tiene que pasar evita construir de más.",
  },
  {
    title: "Alcance que se puede entregar",
    text: "Prefiero una versión chica que funciona a una lista larga de funciones a medias.",
  },
  {
    title: "Interfaz y datos en el mismo plan",
    text: "La pantalla y la API se piensan juntas, para que el producto se sienta de una pieza.",
  },
] as const;

export const processSteps = [
  {
    number: "01",
    title: "Idea",
    text: "Definir el problema real y para quién importa resolverlo.",
  },
  {
    number: "02",
    title: "Validar",
    text: "Contrastar el alcance con quien lo va a usar y con lo que ya existe.",
  },
  {
    number: "03",
    title: "Diseñar",
    text: "Ordenar la arquitectura, la interfaz y las decisiones que no conviene improvisar.",
  },
  {
    number: "04",
    title: "Construir",
    text: "Desarrollar frontend, backend y datos, y dejarlo listo para usar.",
  },
] as const;

export const skillGroups = [
  {
    title: "Interfaz",
    text: "Pantallas claras, responsive y accesibles.",
    items: ["React", "TypeScript", "HTML y CSS", "Tailwind CSS"],
  },
  {
    title: "Servidor y datos",
    text: "APIs y persistencia para que el producto haga algo de verdad.",
    items: ["Node.js", "APIs REST", "SQL", "Autenticación"],
  },
  {
    title: "Forma de trabajo",
    text: "Código que otra persona puede leer, probar y desplegar.",
    items: ["Git", "Pruebas", "Accesibilidad", "Despliegue"],
  },
] as const;

export const aboutParagraphs = [
  "Soy una persona curiosa, creativa y perseverante. Me gusta entender cómo funcionan las cosas, explorar posibilidades y encontrar distintas formas de llegar a un resultado. No creo que haya una sola manera de resolver un problema: me gusta investigar, probar, cambiar de estrategia y replantear las ideas hasta encontrar una solución que tenga sentido.",
  "Contá un proyecto en el que hayas recorrido más de una capa: interfaz, lógica y datos. Quien lee un portfolio full stack quiere ver ese recorrido.",
  "Cerrá con el tipo de equipo o de problema que estás buscando. La página tiene que dejar en claro si tiene sentido escribirte.",
] as const;

export const experience = [
  {
    period: "2024 — actualidad",
    role: "Rol que tuviste",
    place: "Proyecto o empresa",
    description:
      "Una o dos líneas sobre qué construiste y cuál fue tu parte. Si tocaste frontend y backend, decilo.",
  },
  {
    period: "2023 — 2024",
    role: "Otro rol o práctica",
    place: "Otro lugar",
    description:
      "Segundo bloque para mostrar continuidad. Podés sumar o sacar entradas en src/content/site.ts.",
  },
] as const;

export const education = [
  {
    period: "Año — año",
    title: "Título o curso",
    place: "Institución",
  },
] as const;
