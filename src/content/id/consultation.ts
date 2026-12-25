import { websitePackages } from "./packages";
import type { ProjectSlug } from "./projects";
import { appServices, consultation } from "./services";
import type { CaseStudy, Faq, Feature, NavLink, SampleFlag } from "../types";

const [desktop, web, mobile, ai] = appServices;

export const consultationHero = {
  title: "Tentukan sistem yang tepat sebelum membangunnya",
  description:
    "Kami pelajari cara kerja Anda, lalu memberi rekomendasi yang jelas: apa yang dibutuhkan, berapa biayanya, dan mulai dari mana.",
  objectLabel: "Papan rencana, balon percakapan, dan kaca pembesar 3D",
} as const;

export const consultationGuide = {
  title: "Aplikasi apa yang Anda butuhkan?",
  description: "Mulai dari masalahnya. Pilih yang paling mirip dengan keadaan Anda.",
  items: [
    {
      situation: "Usaha saya belum punya website, atau websitenya sudah lama",
      answer: { label: websitePackages.name, href: websitePackages.href },
    },
    {
      situation: "Kasir atau gudang harus tetap jalan walau internet terputus",
      answer: { label: desktop.name, href: desktop.href },
    },
    {
      situation: "Beberapa cabang perlu melihat data yang sama",
      answer: { label: web.name, href: web.href },
    },
    {
      situation: "Pelanggan ingin memesan dari ponsel, atau tim bekerja di lapangan",
      answer: { label: mobile.name, href: mobile.href },
    },
    {
      situation:
        "Tim menjawab pertanyaan yang sama terus-menerus, atau menyalin dokumen satu per satu",
      answer: { label: ai.name, href: ai.href },
    },
    {
      situation: "Beberapa aplikasi tidak saling terhubung, atau Anda masih ragu",
      answer: { label: "Konsultasikan dulu", href: "#kontak" },
      isUndecided: true,
    },
  ],
} as const satisfies {
  title: string;
  description: string;
  items: readonly { situation: string; answer: NavLink; isUndecided?: boolean }[];
};

export const consultationWork = {
  title: "Yang kami kerjakan bersama Anda",
  illustrationLabel: "Contoh dokumen rekomendasi berisi prioritas dan perkiraan anggaran",
  items: [
    {
      title: "Memetakan alur kerja",
      description: "Kami lihat bagaimana data berpindah dan di mana pekerjaan tersendat.",
    },
    {
      title: "Menilai sistem yang sudah ada",
      description: "Mana yang masih layak dipakai, perlu diperbaiki, atau diganti.",
    },
    {
      title: "Menyusun rencana dan anggaran",
      description: "Dibagi per tahap supaya biayanya bisa diatur.",
    },
    {
      title: "Mendampingi pemilihan teknologi",
      description: "Membeli yang sudah jadi atau membangun sendiri, dengan alasannya.",
    },
  ],
} as const satisfies { title: string; illustrationLabel: string; items: readonly Feature[] };

export const consultationResults = {
  title: "Yang Anda dapatkan dari konsultasi",
  isSample: true,
  sampleNote: "Daftar contoh. Akan disesuaikan dengan layanan konsultasi Kuadran.",
  items: [
    { title: "Peta alur kerja", description: "Gambaran proses Anda saat ini" },
    { title: "Daftar kendala", description: "Diurutkan dari yang paling merugikan" },
    { title: "Rekomendasi sistem", description: "Jenis aplikasi yang sesuai dan alasannya" },
    { title: "Urutan pengerjaan", description: "Apa yang didahulukan dan apa yang bisa menunggu" },
    { title: "Perkiraan biaya", description: "Rentang anggaran untuk setiap tahap" },
    { title: "Perkiraan waktu", description: "Kapan tiap bagian bisa mulai dipakai" },
  ],
} as const satisfies SampleFlag & {
  title: string;
  sampleNote: string;
  items: readonly Feature[];
};

export const consultationSteps = {
  title: "Konsultasi gratis untuk semua pelanggan",
  steps: [
    {
      title: "Kirim formulir",
      description: "Ceritakan usaha Anda dan masalah yang ingin diselesaikan.",
    },
    {
      title: "Bicara dengan tim kami",
      description: "Kami bertanya dan mendengarkan, lewat panggilan atau tatap muka.",
    },
    {
      title: "Terima rekomendasi",
      description: "Anda tahu jenis sistem yang cocok dan langkah pertamanya.",
    },
  ],
  closing: "Tidak ada biaya konsultasi dan tidak ada kewajiban melanjutkan ke proyek.",
} as const satisfies { title: string; steps: readonly Feature[]; closing: string };

export const consultationCase = {
  slug: "oniq-accounting",
  need: "Aplikasi akuntansi yang menyatu dengan sistem yang sudah dipakai perusahaan.",
  solution:
    "Oniq Accounting dihubungkan dengan sistem lama, dan bisa dikembangkan ke bagian lain di luar keuangan.",
} as const satisfies CaseStudy & { slug: ProjectSlug };

export const consultationFaq = {
  title: `Pertanyaan tentang ${consultation.name}`,
  items: [
    {
      question: "Apakah saya harus lanjut membuat aplikasi di Kuadran?",
      answer: "Tidak. Setelah konsultasi, Anda bebas memutuskan langkah berikutnya.",
    },
    {
      question: "Apa yang perlu saya siapkan?",
      answer:
        "Cukup ceritakan pekerjaan yang paling sering bermasalah. Contoh file atau laporan yang dipakai sekarang akan membantu.",
    },
    {
      question: "Saya sudah punya tim IT. Apakah tetap berguna?",
      answer:
        "Ya. Kami bekerja bersama tim Anda, misalnya untuk menilai sistem lama atau menyusun rencana pengembangan.",
    },
    {
      question: "Apakah lebih mahal daripada aplikasi jadi?",
      answer:
        "Biaya awalnya biasanya lebih besar. Sebagai gantinya, Anda tidak membayar fitur yang tidak dipakai atau mengubah cara kerja tim.",
    },
    {
      question: "Bisakah mulai dari bagian kecil dulu?",
      answer:
        "Bisa, dan sering kami sarankan. Satu proses yang paling mendesak diselesaikan dulu, lalu bagian lain menyusul.",
    },
    {
      question: "Bagaimana dengan aplikasi yang sudah kami pakai?",
      answer:
        "Kami periksa dulu. Kalau masih layak, kami hubungkan. Kalau tidak, datanya kami pindahkan ke sistem baru.",
    },
  ],
} as const satisfies { title: string; items: readonly Faq[] };
