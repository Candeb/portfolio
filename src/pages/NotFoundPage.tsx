import { Link } from "react-router";
import { usePageTitle } from "@/hooks/usePageTitle";

export function NotFoundPage() {
  usePageTitle("Página no encontrada");

  return (
    <div className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-center px-5 pt-32 pb-20 md:px-8">
      <p className="text-[11px] uppercase tracking-[0.2em] text-accent">404</p>
      <h1 className="mt-4 font-display text-5xl uppercase leading-[0.9] md:text-7xl">Esta página no existe.</h1>
      <p className="mt-4 max-w-lg text-muted">
        El enlace puede estar viejo o el proyecto todavía no está cargado.
      </p>
      <Link to="/" className="mt-8 text-sm font-medium underline-offset-4 hover:underline">
        Volver al inicio
      </Link>
    </div>
  );
}
