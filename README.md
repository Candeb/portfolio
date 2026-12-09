# Portfolio

Base de un portfolio personal para una desarrolladora full stack. La home es una landing y el resto del sitio vive en páginas propias.

## Stack

- React + TypeScript, con Vite
- React Router, para las páginas
- Tailwind CSS, para los estilos
- ESLint

Tailwind es el enfoque de estilos que más aparece hoy en búsquedas de frontend y full stack: las clases viven junto al componente y no hace falta mantener una hoja de estilos aparte por pantalla.

## Scripts

```bash
npm install
npm run dev
npm run lint
npm run build
```

`npm run dev` abre el sitio en local. `npm run build` comprueba los tipos y genera la carpeta `dist`.

## Qué editar primero

Los textos no están mezclados con el diseño.

- `src/content/site.ts`: nombre, correo, redes, navegación, proceso, habilidades y trayectoria.
- `src/content/projects.ts`: proyectos. `featured: true` los muestra en la home. `liveUrl` y `repoUrl` son opcionales.
- `index.html`: descripción para buscadores.

## Páginas

| Ruta | Qué es |
| --- | --- |
| `/` | Landing: presentación, enfoque, proceso, proyectos, habilidades y contacto |
| `/proyectos` | Archivo de proyectos |
| `/proyectos/:slug` | Ficha de un proyecto |
| `/sobre-mi` | Trayectoria y formación |
| `/contacto` | Formulario |

El formulario todavía no tiene backend. Valida los campos y abre el cliente de correo con el mensaje armado. Cuando quieras recibirlo en un servicio, el lugar para conectarlo es `src/components/contact/ContactForm.tsx`.

## Estructura

```text
src/
  components/   piezas reutilizables (layout, tarjetas, formulario)
  content/      datos del sitio
  pages/        una página por ruta
  sections/     bloques de la landing
```
