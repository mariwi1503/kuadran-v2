import { Group } from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, cherry, ink, mid, soft, muted, white } = palette;

/** Jarak naik turun garis pemindai dari tengah dokumen. */
const SCAN_RANGE = 0.62;

function paintChat({ fill, box, text, logo }: Painter, width: number, height: number) {
  fill(0, 0, width, height, white);
  fill(0, 0, width, 50, ink);
  logo(30, 25, 14, white);
  text({ id: "Asisten", en: "Assistant" }, 56, 26, 18, white);

  box(width - 212, 70, 192, 44, 9, soft);
  text({ id: "Apakah stok cukup?", en: "Is stock enough?" }, width - 198, 93, 16.5, ink, 500);

  // Jawabannya balok merah 3D yang melayang di atas ruang kosong ini.
  box(20, 254, 150, 10, 5, mid);
  box(20, 272, 104, 10, 5, mid);

  box(20, height - 54, width - 40, 36, 8, soft);
  text({ id: "Tulis pertanyaan", en: "Type a question" }, 34, height - 35, 13, muted, 500);
  box(width - 52, height - 49, 27, 26, 6, ink);
}

function paintAnswer({ fill, text }: Painter, width: number, height: number) {
  fill(0, 0, width, height, cherry);
  text({ id: "Cukup untuk 6 hari", en: "Enough for 6 days" }, 17, 30, 19, white);
  text({ id: "Sumber: Laporan stok", en: "Source: Stock report" }, 17, 59, 14, white, 500);
}

function paintReport({ fill, box, text }: Painter, width: number, height: number) {
  fill(0, 0, width, height, white);
  text({ id: "Laporan stok", en: "Stock report" }, 15, 25, 17, ink);
  [0, 1, 2, 3, 4].forEach((index) => {
    const y = 50 + index * 29;
    box(15, y, 13, 13, 3, index === 2 ? red : ink);
    box(36, y + 3, index % 2 ? 48 : 62, 8, 4, mid);
    box(width - 40, y + 3, 25, 8, 4, index === 2 ? red : mid);
  });
}

/** Jendela percakapan dengan jawaban yang melayang, dan laporan yang sedang dibaca. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { createScreen, dispose } = createScreenFactory(context);

  const frame = createSlab({
    width: 3.5,
    height: 3.5,
    depth: 0.1,
    radius: 0.14,
    material: materials.ink,
  });
  const chat = createScreen({
    width: 3.36,
    height: 3.36,
    radius: 0.09,
    resolution: 256,
    position: [0, 0, 0.13],
    paint: paintChat,
  });

  const answer = new Group();
  answer.add(
    createSlab({
      width: 2.5,
      height: 0.88,
      depth: 0.16,
      radius: 0.12,
      material: materials.cherry,
    }),
    createScreen({
      width: 2.42,
      height: 0.8,
      radius: 0.09,
      resolution: 280,
      position: [0, 0, 0.19],
      paint: paintAnswer,
    }),
  );

  const report = new Group();
  const scanner = createSlab({
    width: 1.78,
    height: 0.05,
    depth: 0.05,
    radius: 0.02,
    material: materials.cherry,
  });
  report.add(
    createSlab({ width: 1.6, height: 2.02, depth: 0.08, radius: 0.1, material: materials.shell }),
    createScreen({
      width: 1.54,
      height: 1.96,
      radius: 0.08,
      resolution: 256,
      position: [0, 0, 0.11],
      paint: paintReport,
    }),
    scanner,
  );

  return createDevice({
    parts: [frame, chat, answer, report],
    scale: 0.88,
    offset: [-0.56, -0.34],
    move: ({ time, isStill }, reveal) => {
      answer.position.set(-0.52, -0.34 + Math.sin(time * 1.2) * 0.04, 0.2 + reveal * 0.4);
      report.position.set(1.34, -1.04 + Math.cos(time * 1.1) * 0.05, 0.3 + reveal * 0.7);
      report.rotation.z = -0.05;
      scanner.position.set(0, isStill ? -0.1 : Math.sin(time * 1.3) * SCAN_RANGE - 0.12, 0.13);
    },
    dispose,
  });
};
