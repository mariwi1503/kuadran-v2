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

/** Empat layanan yang diwakili empat kuadran logo di hero Beranda. */
export const quadrantServices = [
  {
    id: "desktop",
    slug: "desktop-app",
    name: "Desktop App",
    tagline: "Berjalan di komputer kantor",
    href: "/layanan/desktop-app",
  },
  {
    id: "web",
    slug: "web-app",
    name: "Web App",
    tagline: "Dibuka lewat browser",
    href: "/layanan/web-app",
  },
  {
    id: "mobile",
    slug: "mobile-app",
    name: "Mobile App",
    tagline: "Android dan iOS",
    href: "/layanan/mobile-app",
  },
  {
    id: "custom",
    slug: "custom-app",
    name: "Custom App",
    tagline: "Dibuat sesuai kebutuhan Anda",
    href: "/layanan/custom-app",
  },
] as const satisfies readonly (Service & { slug: string })[];

export const aiService = {
  id: "ai",
  slug: "ai-app",
  name: "AI App",
  tagline: "Dibantu kecerdasan buatan",
  href: "/layanan/ai-app",
} as const satisfies Service & { slug: string };

/** Semua layanan pembuatan aplikasi, untuk menu, formulir, dan halaman layanan. */
export const appServices = [...quadrantServices, aiService] as const;
