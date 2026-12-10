import { getFeaturedProjects } from "@/content/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Section } from "@/components/ui/Section";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FlowerRow } from "@/components/ui/Flower";
import { TextLink } from "@/components/ui/TextLink";

export function ProjectsPreviewSection() {
  const featured = getFeaturedProjects();

  return (
    <Section id="proyectos" tone="violet">
      <FlowerRow start={6} />
      <div className="band-dark">
        <div className="flex items-center justify-between">
          <SectionLabel index="03">Proyectos</SectionLabel>
        </div>
        <div className="mt-4 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="max-w-xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
              Trabajo real, contado corto
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Una selección para mostrar problema, solución y stack. El archivo completo está en su
              propia página.
            </p>
          </div>
          <TextLink to="/proyectos">Ver todos</TextLink>
        </div>
      </div>

      <div className="mt-12 grid gap-6">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </Section>
  );
}
