import * as source from "../id/packages";
import type {
  DetailItem,
  Faq,
  Feature,
  SampleFlag,
  WebsiteExample,
  WebsitePackage,
} from "../types";
import { appServices } from "./services";
import { toEnglishPath } from "./to-english-path";

const [lite, business, pro, custom] = source.packageList;
const [shop, contractor, clinic] = source.packagesExamples.items;

export const websitePackages = {
  ...source.websitePackages,
  name: "Website Packages",
  href: toEnglishPath(source.websitePackages.href),
  offer: "free domain and hosting for the first year",
} as const;

export const packagesHero = {
  title: "A website for your business from",
  description:
    "A landing page or company profile, ready to go live. Free domain and hosting for the first year.",
  primaryAction: { ...source.packagesHero.primaryAction, label: "See packages" },
  whatsappAction: {
    label: "Ask on WhatsApp",
    message: "Hello Kuadran, I have a question about the Website Packages.",
  },
  objectLabel: "3D website with a price tag starting from",
} as const;

export const packageList = [
  {
    ...lite,
    description: "A one-page landing page or company profile.",
    pages: "1 page",
    revisions: "2 rounds",
    duration: "5 working days",
    features: "WhatsApp button",
  },
  {
    ...business,
    name: "Business",
    description: "A company profile for an established business.",
    pages: "Up to 5 pages",
    revisions: "3 rounds",
    duration: "10 working days",
    features: "WhatsApp and contact form",
  },
  {
    ...pro,
    description: "For businesses with many services or projects.",
    pages: "Up to 12 pages",
    revisions: "4 rounds",
    duration: "15 working days",
    features: "Contact form, map, and articles",
  },
  {
    ...custom,
    description: "For needs beyond the three packages.",
    pages: "As needed",
    revisions: "Agreed together",
    duration: "Depends on the content",
    features: "Online store, bookings, and more",
  },
] as const satisfies readonly WebsitePackage[];

export const packagesOverview = {
  ...source.packagesOverview,
  title: "Choose your package",
  priceLabel: "from",
  details: { pages: "Pages", revisions: "Revisions", duration: "Timeline", features: "Features" },
  chooseLabel: (name: string) => `Choose ${name}`,
  sampleNote:
    "The Business and Pro prices, and the details of every package, are still placeholders.",
  custom: {
    label: "price",
    priceLabel: "Contact us",
    message: "Hello Kuadran, I have a question about the Custom Website Package.",
  },
  question: "Not sure which one to choose?",
  action: { ...source.packagesOverview.action, label: "Tell us what you need" },
  closing: "the consultation is free.",
} as const satisfies SampleFlag & { [key: string]: unknown };

export const packagesIncluded = {
  title: "Included in every package",
  items: [
    { title: "Free domain", description: "Your own web address for the first year." },
    { title: "Free hosting", description: "A home for your website for the first year." },
    {
      title: "Looks good on phones",
      description: "The layout adapts to computers, tablets, and phones.",
    },
    { title: "WhatsApp button", description: "Visitors can reach you right away." },
    { title: "Secure https address", description: "Browsers mark your website as secure." },
    {
      title: "Ready for Google",
      description: "Page titles and descriptions are filled in from the start.",
    },
  ],
} as const satisfies { title: string; items: readonly Feature[] };

export const packagesExamples = {
  ...source.packagesExamples,
  title: "What it can look like",
  packageLabel: (name: string) => `Suits the ${name} package`,
  sampleNote: "Sample images. They will be replaced with real client websites.",
  items: [
    {
      title: "Shop promotion",
      packageName: "Lite",
      image: { ...shop.image, alt: "Sample promotional landing page" },
    },
    {
      title: "Contractor",
      packageName: "Business",
      image: { ...contractor.image, alt: "Sample company profile for a contractor" },
    },
    {
      title: "Clinic",
      packageName: "Pro",
      image: { ...clinic.image, alt: "Sample clinic website" },
    },
  ],
} as const satisfies SampleFlag & {
  items: readonly WebsiteExample[];
  [key: string]: unknown;
};

export const packagesRenewal = {
  title: "Costs after the first year",
  description: "We tell you up front so there are no surprises.",
  items: [
    { label: "First year", value: "Domain and hosting are included in the package price" },
    {
      label: "Domain and hosting renewal",
      value: "Paid every year. We tell you the amount before you order",
    },
    { label: "Development cost", value: "Paid only once" },
  ],
} as const satisfies { title: string; description: string; items: readonly DetailItem[] };

export const packagesOrder = {
  title: "How to order",
  steps: [
    {
      title: "Choose a package",
      description: "Tell us about your business. We'll help you pick the right one.",
    },
    {
      title: "Send your materials",
      description: "Logo, photos, and website content. We'll give you a list.",
    },
    { title: "Review and revise", description: "You check the result before it goes live." },
    { title: "Website goes live", description: "Domain and hosting are already active." },
  ],
} as const satisfies { title: string; steps: readonly Feature[] };

export const packagesFaq = {
  title: "Questions about website packages",
  items: [
    {
      question: 'Why does the price say "from"?',
      answer:
        "That price covers the package contents above. If you need extra pages or features, we tell you the cost before we start. For larger needs, there is the Custom package.",
    },
    {
      question: "How is this different from a web app?",
      answer: [
        "A website introduces your business. A web app is for getting work done, such as recording orders or viewing reports. We cover those needs in our ",
        { label: "Web Apps service", href: appServices[1].href },
        ".",
      ],
    },
    {
      question: "What if I don't have a logo or photos yet?",
      answer: "We can still start. Tell us what you already have, and we'll advise on the rest.",
    },
    {
      question: "Can the website be extended later?",
      answer:
        "Yes. New pages, an online store, or connections to other applications can be added afterwards.",
    },
  ],
} as const satisfies { title: string; items: readonly Faq[] };

export const packagesContact = { title: "Start your website" } as const;
