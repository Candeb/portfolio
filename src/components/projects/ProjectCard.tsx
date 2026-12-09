import { Link } from "react-router";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="border border-line bg-canvas-raised transition-colors duration-300 hover:border-accent">
      <Link to={`/proyectos/${project.slug}`} className="group block">
        <div
          className="h-44 border-b border-line md:h-56"
          style={{
            background: `linear-gradient(120deg, ${project.accent} 0%, transparent 62%), var(--color-wine)`,
          }}
        />
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between gap-4 text-[11px] uppercase tracking-[0.18em] text-faint">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="mt-4 font-display text-4xl uppercase leading-none tracking-tight transition-colors duration-300 group-hover:text-accent md:text-6xl">
            {project.title}
          </h3>
          <p className="mt-4 max-w-3xl font-serif text-xl italic leading-snug text-muted">{project.summary}</p>
          <div className="mt-6 flex items-end justify-between gap-4">
            <ul className="flex flex-wrap gap-x-3 gap-y-1">
              {project.stack.slice(0, 3).map((item) => (
                <li key={item} className="text-[11px] uppercase tracking-[0.14em] text-faint">
                  {item}
                </li>
              ))}
            </ul>
            <span className="shrink-0 text-[11px] uppercase tracking-[0.16em]">Ver →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
