export type Project = {
  slug: string;
  title: string;
  year: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  stack: readonly string[];
  highlights: readonly string[];
  accent: string;
  featured: boolean;
  liveUrl?: string;
  repoUrl?: string;
};

export const projects: readonly Project[] = [];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects() {
  return projects.filter((project) => project.featured);
}

export function getNextProject(slug: string) {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return undefined;

  const next = projects[(index + 1) % projects.length];
  return next?.slug === slug ? undefined : next;
}
