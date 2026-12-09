import { projects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { usePageTitle } from "@/hooks/usePageTitle";

export function ProjectsPage() {
  usePageTitle("Proyectos");

  return (
    <>
      <PageHeader label="Archivo" title="Proyectos">
        Cada ficha separa el problema, lo que se construyó y el stack. Reemplazá los ejemplos desde
        src/content/projects.ts.
      </PageHeader>
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-14 md:px-8 md:py-20">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
