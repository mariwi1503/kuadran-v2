import { usePathname } from "next/navigation";
import { getPathLocale, localizePath } from "./locale";

/**
 * Alamat halaman seperti yang terlihat di browser, beserta bahasanya. Saat dirender di server
 * halaman Indonesia beralamat /id/..., jadi awalannya dibuang supaya hasilnya sama dengan di browser.
 */
export function usePagePath() {
  const pathname = usePathname();
  const locale = getPathLocale(pathname);
  return { pathname: localizePath(pathname, locale), locale };
}
