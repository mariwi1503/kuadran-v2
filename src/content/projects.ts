import type { Project } from "./types";

const screenshot = { width: 1600, height: 892 } as const;

/** Urutannya sama dengan urutan di halaman Portofolio. Proyek pertama tampil paling besar. */
export const projects = [
  {
    slug: "laporan-keuangan-properti",
    service: "desktop",
    client: "Pengembang properti",
    title: "Laporan bulanan tidak lagi menunggu rekap manual",
    description: "Penjualan unit, stok unit, dan keuangan masuk ke satu aplikasi desktop.",
    result: { value: "5 hari jadi 1 hari", label: "waktu menyusun laporan bulanan" },
    image: {
      src: "/images/projects/properti.png",
      alt: "Contoh layar laporan keuangan di aplikasi desktop",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "portal-pelanggan",
    service: "web",
    client: "Distributor bahan bangunan",
    title: "Pelanggan mengecek pesanan dan tagihannya sendiri",
    description: "Portal web untuk melihat status pesanan, riwayat, dan pembayaran.",
    result: { value: "50% lebih sedikit", label: "pertanyaan tentang status pesanan" },
    image: {
      src: "/images/projects/portal.png",
      alt: "Layar pesanan dan tagihan di portal pelanggan",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "pelacakan-kurir",
    service: "mobile",
    client: "Perusahaan logistik",
    title: "Posisi kiriman terlihat tanpa menelepon kurir",
    description: "Aplikasi kurir untuk memperbarui status dan pelacakan bagi pelanggan.",
    result: { value: "60% lebih sedikit", label: "telepon menanyakan status kiriman" },
    image: {
      src: "/images/projects/kurir.png",
      alt: "Contoh layar kurir dan pelacakan kiriman di aplikasi ponsel",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "persetujuan-pengadaan",
    service: "custom",
    client: "Perusahaan manufaktur",
    title: "Persetujuan pengadaan tidak lagi berhenti di meja",
    description: "Alur persetujuan bertahap yang memeriksa anggaran secara otomatis.",
    result: { value: "2 minggu jadi 3 hari", label: "waktu persetujuan pengadaan" },
    image: {
      src: "/images/projects/pengadaan.png",
      alt: "Contoh layar persetujuan pengadaan di aplikasi khusus",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "kasir-kedai",
    service: "desktop",
    client: "Jaringan kedai",
    title: "Tutup kasir setiap malam jadi lebih cepat",
    description: "Kasir, stok, dan laporan semua cabang dalam satu aplikasi.",
    result: { value: "30 menit jadi 5 menit", label: "waktu tutup kasir per cabang" },
    image: {
      src: "/images/projects/kasir.png",
      alt: "Layar transaksi di aplikasi kasir",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "layanan-daring",
    service: "web",
    client: "Instansi pemerintah",
    title: "Warga mendaftar dari rumah, bukan dari loket",
    description: "Layanan online untuk mengisi data, mengunggah berkas, dan mengambil antrean.",
    result: { value: "3 dari 4", label: "pendaftaran masuk secara online" },
    image: {
      src: "/images/projects/layanan-daring.png",
      alt: "Contoh layar layanan online di aplikasi web",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "absensi-lapangan",
    service: "mobile",
    client: "Kontraktor",
    title: "Kehadiran tim lapangan tercatat lengkap dengan lokasinya",
    description: "Absen dari ponsel di lokasi proyek, langsung terlihat oleh kantor.",
    result: { value: "2 hari jadi 2 jam", label: "rekap kehadiran bulanan" },
    image: {
      src: "/images/projects/absensi.png",
      alt: "Layar absen dan daftar kehadiran tim di ponsel",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "pengaturan-armada",
    service: "custom",
    client: "Perusahaan angkutan",
    title: "Jadwal dan rute armada tersusun dalam satu layar",
    description: "Sistem pengaturan truk, rute, dan status pengiriman harian.",
    result: { value: "25% lebih banyak", label: "pengiriman selesai setiap hari" },
    image: {
      src: "/images/projects/armada.png",
      alt: "Layar peta armada dan pengiriman hari ini",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "website-klinik",
    service: "website",
    client: "Klinik",
    title: "Pasien menemukan jadwal dokter tanpa menelepon",
    description: "Company profile dengan jadwal, layanan, dan tombol buat janji.",
    result: { value: "2 kali lipat", label: "janji temu yang masuk lewat website" },
    image: {
      src: "/images/projects/website-klinik.png",
      alt: "Contoh website klinik",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "website-promo",
    service: "website",
    client: "Toko ritel",
    title: "Promo pembukaan punya halaman sendiri",
    description: "Landing page satu halaman yang tersambung langsung ke WhatsApp.",
    result: { value: "5 hari kerja", label: "dari pemesanan sampai tayang" },
    image: {
      src: "/images/projects/website-promo.png",
      alt: "Contoh landing page promo",
      ...screenshot,
    },
    isSample: true,
  },
  {
    slug: "integrasi-ritel",
    service: "consultation",
    client: "Perusahaan ritel",
    title: "Ternyata tidak perlu membangun ulang semuanya",
    description: "Hasil pemeriksaan: sistem lama masih layak, hanya perlu dihubungkan.",
    result: { value: "40% lebih hemat", label: "dibanding rencana membangun ulang" },
    image: {
      src: "/images/projects/ritel.png",
      alt: "Aplikasi kasir dan gudang yang dihubungkan",
      ...screenshot,
    },
    isSample: true,
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof projects)[number]["slug"];

export function getProject(slug: string): Project {
  const project = projects.find((item) => item.slug === slug);
  if (!project) throw new Error(`Proyek "${slug}" tidak ada di content/projects.ts`);
  return project;
}

/** Teks bagian "Contoh kasus" di Konsultasi IT dan halaman layanan. */
export const caseSection = {
  title: "Contoh kasus",
  actionLabel: "Lihat semua portofolio",
  sampleNote: "Data contoh. Cerita, angka, dan gambar akan diganti dengan proyek asli.",
  problemLabel: "Masalah",
  solutionLabel: "Solusi",
} as const;
