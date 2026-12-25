import * as source from "../id/portfolio";
import type { ProjectCategory, ProjectStory } from "../types";
import { getProject } from "./projects";
import { consultation, quadrantServices } from "./services";

const [propertyReports] = source.projectStories;
const [unitPlan, unitSales] = propertyReports.screens;

export const portfolioHero = {
  title: "Problems we have helped solve",
  description:
    "From late reports to deliveries that are hard to track. See what we built and what changed afterwards.",
  primaryAction: { ...source.portfolioHero.primaryAction, label: "See projects" },
  secondaryAction: { ...source.portfolioHero.secondaryAction, label: "Free consultation" },
  objectLabel: "3D stack of web, desktop, and phone application screens",
} as const;

export const projectCategories = [
  ...quadrantServices.map(({ id, name }) => ({ id, name })),
  { id: "website", name: "Website" },
  { id: consultation.id, name: consultation.name },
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

export const projectStories = [
  {
    ...propertyReports,
    duration: "14 weeks",
    users: "12 people",
    problem: [
      "Unit sales, unit stock, and finance were recorded in three separate files by different departments.",
      "At the end of every month, the figures had to be matched one by one before the report could reach management.",
    ],
    solution: [
      "One desktop application shared by the sales and finance teams, connected through the office server.",
      "As soon as a sale is recorded, the unit status, installment schedule, and financial reports are updated too.",
    ],
    screens: [
      {
        title: "Unit plan",
        description: "See available, reserved, and sold units at a glance.",
        image: { ...unitPlan.image, alt: "Unit plan and status screen" },
      },
      {
        title: "Unit sales",
        description: "Buyer details and installment schedules are entered once.",
        image: { ...unitSales.image, alt: "Unit sales entry screen" },
      },
    ],
    results: [
      getProject(propertyReports.slug).result,
      { value: "3 files into 1", label: "source for sales, unit, and finance data" },
      { value: "0 manual recaps", label: "because figures come straight from transactions" },
    ],
  },
] as const satisfies readonly ProjectStory[];

export function findStory(slug: string): ProjectStory | undefined {
  return projectStories.find((story) => story.slug === slug);
}
