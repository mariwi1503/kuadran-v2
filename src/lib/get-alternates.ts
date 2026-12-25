import type { Metadata } from "next";
import { defaultLocale, getPathLocale, locales, localizePath } from "./locale";

/** Alamat halaman ini dalam semua bahasa. */
export function getLanguageUrls(href: string): Record<string, string> {
  return {
    ...Object.fromEntries(locales.map((locale) => [locale, localizePath(href, locale)])),
    "x-default": localizePath(href, defaultLocale),
  };
}

/** Memberi tahu mesin pencari bahwa versi Indonesia dan Inggris adalah halaman yang sama. */
export function getAlternates(href: string): Metadata["alternates"] {
  return { canonical: localizePath(href, getPathLocale(href)), languages: getLanguageUrls(href) };
}
