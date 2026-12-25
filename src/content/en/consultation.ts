import * as source from "../id/consultation";
import type { CaseStudy, Faq, Feature, NavLink, SampleFlag } from "../types";
import { websitePackages } from "./packages";
import { appServices, consultation } from "./services";

const [desktop, web, mobile, ai] = appServices;

export const consultationHero = {
  title: "Decide on the right system before you build it",
  description:
    "We study how you work, then give a clear recommendation: what you need, what it costs, and where to start.",
  objectLabel: "3D planning board, speech bubble, and magnifying glass",
} as const;

export const consultationGuide = {
  title: "Which application do you need?",
  description: "Start from the problem. Choose the one closest to your situation.",
  items: [
    {
      situation: "My business has no website yet, or the website is outdated",
      answer: { label: websitePackages.name, href: websitePackages.href },
    },
    {
      situation: "The cashier or warehouse must keep running even when the internet is down",
      answer: { label: desktop.name, href: desktop.href },
    },
    {
      situation: "Several branches need to see the same data",
      answer: { label: web.name, href: web.href },
    },
    {
      situation: "Customers want to order by phone, or the team works in the field",
      answer: { label: mobile.name, href: mobile.href },
    },
    {
      situation: "The team keeps answering the same questions, or copies documents one by one",
      answer: { label: ai.name, href: ai.href },
    },
    {
      situation: "Several applications are not connected, or you are still unsure",
      answer: { label: "Talk to us first", href: "#kontak" },
      isUndecided: true,
    },
  ],
} as const satisfies {
  title: string;
  description: string;
  items: readonly { situation: string; answer: NavLink; isUndecided?: boolean }[];
};

export const consultationWork = {
  title: "What we work on with you",
  illustrationLabel: "Sample recommendation document with priorities and an estimated budget",
  items: [
    {
      title: "Mapping your workflow",
      description: "We look at how data moves and where work gets stuck.",
    },
    {
      title: "Assessing your existing systems",
      description: "Which ones are still fit for use, need fixing, or should be replaced.",
    },
    {
      title: "Preparing a plan and budget",
      description: "Split into phases so the cost stays manageable.",
    },
    {
      title: "Guiding your choice of technology",
      description: "Buying something ready-made or building your own, with the reasons why.",
    },
  ],
} as const satisfies { title: string; illustrationLabel: string; items: readonly Feature[] };

export const consultationResults = {
  ...source.consultationResults,
  title: "What you get from the consultation",
  sampleNote: "Sample list. It will be adjusted to Kuadran's consulting service.",
  items: [
    { title: "Workflow map", description: "A picture of your current process" },
    { title: "List of obstacles", description: "Ordered from the most costly" },
    { title: "System recommendation", description: "The type of application that fits, and why" },
    { title: "Order of work", description: "What comes first and what can wait" },
    { title: "Cost estimate", description: "A budget range for each phase" },
    { title: "Time estimate", description: "When each part can start being used" },
  ],
} as const satisfies SampleFlag & {
  title: string;
  sampleNote: string;
  items: readonly Feature[];
};

export const consultationSteps = {
  title: "Free consultation for every customer",
  steps: [
    {
      title: "Send the form",
      description: "Tell us about your business and the problem you want to solve.",
    },
    {
      title: "Talk to our team",
      description: "We ask and listen, by phone or in person.",
    },
    {
      title: "Receive a recommendation",
      description: "You know which type of system fits and the first step to take.",
    },
  ],
  closing: "There is no consultation fee and no obligation to continue to a project.",
} as const satisfies { title: string; steps: readonly Feature[]; closing: string };

export const consultationCase = {
  ...source.consultationCase,
  need: "An accounting application that fits in with the system the company already used.",
  solution:
    "Oniq Accounting was connected to the existing system, and can be extended to areas beyond finance.",
} as const satisfies CaseStudy;

export const consultationFaq = {
  title: `Questions about ${consultation.name}`,
  items: [
    {
      question: "Do I have to build the application with Kuadran?",
      answer: "No. After the consultation, you are free to decide your next step.",
    },
    {
      question: "What should I prepare?",
      answer:
        "Just tell us about the work that causes the most trouble. Samples of the files or reports you use now will help.",
    },
    {
      question: "I already have an IT team. Is this still useful?",
      answer:
        "Yes. We work alongside your team, for example to assess an old system or prepare a development plan.",
    },
    {
      question: "Is it more expensive than a ready-made application?",
      answer:
        "The initial cost is usually higher. In return, you don't pay for features you don't use or change how your team works.",
    },
    {
      question: "Can we start with a small part?",
      answer:
        "Yes, and we often recommend it. The most urgent process is finished first, and other parts follow.",
    },
    {
      question: "What about the applications we already use?",
      answer:
        "We review them first. If they are still sound, we connect them. If not, we move the data to the new system.",
    },
  ],
} as const satisfies { title: string; items: readonly Faq[] };
