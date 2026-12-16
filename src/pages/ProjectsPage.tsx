import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { FlowerRow } from "@/components/ui/Flower";
import { PageHeader } from "@/components/ui/PageHeader";
import { usePageTitle } from "@/hooks/usePageTitle";

export function ProjectsPage() {
  usePageTitle("Proyectos");

  return (
    <>
      <PageHeader label="Archivo" title="Proyectos" tone="violet">
        Esta página está en proceso. Las fichas van a aparecer cuando haya proyectos reales para
        contar.
      </PageHeader>
      <div className="mx-auto w-full max-w-6xl px-5 pt-14 md:px-8">
        <FlowerRow start={4} />
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 pb-14 md:px-8 md:pb-20">
        {projects.length > 0 ? (
          projects.map((project) => <ProjectCard key={project.slug} project={project} />)
        ) : (
          <article className="rounded-3xl border border-line bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-medium text-faint">En proceso</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Contenido en construcción
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted">
              Todavía no hay proyectos para mostrar.
            </p>
          </article>
        )}
      </div>
    </>
  );
}
