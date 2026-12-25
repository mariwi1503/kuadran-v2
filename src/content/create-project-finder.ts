import type { Project } from "./types";

/** Membuat pencari proyek untuk satu bahasa. */
export function createProjectFinder(projects: readonly Project[]) {
  return (slug: string): Project => {
    const project = projects.find((item) => item.slug === slug);
    if (!project) throw new Error(`Proyek "${slug}" tidak ada di content/id/projects.ts`);
    return project;
  };
}
