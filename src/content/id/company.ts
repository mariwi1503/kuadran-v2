import type { Director, Result } from "../types";

export const companyStats = [
  { value: "80+", label: "perusahaan, pelanggan, dan mitra mengandalkan aplikasi kami" },
  { value: "5", label: "kota besar di Indonesia dengan layanan pengembangan kami" },
  { value: "3", label: "negara yang kami layani: Indonesia, Singapura, dan Malaysia" },
] as const satisfies readonly Result[];

export const director = {
  name: "Algifanri Maulana, S.Si., M.MSI.",
  role: "Executive Director",
  photo: {
    src: "/images/team/direktur.jpg",
    alt: "Algifanri Maulana, Executive Director Kuadran Teknologi",
    width: 1100,
    height: 1533,
  },
} as const satisfies Director;
