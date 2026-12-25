import type { Object3D, Raycaster } from "three";
import type { Locale } from "@/lib/locale";

export interface Frame {
  /** Detik sejak adegan mulai. Tetap 1.4 saat gerakan dikurangi. */
  time: number;
  /** Porsi perpindahan menuju keadaan akhir di frame ini, 0 sampai 1. */
  ease: number;
  /** Kemajuan animasi masuk, 0 sampai 1. */
  intro: number;
  /** Detik sejak frame sebelumnya. */
  delta: number;
  /** Posisi kursor mendatar yang sudah dihaluskan, -1 sampai 1. */
  pointerX: number;
  /** Kemiringan adegan saat ini, untuk bagian yang harus tetap menghadap pengunjung. */
  tilt: number;
  /** Benar saat pengunjung meminta gerakan dikurangi. */
  isStill: boolean;
}

export interface Viewport {
  /** Lebar bidang yang terlihat, dalam satuan 3D. */
  width: number;
  isDesktop: boolean;
  isTablet: boolean;
}

/** Cara adegan dipasang di kanvas. */
export interface Placement {
  /** Kemiringan dasar pada sumbu x, y, dan z. */
  rotation: readonly [x: number, y: number, z: number];
  /** Besar kemiringan yang mengikuti kursor, pada sumbu x dan y. */
  pointer: readonly [x: number, y: number];
  /** Besar ayunan pelan, pada sumbu x dan y. */
  sway: readonly [x: number, y: number];
  /** Jarak bidang penerima bayangan di belakang benda. */
  backdropZ: number;
  position: (viewport: Viewport) => readonly [x: number, y: number];
}

/** Bentuk yang sama untuk semua benda di three/objects. */
export interface HeroObject {
  root: Object3D;
  update: (frame: Frame) => void;
  dispose: () => void;
  /** Hanya untuk benda yang tidak dipasang di sebelah kanan judul. */
  placement?: Placement;
  /** Dipanggil saat ukuran kanvas berubah. */
  resize?: (viewport: Viewport) => void;
  /** Bagian yang sedang disorot dari luar, misalnya dari daftar layanan. */
  setActive?: (index: number) => void;
  /** Bagian yang ditunjuk kursor, atau null kalau tidak kena. */
  pick?: (raycaster: Raycaster) => number | null;
}

export interface ObjectContext {
  /** Meminta satu gambar baru, misalnya setelah huruf selesai dimuat. */
  requestRender: () => void;
  /** Bahasa tulisan di layar benda. */
  locale: Locale;
}

export type CreateHeroObject = (context: ObjectContext) => HeroObject;
