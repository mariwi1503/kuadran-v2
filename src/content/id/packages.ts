import { appServices } from "./services";
import type {
  DetailItem,
  Faq,
  Feature,
  SampleFlag,
  WebsiteExample,
  WebsitePackage,
} from "../types";

export const websitePackages = {
  name: "Paket Website",
  href: "/paket-website",
  startingPrice: 1_500_000,
  /** Lanjutan kalimat harga di pita. Disembunyikan di smartphone. */
  offer: "gratis domain dan hosting tahun pertama",
} as const;

export const packagesHero = {
  /** Harga awal ditambahkan di belakang judul dan keterangan benda 3D. */
  title: "Website usaha Anda mulai",
  description:
    "Landing page atau company profile, siap tayang. Gratis domain dan hosting di tahun pertama.",
  primaryAction: { label: "Lihat paket", href: "#paket" },
  whatsappAction: {
    label: "Tanya lewat WhatsApp",
    message: "Halo Kuadran, saya ingin bertanya tentang Paket Website.",
  },
  objectLabel: "Website 3D dengan label harga mulai",
} as const;

export const packageList = [
  {
    id: "lite",
    name: "Lite",
    description: "Landing page atau company profile satu halaman.",
    price: websitePackages.startingPrice,
    pages: "1 halaman",
    revisions: "2 kali",
    duration: "5 hari kerja",
    features: "Tombol WhatsApp",
  },
  {
    id: "bisnis",
    name: "Bisnis",
    description: "Company profile untuk usaha yang sudah berjalan.",
    price: 2_500_000,
    pages: "Sampai 5 halaman",
    revisions: "3 kali",
    duration: "10 hari kerja",
    features: "WhatsApp dan formulir",
  },
  {
    id: "pro",
    name: "Pro",
    description: "Untuk usaha dengan banyak layanan atau proyek.",
    price: 4_500_000,
    pages: "Sampai 12 halaman",
    revisions: "4 kali",
    duration: "15 hari kerja",
    features: "Formulir, peta, dan artikel",
  },
  {
    id: "custom",
    name: "Custom",
    description: "Untuk kebutuhan di luar ketiga paket.",
    pages: "Sesuai kebutuhan",
    revisions: "Disepakati bersama",
    duration: "Sesuai isi website",
    features: "Toko online, reservasi, dan lainnya",
  },
] as const satisfies readonly WebsitePackage[];

export const packagesOverview = {
  title: "Pilih paketnya",
  isSample: true,
  priceLabel: "mulai",
  details: { pages: "Halaman", revisions: "Revisi", duration: "Pengerjaan", features: "Fitur" },
  chooseLabel: (name: string) => `Pilih ${name}`,
  sampleNote: "Harga Bisnis dan Pro serta rincian isi semua paket masih contoh.",
  custom: {
    label: "harga",
    priceLabel: "Hubungi admin",
    message: "Halo Kuadran, saya ingin bertanya tentang Paket Website Custom.",
  },
  question: "Belum yakin memilih yang mana?",
  action: { label: "Ceritakan kebutuhan Anda", href: "#kontak" },
  closing: "konsultasinya gratis.",
} as const satisfies SampleFlag & { [key: string]: unknown };

export const packagesIncluded = {
  title: "Sudah termasuk di semua paket",
  items: [
    { title: "Gratis domain", description: "Alamat website sendiri selama tahun pertama." },
    { title: "Gratis hosting", description: "Tempat menyimpan website selama tahun pertama." },
    {
      title: "Rapi di ponsel",
      description: "Tampilannya menyesuaikan komputer, tablet, dan ponsel.",
    },
    { title: "Tombol WhatsApp", description: "Pengunjung langsung terhubung dengan Anda." },
    { title: "Alamat aman https", description: "Browser menandai website Anda sebagai aman." },
    {
      title: "Siap ditemukan Google",
      description: "Judul dan deskripsi halaman diisi sejak awal.",
    },
  ],
} as const satisfies { title: string; items: readonly Feature[] };

const screenshot = { width: 1600, height: 892 } as const;

export const packagesExamples = {
  title: "Contoh tampilannya",
  packageLabel: (name: string) => `Cocok dengan paket ${name}`,
  isSample: true,
  sampleNote: "Gambar contoh. Akan diganti dengan website klien yang asli.",
  items: [
    {
      title: "Promo toko",
      packageName: "Lite",
      image: {
        src: "/images/projects/website-promo.png",
        alt: "Contoh landing page promo",
        ...screenshot,
      },
    },
    {
      title: "Kontraktor",
      packageName: "Bisnis",
      image: {
        src: "/images/projects/website-profil.png",
        alt: "Contoh company profile kontraktor",
        ...screenshot,
      },
    },
    {
      title: "Klinik",
      packageName: "Pro",
      image: {
        src: "/images/projects/website-klinik.png",
        alt: "Contoh website klinik",
        ...screenshot,
      },
    },
  ],
} as const satisfies SampleFlag & {
  items: readonly WebsiteExample[];
  [key: string]: unknown;
};

export const packagesRenewal = {
  title: "Biaya setelah tahun pertama",
  description: "Kami sebutkan sejak awal supaya tidak ada kejutan.",
  items: [
    { label: "Tahun pertama", value: "Domain dan hosting sudah termasuk dalam harga paket" },
    {
      label: "Perpanjangan domain dan hosting",
      value: "Dibayar setiap tahun. Besarnya kami sebutkan sebelum Anda memesan",
    },
    { label: "Biaya pembuatan", value: "Hanya dibayar sekali" },
  ],
} as const satisfies { title: string; description: string; items: readonly DetailItem[] };

export const packagesOrder = {
  title: "Cara pesannya",
  steps: [
    { title: "Pilih paket", description: "Ceritakan usaha Anda. Kami bantu memilih yang pas." },
    { title: "Kirim materi", description: "Logo, foto, dan isi website. Kami beri daftarnya." },
    { title: "Lihat dan revisi", description: "Anda memeriksa hasilnya sebelum tayang." },
    { title: "Website tayang", description: "Domain dan hosting sudah aktif." },
  ],
} as const satisfies { title: string; steps: readonly Feature[] };

export const packagesFaq = {
  title: "Pertanyaan tentang paket website",
  items: [
    {
      question: 'Kenapa harganya ditulis "mulai"?',
      answer:
        "Harga itu untuk isi paket di atas. Kalau Anda butuh halaman atau fitur tambahan, kami beri tahu biayanya sebelum mulai mengerjakan. Untuk kebutuhan yang lebih besar, tersedia paket Custom.",
    },
    {
      question: "Apa bedanya dengan Aplikasi Web?",
      answer: [
        "Website memperkenalkan usaha Anda. Aplikasi Web dipakai untuk bekerja, misalnya mencatat pesanan atau melihat laporan. Kebutuhan seperti itu kami bahas di ",
        { label: "layanan Aplikasi Web", href: appServices[1].href },
        ".",
      ],
    },
    {
      question: "Bagaimana kalau saya belum punya logo atau foto?",
      answer: "Tetap bisa dimulai. Sampaikan apa yang sudah ada, lalu kami sarankan sisanya.",
    },
    {
      question: "Bisakah websitenya dikembangkan nanti?",
      answer:
        "Bisa. Halaman baru, toko online, atau sambungan ke aplikasi lain bisa ditambahkan setelahnya.",
    },
  ],
} as const satisfies { title: string; items: readonly Faq[] };

export const packagesContact = { title: "Mulai website Anda" } as const;
