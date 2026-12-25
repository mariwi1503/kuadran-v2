import { SampleNote } from "@/components/shared/sample-note";
import { Section } from "@/components/ui/section";
import { getContent } from "@/content/get-content";
import { LeadProject } from "./lead-project";
import { ProjectBrowser } from "./project-browser";
import { ProjectCard } from "./project-card";

export async function ProjectSection() {
  const { caseSection, projectCategories, projectList, projects } = await getContent();
  const [lead, ...others] = projects;
  return (
    <Section id="proyek" spacing="listing">
      <ProjectBrowser
        categories={projectCategories}
        filterLabel={projectList.filterLabel}
        allLabel={projectList.allLabel}
        note={
          <SampleNote
            isSample={projects.some((project) => project.isSample)}
            note={caseSection.sampleNote}
          />
        }
        lead={{ id: lead.slug, service: lead.service, card: <LeadProject project={lead} /> }}
        items={others.map((project) => ({
          id: project.slug,
          service: project.service,
          card: <ProjectCard project={project} />,
        }))}
      />
    </Section>
  );
}
