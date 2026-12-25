import type { Locale } from "@/lib/locale";

/** Tulisan yang sama di semua bahasa, atau satu tulisan untuk tiap bahasa. */
type ScreenText = string | Readonly<Record<Locale, string>>;

/** Warna gambar di layar benda 3D. Canvas 2D tidak bisa membaca token CSS secara langsung. */
export const palette = {
  red: "#c80404",
  cherry: "#e00c08",
  ink: "#1c1c1e",
  graphite: "#2b2b2d",
  muted: "#55555a",
  mid: "#d3d3d8",
  soft: "#ededf0",
  white: "#ffffff",
} as const;

/** Nama huruf dari next/font berubah tiap build, jadi dibaca dari halaman. */
export function getFontFamily(): string {
  return getComputedStyle(document.body).fontFamily;
}

/** Alat gambar kecil yang dipakai semua layar di benda 3D. */
export function createPainter(context: CanvasRenderingContext2D, locale: Locale) {
  const family = getFontFamily();

  const fill = (x: number, y: number, width: number, height: number, color: string) => {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  };

  const box = (
    x: number,
    y: number,
    width: number,
    height: number,
    radius: number,
    color: string,
  ) => {
    context.fillStyle = color;
    context.beginPath();
    context.roundRect(x, y, width, height, radius);
    context.fill();
  };

  const dot = (x: number, y: number, radius: number, color: string) => {
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, radius, 0, 7);
    context.fill();
  };

  const text = (
    value: ScreenText,
    x: number,
    y: number,
    size: number,
    color: string,
    weight: 500 | 600 = 600,
  ) => {
    context.fillStyle = color;
    context.font = `${weight} ${size}px ${family}`;
    context.textBaseline = "middle";
    context.fillText(typeof value === "string" ? value : value[locale], x, y);
  };

  /** Logo Kuadran kecil. */
  const logo = (x: number, y: number, radius: number, color: string = palette.ink) => {
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x, y - radius);
    context.lineTo(x + radius, y);
    context.lineTo(x, y);
    context.lineTo(x, y + radius);
    context.lineTo(x - radius, y);
    context.fill();
    context.fillStyle = palette.red;
    context.beginPath();
    context.moveTo(x + radius * 0.12, y + radius * 0.12);
    context.lineTo(x + radius * 0.95, y + radius * 0.12);
    context.lineTo(x + radius * 0.12, y + radius * 0.95);
    context.fill();
  };

  /** Diagram batang. Batang kedua dari kanan selalu merah. */
  const bars = (x: number, y: number, width: number, height: number, values: readonly number[]) => {
    const step = width / values.length;
    values.forEach((value, index) => {
      const color = index === values.length - 2 ? palette.red : palette.ink;
      box(
        x + index * step + step * 0.16,
        y + height * (1 - value),
        step * 0.68,
        height * value,
        3,
        color,
      );
    });
  };

  /** Baris daftar: kotak kecil diikuti garis pengganti teks. */
  const rows = (x: number, y: number, width: number, gap: number, count = 2) => {
    [0.9, 0.7, 0.82, 0.6].slice(0, count).forEach((length, index) => {
      box(x, y + index * gap, 14, 14, 3, index ? palette.mid : palette.red);
      box(x + 24, y + index * gap + 3, (width - 24) * length, 8, 4, palette.mid);
    });
  };

  return { context, fill, box, dot, text, logo, bars, rows };
}

export type Painter = ReturnType<typeof createPainter>;
