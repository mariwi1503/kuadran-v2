import {
  aiService as aiSource,
  consultation as consultationSource,
  appServices as appSource,
  serviceHeroActions as actionSource,
} from "../id/services";
import type { Service } from "../types";
import { toEnglishPath } from "./to-english-path";

const [desktop, web, mobile] = appSource;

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

export const aiService = {
  ...aiSource,
  name: "AI Apps",
  tagline: "Assisted by artificial intelligence",
  href: toEnglishPath(aiSource.href),
} as const satisfies Service & { slug: string };

export const appServices = [
  {
    ...desktop,
    name: "Desktop Apps",
    tagline: "Runs on office computers",
    href: toEnglishPath(desktop.href),
  },
  { ...web, name: "Web Apps", tagline: "Opens in a browser", href: toEnglishPath(web.href) },
  { ...mobile, name: "Mobile Apps", tagline: "Android and iOS", href: toEnglishPath(mobile.href) },
  aiService,
] as const satisfies readonly (Service & { slug: string })[];
