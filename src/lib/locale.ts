export const locales = ["id", "en"] as const;

export type Locale = (typeof locales)[number];

/** Alamat bahasa ini tidak memakai awalan, misalnya /portofolio. Bahasa lain memakai /en. */
export const defaultLocale = "id" satisfies Locale;

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

export function getPathLocale(pathname: string): Locale {
  const [, first] = pathname.split("/");
  return isLocale(first) ? first : defaultLocale;
}

/** Alamat tanpa awalan bahasa: "/en/portofolio" menjadi "/portofolio". */
function stripLocale(pathname: string): string {
  const [, first, ...rest] = pathname.split("/");
  return isLocale(first) ? `/${rest.join("/")}` : pathname;
}

/** Alamat halaman yang sama dalam bahasa lain. Tautan seperti "#kontak" tidak berubah. */
export function localizePath(href: string, locale: Locale): string {
  if (!href.startsWith("/")) return href;
  const path = stripLocale(href);
  if (locale === defaultLocale) return path;
  return path === "/" ? `/${locale}` : `/${locale}${path}`;
}
