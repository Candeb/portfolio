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
  "Soy una persona curiosa, creativa y perseverante. Me interesa entender cómo funcionan las cosas, explorar posibilidades y encontrar distintas formas de llegar a un resultado.",
  "Cuando me enfrento a un problema, suelo empezar con muchas ideas dando vueltas. Necesito bajarlas a papel, ordenarlas, encontrar conexiones y explorar distintas posibilidades. Así voy desenredando las cosas hasta encontrar una solución que tenga sentido. No me aferro a una primera idea: cambiar de estrategia, replantear el problema y probar otros caminos también son parte del proceso.",
  "Creo que una solución no está terminada si solamente es funcional. También importa cómo se ve, cómo se siente y qué experiencia ofrece a quien la utiliza.",
  "Hoy busco participar en proyectos donde lo que se construye tenga una utilidad real, mejore una experiencia o resuelva una necesidad. Quiero aportar mis conocimientos, mi creatividad y mis ganas de encontrar nuevas formas de hacer las cosas.",
] as const;

export const workingMethod = [
  {
    title: "Del caos al orden.",
    text: "Generalmente tengo muchas cosas dando vueltas en la cabeza. Necesito bajarlas a papel, escribirlas como vengan, cambiarlas de lugar, separarlas por temas. Así voy desenredando las ideas y empiezan a aparecer las conexiones.",
  },
  {
    title: "Entender antes de resolver.",
    text: "Me gusta entender las cosas desde cero. Investigar, probar distintas posibilidades y encontrar la lógica detrás del problema. No creo que haya una sola forma de llegar a un resultado, y cambiar de estrategia o de mirada también es parte del proceso.",
  },
  {
    title: "Que funcione, pero que también se sienta bien.",
    text: "Para mí, una solución no está terminada si solamente es funcional. Me importan los detalles, la estética y la experiencia de quien la utiliza. Creo que la belleza también está en las cosas prácticas, en las que hacen que todo sea más fácil.",
  },
] as const;

export const experience = [
  {
    period: "Feb 2026 — Jun 2026",
    role: " Desarrolladora Backend",
    place: "SIG S.A.: Soluciones Informáticas Globales",
    description:
      "Desarrollo de automatizaciones con Python para consultar APIs, generar archivos y exportarlos diariamente a servidores externos."
  },
 
  {
    period: "May 2025 — Jul 2025",
    role: "Desarrolladora Frontend",
    place: "Proyectos freelance",
    description:
      "Diseño, desarrollo y despliegue de sitios web utilizando React.  josevpaoletti.com.ar     ecosupermercado.ar",
  }, {
    period: "Feb 2024 — Feb 2026",
    role: "Desarrolladora Frontend",
    place: "WAPE SRL",
    description:
      "Desarrollo de funcionalidades para aplicaciones web y móviles, integraciones con APIs y mejoras de experiencia de usuario.",
  },
  {
    period: "Feb 2024 — Ago 2024",
    role: " Desarrolladora Frontend VTEX IO",
    place: "Pierce Commerce",
    description:
      "Desarrollo y personalización de tiendas ecommerce con React y VTEX IO. Implementación de componentes y funcionalidades a partir de los requerimientos de cada cliente. ",
  },
] as const;

export const education = [
  {
    period: "2024 — 2026",
    title: "Tecnicatura Superior en Programación Full Stack",
    place: "Teclab Instituto Técnico Superior",
  },
  {
    period: "2022 – 2023",
    title: "Bootcamp intensivo Full Stack",
    place: "NUCBA",
  },
] as const;
