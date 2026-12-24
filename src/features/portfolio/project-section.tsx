import { SampleNote } from "@/components/shared/sample-note";
import { Section } from "@/components/ui/section";
import { caseSection, projects } from "@/content/projects";
import { LeadProject } from "./lead-project";
import { ProjectBrowser } from "./project-browser";
import { ProjectCard } from "./project-card";

const [lead, ...others] = projects;

export function ProjectSection() {
  return (
    <Section id="proyek" spacing="listing">
      <ProjectBrowser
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
