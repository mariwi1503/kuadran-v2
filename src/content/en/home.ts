import * as source from "../id/home";
import type { Feature, Guarantee, ProcessStep, SampleFlag, ServiceId } from "../types";

export const homeHero = {
  title: "Software that follows your business",
  primaryAction: { ...source.homeHero.primaryAction, label: "Free consultation" },
  secondaryAction: { ...source.homeHero.secondaryAction, label: "See our work" },
  servicesLabel: "Main services",
  objectLabel: "3D Kuadran logo: four quadrant blocks, one of them red",
} as const;

export const homeClients = {
  title: "Trusted by companies and government agencies",
  moreLabel: "See all clients",
  lessLabel: "Show fewer",
} as const;

export const homeProblems = {
  title: "Does any of this sound familiar?",
  beforeLabel: "What happens now",
  afterLabel: "With the right system",
  items: [
    {
      before: "Stock and finance data is scattered across many Excel files",
      after: "Every department works from the same data",
    },
    {
      before: "Reports are only ready days after the month closes",
      after: "Reports can be opened any time, with no waiting for a recap",
    },
    {
      before: "Orders come in through chat and some get missed",
      after: "Every order is recorded and tracked until it is done",
    },
    {
      before: "The old application is hard to change because its developer has left",
      after: "We study it, fix it, or rebuild it step by step",
    },
  ],
  question: "Not sure what system you need?",
  action: { ...source.homeProblems.action, label: "Let us help you map it out" },
} as const;

export const homeServices = {
  title: "From advice to an application that is ready to use",
  consultation: {
    description: "Start here if you don't know exactly what you need yet.",
    points: [
      "Map your workflow and its obstacles",
      "Assess your existing systems",
      "Prepare a plan and budget",
      "Guide your choice of technology",
    ],
    action: { ...source.homeServices.consultation.action, label: "Schedule a consultation" },
  },
  apps: {
    desktop: {
      description: "For daily work at the office",
      examples: "Examples: cashier, accounting, warehouse, document printing",
    },
    web: {
      description: "Open it from anywhere in a browser",
      examples: "Examples: report dashboards, customer portals, online services",
    },
    mobile: {
      description: "For customers and field teams",
      examples: "Examples: ordering, courier tracking, attendance",
    },
    custom: {
      description: "When no ready-made application fits",
      examples: "Examples: approval flows, system integration, special processes",
    },
    ai: {
      description: "Applications assisted by artificial intelligence",
      examples: "Examples: chat assistants, document reading, report summaries",
    },
  } satisfies Record<Exclude<ServiceId, "consultation">, { description: string; examples: string }>,
} as const;

export const homeAi = {
  title: "AI for repetitive work",
  description: "Built as a new application, or added to the systems you already use.",
  actionLabel: "More about AI App",
  items: [
    {
      title: "Answering customer questions",
      description: "A chat assistant that answers from your business information.",
    },
    {
      title: "Reading documents",
      description: "The contents of invoices, forms, and letters are turned into data.",
    },
    {
      title: "Finding company information",
      description: "Your team asks in everyday language and gets answers from internal documents.",
    },
    {
      title: "Summarizing reports",
      description: "Long data becomes a summary that is easy to read.",
    },
  ],
} as const satisfies { items: readonly Feature[]; [key: string]: unknown };

export const homePromo = {
  title: "Need a business website? From",
  description:
    "A landing page or company profile, with free domain and hosting for the first year.",
  actionLabel: "See website packages",
} as const;

export const homeCases = {
  ...source.homeCases,
  title: "Results you can feel in everyday work",
  actionLabel: "See the full portfolio",
  sampleNote: "Sample data. Names, figures, and images will be replaced with real projects.",
  lead: {
    ...source.homeCases.lead,
    description:
      "Unit sales and finance data that used to be separate now goes into one desktop application.",
  },
} as const;

export const homeProcess = {
  ...source.homeProcess,
  title: "Six steps from idea to an application in use",
  sampleNote: "The duration of each stage is an example for a medium-sized project.",
  deliverableLabel: "You receive:",
  steps: [
    {
      title: "Consultation",
      description: "We listen to your needs, obstacles, and business targets.",
      deliverable: "Initial recommendation",
    },
    {
      title: "Requirements analysis",
      duration: "1 week",
      description: "We map your workflow and agree on the features to build.",
      deliverable: "Scope and quotation",
    },
    {
      title: "Design",
      duration: "2 weeks",
      description: "We design screens you can try before anything is built.",
      deliverable: "Application prototype",
    },
    {
      title: "Development",
      duration: "6 to 12 weeks",
      description: "We build the application in stages and show you the progress.",
      deliverable: "A test version at every stage",
    },
    {
      title: "Testing",
      duration: "2 weeks",
      description: "Your team tries the application, then we fix what they find.",
      deliverable: "An application ready to use",
    },
    {
      title: "Launch and support",
      duration: "1 week, then ongoing",
      description: "We install the application, train your team, and support you afterwards.",
      deliverable: "Training and a user guide",
    },
  ],
} as const satisfies SampleFlag & { steps: readonly ProcessStep[]; [key: string]: unknown };

export const homeGuarantees = {
  ...source.homeGuarantees,
  title: "We don't leave your project once it is finished",
  sampleNote: "Sample terms. To be adjusted to Kuadran's policy.",
  items: [
    {
      value: "3 months",
      title: "Repair warranty",
      description: "We fix faults in the application at no extra cost.",
    },
    {
      value: "100%",
      title: "You own the source code",
      description: "All code is handed over once the project is finished and paid for.",
    },
    {
      value: "NDA",
      title: "Your data stays confidential",
      description: "A confidentiality agreement is signed before the project starts.",
    },
    {
      value: "1 day",
      title: "Response time",
      description: "Questions and issues are answered within one working day.",
    },
  ],
} as const satisfies SampleFlag & { items: readonly Guarantee[]; [key: string]: unknown };

export const homeDirector = {
  title: "Your technology investment should be one to be proud of",
  message:
    "We understand that every company expects the best from the information systems and technology it uses. That is why we commit our best resources to your company.",
  actionLabel: "More about us",
} as const;
