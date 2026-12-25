import type { Locale } from "./locale";

const numberFormats = { id: "id-ID", en: "en-US" } as const satisfies Record<Locale, string>;

/** 1500000 menjadi "Rp1.500.000", atau "Rp1,500,000" dalam bahasa Inggris. */
export function formatPrice(amount: number, locale: Locale): string {
  return `Rp${amount.toLocaleString(numberFormats[locale])}`;
}
