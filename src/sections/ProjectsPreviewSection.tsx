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
        <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <h2 className="max-w-xl font-display text-4xl font-semibold tracking-tight text-balance md:text-5xl">
              Contenido en construcción
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              Las fichas están en proceso. Cuando haya proyectos reales para contar, van a aparecer
              acá.
            </p>
          </div>
          <TextLink to="/proyectos">Ver todos</TextLink>
        </div>
      </div>

      <div className="mt-12 grid gap-6">
        {featured.length > 0 ? (
          featured.map((project) => <ProjectCard key={project.slug} project={project} />)
        ) : (
          <article className="rounded-3xl border border-line bg-white p-6 shadow-sm md:p-8">
            <p className="text-sm font-medium text-faint">En proceso</p>
            <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
              Contenido en construcción
            </h3>
            <p className="mt-3 max-w-3xl leading-relaxed text-muted">
              Todavía no hay proyectos para mostrar.
            </p>
          </article>
        )}
      </div>
    </Section>
  );
}
