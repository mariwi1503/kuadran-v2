import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import { isLocale } from "@/lib/locale";
import type { Locale } from "@/lib/locale";
import { dictionary as en } from "./en/dictionary";
import { dictionary as id } from "./id/dictionary";
import type { Content } from "./types";

/** Tipe ini membuat build gagal kalau ada isi yang belum ada di salah satu bahasa. */
const contents: Record<Locale, Content> = { id, en };

/** Bahasa halaman yang sedang dibuka. Hanya untuk Server Component. */
export async function getLocale(): Promise<Locale> {
  const locale = await lang();
  if (!isLocale(locale)) notFound();
  return locale;
}

/** Semua isi website dalam bahasa halaman yang sedang dibuka. Hanya untuk Server Component. */
export async function getContent(): Promise<Content> {
  return contents[await getLocale()];
}
