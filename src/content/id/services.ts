import type { Service } from "../types";

export const consultation = {
  id: "consultation",
  name: "Konsultasi IT",
  tagline: "Belum tahu butuh yang mana?",
  href: "/layanan/konsultasi-it",
} as const satisfies Service;

/** Tombol di hero Konsultasi IT dan halaman layanan. */
export const serviceHeroActions = {
  primary: { label: "Konsultasi gratis", href: "#kontak" },
  secondary: { label: "Lihat contoh kasus", href: "#contoh" },
  /** Pengganti untuk layanan yang belum punya contoh kasus. */
  products: { label: "Lihat yang bisa dibuat", href: "#produk" },
} as const;

export const aiService = {
  id: "ai",
  slug: "ai-app",
  name: "Aplikasi AI",
  tagline: "Dibantu kecerdasan buatan",
  href: "/layanan/ai-app",
} as const satisfies Service & { slug: string };

/**
 * Semua layanan pembuatan aplikasi. Urutannya sama dengan empat kuadran logo di hero Beranda,
 * dengan yang terakhir sebagai blok merah.
 */
export const appServices = [
  {
    id: "desktop",
    slug: "desktop-app",
    name: "Aplikasi Desktop",
    tagline: "Berjalan di komputer kantor",
    href: "/layanan/desktop-app",
  },
  {
    id: "web",
    slug: "web-app",
    name: "Aplikasi Web",
    tagline: "Dibuka lewat browser",
    href: "/layanan/web-app",
  },
  {
    id: "mobile",
    slug: "mobile-app",
    name: "Aplikasi Mobile",
    tagline: "Android dan iOS",
    href: "/layanan/mobile-app",
  },
  aiService,
] as const satisfies readonly (Service & { slug: string })[];
