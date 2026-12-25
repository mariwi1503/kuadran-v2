import { site as source } from "../id/site";
import type { Site } from "../types";
import { toEnglishPath } from "./to-english-path";

export const site = {
  ...source,
  homeTitle: "Software House and IT Consultant in Batam",
  description:
    "A software house and IT consultant in Batam, Indonesia. We help companies and government agencies plan, build, and maintain their applications.",
  nav: {
    home: { label: "Home", href: toEnglishPath(source.nav.home.href) },
    portfolio: { label: "Portfolio", href: toEnglishPath(source.nav.portfolio.href) },
    about: { label: "About us", href: toEnglishPath(source.nav.about.href) },
    consultation: { ...source.nav.consultation, label: "Free consultation" },
  },
} as const satisfies Site;
