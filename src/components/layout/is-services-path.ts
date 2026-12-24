import { websitePackages } from "@/content/packages";

/** Paket Website ada di dalam menu Layanan, jadi ikut menandai menunya. */
export function isServicesPath(pathname: string): boolean {
  return pathname.startsWith("/layanan/") || pathname === websitePackages.href;
}
