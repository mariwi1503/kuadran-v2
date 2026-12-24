import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { findStory, projectStories } from "@/content/portfolio";
import { getProject } from "@/content/projects";
import { ContactSection } from "@/features/contact/contact-section";
import { StoryClosing } from "@/features/portfolio/story-closing";
import { StoryHeader } from "@/features/portfolio/story-header";
import { StoryResults } from "@/features/portfolio/story-results";
import { StoryScreens } from "@/features/portfolio/story-screens";
import { StorySummary } from "@/features/portfolio/story-summary";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

/** Proyek tanpa cerita lengkap tidak punya halaman, jadi alamatnya 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projectStories.map(({ slug }) => ({ slug }));
}

async function getStory(params: ProjectPageProps["params"]) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();
  return { story, project: getProject(slug) };
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { project } = await getStory(params);
  return { title: project.title, description: project.description };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { story, project } = await getStory(params);

  return (
    <>
      <StoryHeader project={project} story={story} />
      <StorySummary problem={story.problem} solution={story.solution} />
      <StoryScreens screens={story.screens} />
      <StoryResults results={story.results} />
      <StoryClosing category={project.service} />
      <ContactSection />
    </>
  );
}
