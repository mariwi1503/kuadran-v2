import type { NavigationContent } from "./navigation-content";

/** Paket Website ada di dalam menu Layanan, jadi ikut menandai menunya. */
export function isServicesPath(pathname: string, content: NavigationContent): boolean {
  const { consultation, appServices, websitePackages } = content;
  return [consultation, ...appServices, websitePackages].some(({ href }) => href === pathname);
}
