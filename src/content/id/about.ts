import { site } from "./site";
import type { DetailItem, Feature, ImageAsset } from "../types";

export const aboutHero = {
  title: "Dari Batam untuk bisnis yang terus tumbuh",
  description:
    "Kuadran Teknologi adalah software house dan konsultan IT yang melayani klien di Indonesia, Singapura, dan Malaysia.",
  objectLabel: "Peta Indonesia 3D dengan penanda di Batam",
} as const;

/** Pengganti peta 3D kalau WebGL tidak tersedia. */
export const aboutHeroImage = {
  src: "/images/map/peta-indonesia.png",
  width: 1400,
  height: 538,
} as const satisfies ImageAsset;

export const aboutDirector = {
  title: "Pesan dari direktur",
  message: [
    "Kami adalah perusahaan pengembang perangkat lunak dari Batam. Klien kami terutama berada di Batam, Singapura, dan Malaysia, dan kami terbuka untuk wilayah lain di Indonesia.",
    "Setiap perusahaan mengharapkan yang terbaik dari sistem dan teknologi yang dipakainya. Karena itu kami mengerahkan sumber daya terbaik, supaya investasi teknologi Anda layak dibanggakan.",
  ],
} as const;

export const visionMission = [
  {
    title: "Visi",
    description:
      "Menjadi perusahaan penyedia layanan dan produk pengembangan perangkat lunak yang profesional, untuk sistem aplikasi perusahaan yang lebih baik.",
  },
  {
    title: "Misi",
    description:
      "Membantu pelanggan menumbuhkan bisnis lewat pengalaman perangkat lunak yang terintegrasi.",
  },
] as const satisfies readonly Feature[];

export const aboutValues = {
  title: "Cara kami membantu pelanggan",
  items: [
    {
      title: "Menciptakan",
      description: "Solusi teknologi yang membantu perusahaan Anda bekerja lebih baik.",
    },
    {
      title: "Merancang",
      description: "Konsep yang memanfaatkan teknologi baru untuk masalah yang nyata.",
    },
    {
      title: "Menghubungkan",
      description: "Orang dan teknologi, supaya masalah selesai bersama-sama.",
    },
  ],
} as const satisfies { title: string; items: readonly Feature[] };

export const aboutTeam = {
  title: "Tim di balik aplikasi Anda",
  description: "Setiap bagian ditangani tim dengan keahliannya sendiri.",
  board: "Dewan direksi",
  /** Bagian yang membawahi tim di `units`. Berwarna merah. */
  lead: "Solusi perangkat lunak",
  divisions: ["Bisnis, riset, dan pengembangan", "SDM dan dukungan perusahaan", "Keuangan"],
  units: ["Software enterprise", "Solusi web", "Solusi aplikasi mobile", "Hubungan pelanggan"],
} as const;

export const companyDetails = {
  title: "Data perusahaan",
  items: [
    { label: "Nama badan usaha", value: site.legalName },
    { label: "Bidang", value: "Pengembangan perangkat lunak dan konsultasi IT" },
    { label: "Alamat", value: site.address.join(" ") },
    { label: "NIB", value: "Nomor Induk Berusaha, menunggu data", isPending: true },
    {
      label: "Sertifikat",
      value: "Sertifikat perusahaan atau tim, menunggu data",
      isPending: true,
    },
  ],
} as const satisfies { title: string; items: readonly DetailItem[] };
