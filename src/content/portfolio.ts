import { getProject } from "./projects";
import { consultation, quadrantServices } from "./services";
import type { ProjectCategory, ProjectStory } from "./types";

export const portfolioHero = {
  title: "Masalah yang sudah kami bantu selesaikan",
  description:
    "Dari laporan yang terlambat sampai kiriman yang sulit dilacak. Lihat apa yang kami buat dan apa yang berubah setelahnya.",
  primaryAction: { label: "Lihat proyek", href: "#proyek" },
  secondaryAction: { label: "Konsultasi gratis", href: "#kontak" },
  objectLabel: "Susunan layar aplikasi web, desktop, dan ponsel 3D",
} as const;

export const projectCategories = [
  // AI App ditambahkan setelah ada proyeknya, supaya saringannya tidak kosong.
  ...quadrantServices.map(({ id, name }) => ({ id, name })),
  { id: "website", name: "Website" },
  { id: consultation.id, name: consultation.name },
] as const satisfies readonly { id: ProjectCategory; name: string }[];

export function getCategoryName(id: ProjectCategory): string {
  return projectCategories.find((category) => category.id === id)?.name ?? "";
}

export const projectList = {
  filterLabel: "Saring menurut layanan",
  allLabel: "Semua",
  storyLabel: "Baca cerita lengkapnya",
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
  testimonial: {
    title: "Tempat testimoni klien",
    description: "Diisi kutipan asli beserta nama dan jabatan, setelah klien memberi izin.",
  },
  question: "Butuh aplikasi seperti ini?",
  serviceAction: (name: string) => `Pelajari layanan ${name}`,
  moreAction: "Lihat proyek lain",
} as const;

const screenshot = { width: 1600, height: 892 } as const;

/** Proyek yang punya halaman detail. Menambah cerita di sini otomatis membuat halamannya. */
export const projectStories = [
  {
    slug: "laporan-keuangan-properti",
    duration: "14 minggu",
    users: "12 orang",
    problem: [
      "Penjualan unit, stok unit, dan keuangan dicatat di tiga file terpisah oleh bagian yang berbeda.",
      "Setiap akhir bulan, angkanya harus dicocokkan satu per satu sebelum laporan bisa sampai ke pimpinan.",
    ],
    solution: [
      "Satu aplikasi desktop yang dipakai bersama oleh bagian penjualan dan keuangan, terhubung lewat server kantor.",
      "Begitu penjualan dicatat, status unit, jadwal cicilan, dan laporan keuangan ikut diperbarui.",
    ],
    screens: [
      {
        title: "Denah unit",
        description: "Unit yang tersedia, dipesan, dan terjual terlihat sekaligus.",
        image: {
          src: "/images/projects/unit.png",
          alt: "Layar denah dan status unit",
          ...screenshot,
        },
      },
      {
        title: "Penjualan unit",
        description: "Data pembeli dan jadwal cicilan dicatat satu kali.",
        image: {
          src: "/images/projects/penjualan.png",
          alt: "Layar pencatatan penjualan unit",
          ...screenshot,
        },
      },
    ],
    results: [
      getProject("laporan-keuangan-properti").result,
      { value: "3 file jadi 1", label: "sumber data penjualan, unit, dan keuangan" },
      { value: "0 rekap ulang", label: "karena angka diambil langsung dari transaksi" },
    ],
  },
] as const satisfies readonly ProjectStory[];

export function findStory(slug: string): ProjectStory | undefined {
  return projectStories.find((story) => story.slug === slug);
}
