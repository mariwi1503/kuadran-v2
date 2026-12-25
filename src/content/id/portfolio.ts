import { appServices } from "./services";
import type { ProjectCategory, ProjectStory } from "../types";

export const portfolioHero = {
  title: "Masalah yang sudah kami bantu selesaikan",
  description:
    "Dari pajak kendaraan sampai pengiriman barang. Lihat aplikasi dan website yang sudah kami buat.",
  primaryAction: { label: "Lihat proyek", href: "#proyek" },
  secondaryAction: { label: "Konsultasi gratis", href: "#kontak" },
  objectLabel: "Susunan layar aplikasi web, desktop, dan ponsel 3D",
} as const;

/** Layanan yang bisa dimiliki proyek. Yang belum punya proyek tidak tampil di saringan. */
export const projectCategories = [
  ...appServices.map(({ id, name }) => ({ id, name })),
  { id: "website", name: "Website" },
] as const satisfies readonly { id: ProjectCategory; name: string }[];

export function getCategoryName(id: ProjectCategory): string {
  return projectCategories.find((category) => category.id === id)?.name ?? "";
}

export const projectList = {
  filterLabel: "Saring menurut layanan",
  allLabel: "Semua",
  storyLabel: "Baca cerita lengkapnya",
  openLabel: (title: string) => `Buka proyek ${title}`,
} as const;

export const portfolioContact = { title: "Punya masalah yang mirip?" } as const;

/** Teks yang sama di semua halaman detail proyek. */
export const storyTexts = {
  backLabel: "Kembali ke portofolio",
  clientLabel: "Klien",
  serviceLabel: "Layanan",
  durationLabel: "Lama pengerjaan",
  usersLabel: "Pengguna",
  problemTitle: "Masalahnya",
  solutionTitle: "Yang kami buat",
  screensTitle: "Tampilan aplikasinya",
  resultsTitle: "Setelah dipakai",
  question: "Butuh aplikasi seperti ini?",
  serviceAction: (name: string) => `Pelajari layanan ${name}`,
  moreAction: "Lihat proyek lain",
} as const;

/**
 * Proyek yang punya halaman detail. Menambah cerita di sini otomatis membuat halamannya.
 * Masih kosong karena lama pengerjaan, jumlah pengguna, dan hasil proyek asli belum ada.
 */
export const projectStories: readonly ProjectStory[] = [];

export function findStory(slug: string): ProjectStory | undefined {
  return projectStories.find((story) => story.slug === slug);
}
