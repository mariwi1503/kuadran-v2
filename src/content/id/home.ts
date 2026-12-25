import type { ProjectSlug } from "./projects";
import type { Feature, Guarantee, ProcessStep, SampleFlag, ServiceId } from "../types";

export const homeHero = {
  title: "Perangkat lunak yang mengikuti bisnis Anda",
  primaryAction: { label: "Konsultasi gratis", href: "#kontak" },
  secondaryAction: { label: "Lihat hasil kerja kami", href: "#kasus" },
  servicesLabel: "Layanan utama",
  objectLabel: "Logo Kuadran dalam bentuk 3D: empat blok kuadran, satu berwarna merah",
} as const;

export const homeClients = {
  title: "Dipercaya perusahaan dan instansi pemerintah",
  /** Tombol di layar kecil. */
  moreLabel: "Lihat semua klien",
  lessLabel: "Tampilkan lebih sedikit",
} as const;

export const homeProblems = {
  title: "Mengalami salah satu dari ini?",
  beforeLabel: "Yang terjadi sekarang",
  afterLabel: "Setelah sistemnya tepat",
  items: [
    {
      before: "Data stok dan keuangan tersebar di banyak file Excel",
      after: "Semua bagian bekerja dari satu data yang sama",
    },
    {
      before: "Laporan baru selesai berhari-hari setelah tutup bulan",
      after: "Laporan bisa dibuka kapan saja, tanpa menunggu rekap",
    },
    {
      before: "Pesanan masuk lewat chat dan ada yang terlewat",
      after: "Setiap pesanan tercatat dan terpantau sampai selesai",
    },
    {
      before: "Aplikasi lama sulit diubah karena pembuatnya sudah pergi",
      after: "Kami pelajari, perbaiki, atau bangun ulang secara bertahap",
    },
  ],
  question: "Belum yakin butuh sistem apa?",
  action: { label: "Kami bantu petakan dulu", href: "#kontak" },
} as const;

export const homeServices = {
  title: "Dari saran sampai aplikasi yang siap dipakai",
  consultation: {
    description: "Mulai dari sini kalau Anda belum tahu pasti apa yang dibutuhkan.",
    points: [
      "Memetakan alur kerja dan kendalanya",
      "Menilai sistem yang sudah ada",
      "Menyusun rencana dan anggaran",
      "Mendampingi pemilihan teknologi",
    ],
    action: { label: "Jadwalkan konsultasi", href: "#kontak" },
  },
  apps: {
    desktop: {
      description: "Untuk pekerjaan harian di kantor",
      examples: "Contoh: kasir, akuntansi, gudang, cetak dokumen",
    },
    web: {
      description: "Dibuka dari mana saja lewat browser",
      examples: "Contoh: dasbor laporan, portal pelanggan, layanan online",
    },
    mobile: {
      description: "Untuk pelanggan dan tim lapangan",
      examples: "Contoh: pemesanan, pelacakan kurir, absensi",
    },
    custom: {
      description: "Saat aplikasi jadi tidak ada yang pas",
      examples: "Contoh: alur persetujuan, integrasi sistem, proses khusus",
    },
    ai: {
      description: "Aplikasi yang dibantu kecerdasan buatan",
      examples: "Contoh: asisten chat, baca dokumen, ringkasan laporan",
    },
  } satisfies Record<Exclude<ServiceId, "consultation">, { description: string; examples: string }>,
} as const;

export const homeAi = {
  title: "AI untuk pekerjaan yang berulang",
  description: "Dibangun sebagai aplikasi baru, atau ditambahkan ke sistem yang sudah Anda pakai.",
  actionLabel: "Selengkapnya tentang AI App",
  items: [
    {
      title: "Menjawab pertanyaan pelanggan",
      description: "Asisten chat yang menjawab berdasarkan informasi usaha Anda.",
    },
    {
      title: "Membaca dokumen",
      description: "Isi faktur, formulir, dan surat dipindahkan menjadi data.",
    },
    {
      title: "Mencari informasi perusahaan",
      description:
        "Tim bertanya dengan bahasa sehari-hari dan mendapat jawaban dari dokumen internal.",
    },
    {
      title: "Meringkas laporan",
      description: "Data yang panjang menjadi ringkasan yang mudah dibaca.",
    },
  ],
} as const satisfies { items: readonly Feature[]; [key: string]: unknown };

export const homePromo = {
  /** Harga awal dari packages.ts ditambahkan di belakangnya. */
  title: "Butuh website usaha? Mulai",
  description: "Landing page atau company profile, gratis domain dan hosting di tahun pertama.",
  actionLabel: "Lihat paket website",
} as const;

export const homeCases = {
  title: "Hasil yang terasa di pekerjaan sehari-hari",
  actionLabel: "Lihat semua portofolio",
  sampleNote: "Data contoh. Nama, angka, dan gambar akan diganti dengan proyek asli.",
  lead: {
    slug: "laporan-keuangan-properti",
    description:
      "Data penjualan unit dan keuangan yang tadinya terpisah kini masuk ke satu aplikasi desktop.",
  },
  others: ["pelacakan-kurir", "layanan-daring"],
} as const satisfies {
  lead: { slug: ProjectSlug; description: string };
  others: readonly ProjectSlug[];
  [key: string]: unknown;
};

export const homeProcess = {
  title: "Enam langkah dari ide sampai aplikasi dipakai",
  isSample: true,
  sampleNote: "Lama tiap tahap adalah contoh untuk proyek ukuran sedang.",
  deliverableLabel: "Anda terima:",
  steps: [
    {
      title: "Konsultasi",
      description: "Kami mendengarkan kebutuhan, kendala, dan target bisnis Anda.",
      deliverable: "Rekomendasi awal",
    },
    {
      title: "Analisis kebutuhan",
      duration: "1 minggu",
      description: "Kami memetakan alur kerja dan menyepakati fitur yang dibuat.",
      deliverable: "Ruang lingkup dan penawaran",
    },
    {
      title: "Desain",
      duration: "2 minggu",
      description: "Kami merancang tampilan yang bisa Anda coba sebelum dibangun.",
      deliverable: "Prototipe aplikasi",
    },
    {
      title: "Pengembangan",
      duration: "6 sampai 12 minggu",
      description: "Kami membangun aplikasi bertahap dan menunjukkan kemajuannya.",
      deliverable: "Versi uji di setiap tahap",
    },
    {
      title: "Uji coba",
      duration: "2 minggu",
      description: "Tim Anda mencoba aplikasi, lalu kami memperbaiki temuannya.",
      deliverable: "Aplikasi yang siap dipakai",
    },
    {
      title: "Peluncuran dan dukungan",
      duration: "1 minggu, lalu berjalan",
      description: "Kami memasang aplikasi, melatih tim Anda, dan mendampingi setelahnya.",
      deliverable: "Pelatihan dan panduan pengguna",
    },
  ],
} as const satisfies SampleFlag & { steps: readonly ProcessStep[]; [key: string]: unknown };

export const homeGuarantees = {
  title: "Proyek Anda tidak kami tinggalkan setelah selesai",
  isSample: true,
  sampleNote: "Ketentuan contoh. Sesuaikan dengan kebijakan Kuadran.",
  items: [
    {
      value: "3 bulan",
      title: "Garansi perbaikan",
      description: "Kesalahan pada aplikasi kami perbaiki tanpa biaya tambahan.",
    },
    {
      value: "100%",
      title: "Kode sumber milik Anda",
      description: "Seluruh kode diserahkan setelah proyek selesai dan lunas.",
    },
    {
      value: "NDA",
      title: "Data tetap rahasia",
      description: "Perjanjian kerahasiaan ditandatangani sebelum proyek dimulai.",
    },
    {
      value: "1 hari",
      title: "Waktu tanggapan",
      description: "Pertanyaan dan kendala dijawab paling lambat satu hari kerja.",
    },
  ],
} as const satisfies SampleFlag & { items: readonly Guarantee[]; [key: string]: unknown };

export const homeDirector = {
  title: "Investasi teknologi Anda harus layak dibanggakan",
  message:
    "Kami memahami setiap perusahaan mengharapkan yang terbaik dari sistem informasi dan teknologi yang dipakainya. Karena itu kami mengerahkan sumber daya terbaik untuk perusahaan Anda.",
  actionLabel: "Selengkapnya tentang kami",
} as const;
