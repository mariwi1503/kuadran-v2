import {
  aiService as aiSource,
  consultation as consultationSource,
  quadrantServices as quadrantSource,
  serviceHeroActions as actionSource,
} from "../id/services";
import type { Service } from "../types";
import { toEnglishPath } from "./to-english-path";

const [desktop, web, mobile, custom] = quadrantSource;

export const consultation = {
  ...consultationSource,
  name: "IT Consulting",
  tagline: "Not sure which one you need?",
  href: toEnglishPath(consultationSource.href),
} as const satisfies Service;

export const serviceHeroActions = {
  primary: { ...actionSource.primary, label: "Free consultation" },
  secondary: { ...actionSource.secondary, label: "See a case study" },
  products: { ...actionSource.products, label: "See what we can build" },
} as const;

export const quadrantServices = [
  { ...desktop, tagline: "Runs on office computers", href: toEnglishPath(desktop.href) },
  { ...web, tagline: "Opens in a browser", href: toEnglishPath(web.href) },
  { ...mobile, tagline: "Android and iOS", href: toEnglishPath(mobile.href) },
  { ...custom, tagline: "Built around your needs", href: toEnglishPath(custom.href) },
] as const satisfies readonly (Service & { slug: string })[];

export const aiService = {
  ...aiSource,
  tagline: "Assisted by artificial intelligence",
  href: toEnglishPath(aiSource.href),
} as const satisfies Service & { slug: string };

export const appServices = [...quadrantServices, aiService] as const;
