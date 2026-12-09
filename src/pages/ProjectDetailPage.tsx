import { Link, useParams } from "react-router";
import { getNextProject, getProjectBySlug, type Project } from "@/content/projects";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { usePageTitle } from "@/hooks/usePageTitle";

export function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) return <NotFoundPage />;

  return <ProjectDetail project={project} />;
}

function ProjectDetail({ project }: { project: Project }) {
  const next = getNextProject(project.slug);
  usePageTitle(project.title);

  return (
    <article>
      <header
        className="border-b border-line"
        style={{
          background: `linear-gradient(120deg, ${project.accent}55, transparent 50%), var(--color-wine)`,
        }}
      >
        <div className="mx-auto w-full max-w-6xl px-5 pt-32 pb-16 md:px-8 md:pt-40 md:pb-24">
          <Link to="/proyectos" className="text-sm text-muted underline-offset-4 hover:text-ink hover:underline">
            ← Proyectos
          </Link>
          <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-accent">
            {project.category} · {project.year}
          </p>
          <h1 className="mt-4 max-w-4xl font-display text-5xl uppercase leading-[0.9] tracking-tight text-balance md:text-7xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-2xl italic leading-snug text-muted">{project.summary}</p>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-12 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="grid gap-10">
          <section>
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-faint">Problema</h2>
            <p className="mt-3 font-serif text-2xl italic leading-snug">{project.problem}</p>
          </section>
          <section>
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-faint">Qué se construyó</h2>
            <p className="mt-3 font-serif text-2xl italic leading-snug">{project.solution}</p>
          </section>
          <section>
            <h2 className="text-[11px] uppercase tracking-[0.18em] text-faint">Decisiones</h2>
            <ul className="mt-4 grid gap-3">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="border-l border-accent pl-4 text-muted">
                  {highlight}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="h-fit border border-line bg-canvas-raised p-6">
          <h2 className="text-[11px] uppercase tracking-[0.16em] text-faint">Rol</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">{project.role}</p>
          <h2 className="mt-8 text-[11px] uppercase tracking-[0.16em] text-faint">Stack</h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="rounded-full border border-line px-3 py-1 text-sm text-muted">
                {item}
              </li>
            ))}
          </ul>
          {project.liveUrl || project.repoUrl ? (
            <div className="mt-8 flex flex-col gap-3">
              {project.liveUrl ? (
                <a href={project.liveUrl} target="_blank" rel="noreferrer" className="text-sm font-medium hover:underline">
                  Ver online →
                </a>
              ) : null}
              {project.repoUrl ? (
                <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-sm font-medium hover:underline">
                  Ver código →
                </a>
              ) : null}
            </div>
          ) : null}
        </aside>
      </div>

      {next ? (
        <div className="border-t border-line">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-10 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="text-[11px] uppercase tracking-[0.16em] text-faint">Siguiente</p>
            <Link to={`/proyectos/${next.slug}`} className="font-display text-3xl uppercase leading-none hover:text-accent">
              {next.title} →
            </Link>
          </div>
        </div>
      ) : null}
    </article>
  );
}
