import type { MetadataRoute } from "next";
import { websitePackages } from "@/content/id/packages";
import { projectStories } from "@/content/id/portfolio";
import { appServices, consultation } from "@/content/id/services";
import { site } from "@/content/id/site";
import { getLanguageUrls } from "@/lib/get-alternates";
import { locales, localizePath } from "@/lib/locale";

const toUrl = (path: string) => new URL(path, site.website.href).href;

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
  return paths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(getLanguageUrls(path)).map(([language, url]) => [language, toUrl(url)]),
    );
    return locales.map((locale) => ({
      url: toUrl(localizePath(path, locale)),
      alternates: { languages },
    }));
  });
}
