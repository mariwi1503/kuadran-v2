import type { Site } from "../types";

export const site = {
  name: "Kuadran Teknologi",
  legalName: "PT. Mitra Kuadran Teknologi",
  /** Judul tab dan hasil pencarian untuk Beranda. */
  homeTitle: "Software House dan Konsultan IT di Batam",
  description:
    "Software house dan konsultan IT di Batam. Kami membantu perusahaan dan pemerintah merencanakan, membangun, dan merawat aplikasinya.",
  address: ["Komp. Orchid Business Center", "Blok A2 No 10, Batam Center"],
  email: "info@kuadranteknologi.com",
  inquiryEmail: "info@kuadranteknologi.com",
  whatsapp: "+62 8123 504 5466",
  callCenterLabel: "Call center",
  callCenter: "(0778) 4169062",
  website: { label: "www.kuadranteknologi.com", href: "https://www.kuadranteknologi.com" },
  nav: {
    home: { label: "Beranda", href: "/" },
    portfolio: { label: "Portofolio", href: "/portofolio" },
    about: { label: "Tentang kami", href: "/tentang-kami" },
    consultation: { label: "Konsultasi gratis", href: "#kontak" },
  },
} as const satisfies Site;
