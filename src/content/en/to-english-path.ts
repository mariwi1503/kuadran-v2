import { localizePath } from "@/lib/locale";

/** Alamat halaman yang sama di versi Inggris, misalnya "/en/portofolio". */
export function toEnglishPath(href: string): string {
  return localizePath(href, "en");
}
