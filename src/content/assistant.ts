import { formatPrice } from "@/lib/format-price";
import { websitePackages } from "./packages";
import { aiService, consultation, quadrantServices } from "./services";
import { site } from "./site";
import type { AssistantTopic } from "./types";

const [desktop, web, mobile, custom] = quadrantServices;

const toLink = ({ name, href }: { name: string; href: string }) => ({ label: name, href });

export const assistant = {
  /** Disembunyikan sementara. Ubah ke true untuk menampilkan lagi tombol tanya jawab. */
  isEnabled: false,
  name: "Tanya Kuadran",
  /** Sapaan di balon samping robot. */
  bubble: "Halo! Ada yang bisa kami bantu?",
  note: "Jawaban otomatis",
  greeting: "Halo! Ini asisten otomatis Kuadran Teknologi.",
  logLabel: "Percakapan",
  optionsLabel: "Pilihan pertanyaan",
  userLabel: "Anda:",
  closeLabel: "Tutup",
  menuLabel: "Menu utama",
  adminLabel: "Chat admin",
  adminAction: "Tanya admin lewat WhatsApp",
  /** Pesan pembuka di WhatsApp. Pertanyaan terakhir ikut disebut supaya admin tahu konteksnya. */
  adminMessage: (question?: string) =>
    question
      ? `Halo Kuadran, saya ingin bertanya lebih lanjut tentang "${question}"`
      : "Halo Kuadran, saya ingin bertanya.",
} as const;

export type AssistantTopicId =
  | "about"
  | "services"
  | "choose"
  | "ai"
  | "existingApp"
  | "appPrice"
  | "websitePrice"
  | "renewal"
  | "process"
  | "duration"
  | "portfolio"
  | "contact"
  | "other";

export const assistantMenu = [
  "services",
  "appPrice",
  "websitePrice",
  "process",
  "contact",
  "other",
] as const satisfies readonly AssistantTopicId[];

/** Jawaban hanya memakai isi yang sudah ada di website, tanpa angka yang masih contoh. */
export const assistantTopics: Record<AssistantTopicId, AssistantTopic<AssistantTopicId>> = {
  about: {
    question: "Apa itu Kuadran Teknologi?",
    answer: [
      "Kuadran Teknologi adalah software house dan konsultan IT di Batam. Kami melayani klien di Indonesia, Singapura, dan Malaysia.",
      ["Selengkapnya ada di ", site.nav.about, "."],
    ],
    next: ["services", "portfolio", "contact", "other"],
  },
  services: {
    question: "Layanan apa saja yang tersedia?",
    answer: [
      [
        "Kami membuat ",
        toLink(desktop),
        ", ",
        toLink(web),
        ", ",
        toLink(mobile),
        ", ",
        toLink(custom),
        ", dan ",
        toLink(aiService),
        ".",
      ],
      ["Ada juga ", toLink(consultation), " dan ", toLink(websitePackages), "."],
    ],
    next: ["choose", "ai", "existingApp", "appPrice", "other"],
  },
  choose: {
    question: "Saya bingung memilih yang mana",
    answer: [
      "Mulai dari masalahnya saja. Kami bantu petakan sistem apa yang dibutuhkan dan mulai dari mana.",
      ["Panduan singkatnya ada di ", toLink(consultation), "."],
    ],
    needsAdmin: true,
    next: ["process", "appPrice", "duration", "other"],
  },
  ai: {
    question: "Bisakah membuat aplikasi dengan AI?",
    answer: [
      "Bisa. Kami membangun aplikasi berbasis AI, atau menambahkan AI ke sistem yang sudah Anda pakai.",
      ["Contohnya ada di halaman ", toLink(aiService), "."],
    ],
    next: ["existingApp", "appPrice", "process", "other"],
  },
  existingApp: {
    question: "Bagaimana dengan aplikasi lama kami?",
    answer: [
      "Kami periksa dulu. Kalau masih layak, kami hubungkan. Kalau tidak, datanya kami pindahkan ke sistem baru.",
    ],
    needsAdmin: true,
    next: ["process", "appPrice", "ai", "other"],
  },
  appPrice: {
    question: "Berapa biaya membuat aplikasi?",
    answer: [
      "Tergantung fitur dan alur kerjanya, jadi tidak ada satu harga untuk semua.",
      "Ceritakan kebutuhan Anda. Konsultasi gratis, dan kami beri gambaran biayanya tanpa kewajiban melanjutkan.",
    ],
    needsAdmin: true,
    next: ["duration", "websitePrice", "process", "other"],
  },
  websitePrice: {
    question: "Berapa harga website?",
    answer: [
      `Mulai ${formatPrice(websitePackages.startingPrice)}, ${websitePackages.offer}.`,
      ["Isi tiap paket bisa dibandingkan di ", toLink(websitePackages), "."],
    ],
    next: ["renewal", "appPrice", "other"],
  },
  renewal: {
    question: "Apakah ada biaya setelah tahun pertama?",
    answer: [
      "Ada, untuk perpanjangan domain dan hosting setiap tahun. Biaya pembuatannya hanya dibayar sekali.",
      "Untuk besarnya, silakan tanyakan ke admin kami.",
    ],
    needsAdmin: true,
    next: ["websitePrice", "contact", "other"],
  },
  process: {
    question: "Bagaimana proses pengerjaannya?",
    answer: [
      "Ada enam langkah: konsultasi, analisis kebutuhan, desain, pengembangan, uji coba, lalu peluncuran dan dukungan.",
    ],
    next: ["duration", "appPrice", "portfolio", "other"],
  },
  duration: {
    question: "Berapa lama pengerjaannya?",
    answer: [
      "Tergantung ukuran aplikasinya. Perkiraan waktu kami sampaikan setelah kebutuhannya jelas.",
    ],
    needsAdmin: true,
    next: ["process", "appPrice", "other"],
  },
  portfolio: {
    question: "Ada contoh hasil kerjanya?",
    answer: [["Ada, silakan lihat di halaman ", site.nav.portfolio, "."]],
    next: ["services", "process", "other"],
  },
  contact: {
    question: "Kontak dan alamat kantor",
    answer: [
      `Kantor kami di ${site.address.join(" ")}.`,
      [
        "Email ",
        { label: site.email, href: `mailto:${site.email}` },
        `, call center ${site.callCenter}, atau WhatsApp ${site.whatsapp}.`,
      ],
    ],
    needsAdmin: true,
    next: ["about", "services", "other"],
  },
  other: {
    question: "Pertanyaan saya tidak ada di sini",
    answer: ["Silakan tanyakan langsung ke admin kami lewat WhatsApp."],
    needsAdmin: true,
    next: assistantMenu.filter((topic) => topic !== "other"),
  },
};
