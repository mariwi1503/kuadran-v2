import type { MetadataRoute } from "next";
import { site } from "@/content/id/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: new URL("/sitemap.xml", site.website.href).href,
  };
}
