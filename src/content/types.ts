import type { dictionary } from "./id/dictionary";

export type ServiceId = "consultation" | "desktop" | "web" | "mobile" | "ai";

export interface Service {
  id: ServiceId;
  name: string;
  /** Keterangan singkat di menu dan hero Beranda. */
  tagline: string;
  href: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Site {
  name: string;
  legalName: string;
  description: string;
  address: readonly string[];
  email: string;
  homeTitle: string;
  /** Penerima isian formulir. Boleh berbeda dari email yang ditampilkan. */
  inquiryEmail: string;
  whatsapp: string;
  callCenterLabel: string;
  callCenter: string;
  website: NavLink;
  nav: { home: NavLink; portfolio: NavLink; about: NavLink; consultation: NavLink };
}

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
}

export interface Client {
  name: string;
  logo: ImageAsset;
  primaryRank?: number;
}

/** Data yang belum asli. Tandanya tampil di halaman sampai isSample dihapus. */
export interface SampleFlag {
  isSample?: boolean;
}

export interface Result {
  value: string;
  label: string;
}

/** Layanan untuk saringan portofolio. Website adalah hasil dari Paket Website. */
export type ProjectCategory = ServiceId | "website";

export interface Project {
  slug: string;
  /** Satu proyek bisa mencakup beberapa layanan. */
  categories: readonly ProjectCategory[];
  client: string;
  title: string;
  description: string;
  /** Diisi hanya kalau angkanya sudah dipastikan bersama klien. */
  result?: Result;
  image: ImageAsset & { alt: string };
}

export interface ProcessStep {
  title: string;
  /** Kosong untuk konsultasi, yang selalu ditulis tanpa batas waktu. */
  duration?: string;
  description: string;
  deliverable: string;
}

export interface Guarantee {
  value: string;
  title: string;
  description: string;
}

export interface Director {
  name: string;
  role: string;
  photo: ImageAsset & { alt: string };
}

/** Teks biasa, atau potongan teks yang diselingi tautan. */
export type RichText = string | readonly (string | NavLink)[];

export interface Faq {
  question: string;
  answer: RichText;
}

export interface Feature {
  title: string;
  description: string;
  /** Judul dan garisnya berwarna merah. */
  isHighlighted?: boolean;
}

/** Contoh kasus singkat. Judul dan gambarnya diambil dari proyek yang disebut. */
export interface CaseStudy {
  slug: string;
  need: string;
  solution: string;
}

/** Cerita lengkap sebuah proyek untuk halaman detailnya. */
export interface ProjectStory {
  slug: string;
  duration: string;
  users: string;
  problem: readonly string[];
  solution: readonly string[];
  screens: readonly (Feature & { image: ImageAsset & { alt: string } })[];
  results: readonly Result[];
}

/** Isi halaman layanan. Semua halaman layanan memakai susunan yang sama. */
export interface ServicePage {
  title: string;
  description: string;
  /** Jawaban untuk "Kapan ... cocok untuk Anda". */
  signs: readonly string[];
  strengths: { title: string; illustrationLabel: string; items: readonly Feature[] };
  products: readonly Feature[];
  /** Kosong selama belum ada proyek nyata. Bagiannya tidak ditampilkan. */
  caseStudy?: CaseStudy;
  faq: readonly Faq[];
}

export interface WebsitePackage {
  id: string;
  name: string;
  description: string;
  /** Kosong untuk paket yang harganya dibicarakan dulu. */
  price?: number;
  pages: string;
  revisions: string;
  duration: string;
  features: string;
}

export interface DetailItem {
  label: string;
  value: string;
  /** Datanya belum ada, jadi barisnya belum ditampilkan. Hapus setelah nilainya diisi. */
  isPending?: boolean;
}

export interface WebsiteExample {
  title: string;
  packageName: string;
  image: ImageAsset & { alt: string };
}

/** Satu pertanyaan di asisten, beserta jawaban dan pertanyaan lanjutannya. */
export interface AssistantTopic<TopicId extends string = string> {
  question: string;
  /** Tiap bagian menjadi satu balon percakapan. */
  answer: readonly RichText[];
  /** Tampilkan tombol WhatsApp di bawah jawaban, untuk hal yang perlu dibahas langsung. */
  needsAdmin?: boolean;
  next: readonly TopicId[];
}

/** Penanda yang harus sama di semua bahasa, jadi nilainya tetap diperiksa. */
type SharedKey = "id" | "slug" | "categories" | "others" | "next" | "assistantMenu";

/** Susunan yang sama, dengan teks dan angka yang boleh berbeda. */
type Translated<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends string
    ? string
    : T extends number
      ? number
      : T extends boolean
        ? boolean
        : { readonly [K in keyof T]: K extends SharedKey ? T[K] : Translated<T[K]> };

/** Isi website dalam satu bahasa. Susunannya mengikuti versi Indonesia. */
export type Content = Translated<typeof dictionary>;
