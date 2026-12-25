import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import type { ProjectCategory } from "@/content/types";
import { LeadProject } from "./lead-project";
import { ProjectBrowser } from "./project-browser";
import { ProjectCard } from "./project-card";

export async function ProjectSection() {
  const { projectCategories, projectList, projects } = await getContent();
  const [lead, ...others] = projects;
  const usedIds = new Set<ProjectCategory>(projects.flatMap(({ categories }) => categories));
  const usedCategories = projectCategories.filter(({ id }) => usedIds.has(id));

  return (
    <Section id="proyek" spacing="listing">
      <ProjectBrowser
        categories={usedCategories}
        filterLabel={projectList.filterLabel}
        allLabel={projectList.allLabel}
        lead={{ id: lead.slug, categories: lead.categories, card: <LeadProject project={lead} /> }}
        items={others.map((project) => ({
          id: project.slug,
          categories: project.categories,
          card: <ProjectCard project={project} />,
        }))}
      />
    </Section>
  );
}
