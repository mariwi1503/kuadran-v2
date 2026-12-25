import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getContent } from "@/content/get-content";
import { projectStories } from "@/content/id/portfolio";
import { ContactSection } from "@/features/contact/contact-section";
import { StoryClosing } from "@/features/portfolio/story-closing";
import { StoryHeader } from "@/features/portfolio/story-header";
import { StoryResults } from "@/features/portfolio/story-results";
import { StoryScreens } from "@/features/portfolio/story-screens";
import { StorySummary } from "@/features/portfolio/story-summary";
import { getAlternates } from "@/lib/get-alternates";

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
  const { findStory, getProject, site } = await getContent();
  const story = findStory(slug);
  if (!story) notFound();
  return { story, project: getProject(slug), href: `${site.nav.portfolio.href}/${slug}` };
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { project, href } = await getStory(params);
  return {
    title: project.title,
    description: project.description,
    alternates: getAlternates(href),
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { story, project } = await getStory(params);

  return (
    <>
      <StoryHeader project={project} story={story} />
      <StorySummary problem={story.problem} solution={story.solution} />
      <StoryScreens screens={story.screens} />
      <StoryResults results={story.results} />
      <StoryClosing categories={project.categories} />
      <ContactSection />
    </>
  );
}
