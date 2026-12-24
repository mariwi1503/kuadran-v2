import type { MetadataRoute } from "next";
import { websitePackages } from "@/content/packages";
import { projectStories } from "@/content/portfolio";
import { appServices, consultation } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const { home, portfolio, about } = site.nav;
  const paths = [
    home.href,
    consultation.href,
    ...appServices.map(({ href }) => href),
    websitePackages.href,
    portfolio.href,
    ...projectStories.map(({ slug }) => `${portfolio.href}/${slug}`),
    about.href,
  ];
  return paths.map((path) => ({ url: new URL(path, site.website.href).href }));
}
