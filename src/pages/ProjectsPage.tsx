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
        Cada ficha separa el problema, lo que se construyó y el stack. Reemplazá los ejemplos desde
        src/content/projects.ts.
      </PageHeader>
      <div className="mx-auto w-full max-w-6xl px-5 pt-14 md:px-8">
        <FlowerRow start={4} />
      </div>
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-5 pb-14 md:px-8 md:pb-20">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
