import { Link } from "react-router";
import type { Project } from "@/content/projects";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md">
      <Link to={`/proyectos/${project.slug}`} className="group block">
        <div className="h-28 md:h-40" style={{ backgroundColor: project.accent }} />
        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between gap-4 text-sm text-faint">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight transition-colors duration-300 group-hover:text-accent md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-3 max-w-3xl leading-relaxed text-muted">{project.summary}</p>
          <div className="mt-6 flex items-end justify-between gap-4">
            <ul className="flex flex-wrap gap-2">
              {project.stack.slice(0, 3).map((item) => (
                <li key={item} className="rounded-full bg-canvas px-3 py-1 text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
            <span className="shrink-0 text-sm font-medium text-ink">Ver →</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
