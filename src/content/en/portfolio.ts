import * as source from "../id/portfolio";
import type { ProjectCategory, ProjectStory } from "../types";
import { appServices } from "./services";

export const portfolioHero = {
  title: "Problems we have helped solve",
  description:
    "From vehicle tax to goods delivery. See the applications and websites we have built.",
  primaryAction: { ...source.portfolioHero.primaryAction, label: "See projects" },
  secondaryAction: { ...source.portfolioHero.secondaryAction, label: "Free consultation" },
  objectLabel: "3D stack of web, desktop, and phone application screens",
} as const;

export const projectCategories = [
  ...appServices.map(({ id, name }) => ({ id, name })),
  { id: "website", name: "Website" },
] as const satisfies readonly { id: ProjectCategory; name: string }[];

export function getCategoryName(id: ProjectCategory): string {
  return projectCategories.find((category) => category.id === id)?.name ?? "";
}

export const projectList = {
  filterLabel: "Filter by service",
  allLabel: "All",
  storyLabel: "Read the full story",
  openLabel: (title: string) => `Open project: ${title}`,
} as const;

export const portfolioContact = { title: "Have a similar problem?" } as const;

export const storyTexts = {
  backLabel: "Back to portfolio",
  clientLabel: "Client",
  serviceLabel: "Service",
  durationLabel: "Duration",
  usersLabel: "Users",
  problemTitle: "The problem",
  solutionTitle: "What we built",
  screensTitle: "Inside the application",
  resultsTitle: "After launch",
  question: "Need an application like this?",
  serviceAction: (name: string) => `Learn about ${name}`,
  moreAction: "See other projects",
} as const;

export const projectStories: readonly ProjectStory[] = [];

export function findStory(slug: string): ProjectStory | undefined {
  return projectStories.find((story) => story.slug === slug);
}
