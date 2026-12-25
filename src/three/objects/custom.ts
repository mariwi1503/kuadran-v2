import { Group } from "three";
import type { Material } from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, cherry, ink, mid, white } = palette;

/** Papan dibagi menjadi 4 x 4 petak. */
const CELL = 0.98;
const CELL_GAP = 0.12;

interface ModuleOptions {
  /** Kolom dan baris petak kiri bawah, dihitung dari kiri bawah papan. */
  column: number;
  row: number;
  columns: number;
  rows: number;
  material: Material;
  background?: string;
  paint: (painter: Painter, width: number, height: number) => void;
}

function paintSales({ text, bars }: Painter, width: number, height: number) {
  text({ id: "Penjualan", en: "Sales" }, 14, 24, 17, ink);
  bars(8, 46, width - 16, height - 60, [0.35, 0.55, 0.45, 0.95, 0.7]);
}

function paintSchedule({ text, box }: Painter) {
  text({ id: "Jadwal", en: "Schedule" }, 14, 22, 15, ink);
  [0, 1, 2, 3, 4, 5].forEach((day) => box(14 + day * 27, 40, 20, 32, 4, day === 3 ? red : mid));
}

function paintPerson({ context }: Painter, width: number, height: number) {
  context.fillStyle = white;
  context.beginPath();
  context.arc(width / 2, height * 0.38, 13, 0, 7);
  context.fill();
  context.beginPath();
  context.arc(width / 2, height * 0.88, 24, Math.PI, 0);
  context.fill();
}

function paintProgress({ context }: Painter, width: number, height: number) {
  context.lineWidth = 13;
  context.strokeStyle = mid;
  context.beginPath();
  context.arc(width / 2, height / 2, 23, 0, 7);
  context.stroke();
  context.strokeStyle = red;
  context.beginPath();
  context.arc(width / 2, height / 2, 23, -1.57, 1.9);
  context.stroke();
}

function paintList({ box }: Painter, width: number) {
  [0, 1, 2, 3, 4].forEach((index) => {
    box(12, 16 + index * 33, 18, 18, 4, index === 1 ? red : ink);
    box(38, 21 + index * 33, width - 52, 8, 4, mid);
  });
}

function paintApproval({ text, box }: Painter, width: number, height: number) {
  text({ id: "Persetujuan", en: "Approval" }, 14, height / 2 + 1, 16, ink);
  box(width - 142, height / 2 - 15, 62, 30, 6, mid);
  box(width - 74, height / 2 - 15, 62, 30, 6, ink);
}

function paintOwnFeature({ context, text, box }: Painter, _width: number, height: number) {
  const middle = height / 2;
  box(16, middle - 20, 40, 40, 8, white);
  context.strokeStyle = cherry;
  context.lineWidth = 6;
  context.beginPath();
  context.moveTo(36, middle - 11);
  context.lineTo(36, middle + 11);
  context.moveTo(25, middle);
  context.lineTo(47, middle);
  context.stroke();
  text({ id: "Fitur khusus Anda", en: "Your own feature" }, 70, middle + 1, 19, white);
}

/** Modul berbeda fungsi yang disusun menjadi satu aplikasi. Modul merah keluar masuk papan. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { shell, ink: dark } = materials;
  const { createScreen, dispose } = createScreenFactory(context);

  const createModule = (options: ModuleOptions): Group => {
    const { column, row, columns, rows, material, background = white, paint } = options;
    const width = columns * CELL - CELL_GAP;
    const height = rows * CELL - CELL_GAP;
    const group = new Group();
    group.add(
      createSlab({ width, height, depth: 0.3, radius: 0.1, material }),
      createScreen({
        width: width - 0.06,
        height: height - 0.06,
        radius: 0.08,
        resolution: 220,
        position: [0, 0, 0.325],
        paint: (painter, screenWidth, screenHeight) => {
          painter.fill(0, 0, screenWidth, screenHeight, background);
          paint(painter, screenWidth, screenHeight);
        },
      }),
    );
    group.position.set((column + columns / 2 - 2) * CELL, (row + rows / 2 - 2) * CELL, 0);
    return group;
  };

  const board = createSlab({
    width: 4 * CELL + 0.16,
    height: 4 * CELL + 0.16,
    depth: 0.12,
    radius: 0.16,
    material: dark,
    position: [0, 0, -0.18],
  });
  const modules = [
    createModule({ column: 0, row: 2, columns: 2, rows: 2, material: shell, paint: paintSales }),
    createModule({ column: 2, row: 3, columns: 2, rows: 1, material: shell, paint: paintSchedule }),
    createModule({
      column: 2,
      row: 2,
      columns: 1,
      rows: 1,
      material: dark,
      background: ink,
      paint: paintPerson,
    }),
    createModule({ column: 3, row: 2, columns: 1, rows: 1, material: shell, paint: paintProgress }),
    createModule({ column: 0, row: 0, columns: 1, rows: 2, material: shell, paint: paintList }),
    createModule({ column: 1, row: 0, columns: 3, rows: 1, material: shell, paint: paintApproval }),
  ];
  const ownFeature = createModule({
    column: 1,
    row: 1,
    columns: 3,
    rows: 1,
    material: materials.cherry,
    background: cherry,
    paint: paintOwnFeature,
  });
  const { x: homeX, y: homeY } = ownFeature.position.clone();

  return createDevice({
    parts: [board, ...modules, ownFeature],
    scale: 0.88 * 1.02,
    offset: [-0.5, -0.42],
    move: ({ time, isStill }, reveal) => {
      const progress = isStill ? 0.62 : Math.max(0, Math.min(1, 0.5 + Math.sin(time * 1.15) * 0.9));
      const lift = progress * progress * (3 - 2 * progress);
      ownFeature.position.set(homeX + lift * 0.42, homeY - lift * 0.1, lift * 0.85);
      ownFeature.rotation.z = -lift * 0.07;
      modules.forEach((part, index) => {
        part.position.z = (1 - reveal) * (0.8 + index * 0.45);
      });
    },
    dispose,
  });
};
