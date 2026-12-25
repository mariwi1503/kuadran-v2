import { websitePackages } from "./packages";
import { appServices } from "./services";

export const undecidedNeed = "Belum yakin, ingin konsultasi";

/** Pilihan "Yang Anda butuhkan" di formulir. */
export const inquiryNeeds = [
  undecidedNeed,
  ...appServices.map((service) => service.name),
  websitePackages.name,
] as const;

export const inquiryIntro = {
  title: "Mulai dari konsultasi gratis",
  description:
    "Ceritakan kebutuhan Anda. Kami beri gambaran solusi, waktu, dan biayanya, tanpa kewajiban melanjutkan.",
} as const;

export const inquiryFields = {
  name: "Nama",
  company: "Perusahaan",
  whatsapp: "Nomor WhatsApp",
  need: "Yang Anda butuhkan",
  message: "Ceritakan kebutuhan Anda",
} as const;

/** Pembuka pesan yang disusun dari isian formulir. */
export const inquiryMessage = {
  greeting: "Halo Kuadran, saya ingin berkonsultasi.",
  subject: "Permintaan konsultasi",
  labels: { name: "Nama", company: "Perusahaan", whatsapp: "WhatsApp", need: "Kebutuhan" },
} as const;

export const inquiryActions = {
  whatsapp: "Kirim lewat WhatsApp",
  email: "Kirim lewat email",
  ready: "Pesan Anda sudah tersusun. Kalau belum terbuka,",
  retryWhatsapp: "buka WhatsApp",
  retryEmail: "kirim ke",
} as const;
