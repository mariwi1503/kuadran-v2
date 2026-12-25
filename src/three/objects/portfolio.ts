import { Group } from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, ink, mid, soft, white } = palette;

type Points = readonly (readonly [x: number, y: number])[];

function drawPath({ context }: Painter, color: string, lineWidth: number, points: Points) {
  context.strokeStyle = color;
  context.lineWidth = lineWidth;
  context.beginPath();
  points.forEach(([x, y]) => context.lineTo(x, y));
  context.stroke();
}

/** Latar putih dan bilah atas dengan tiga titik yang makin pudar. */
function paintWindow({ context, fill, dot }: Painter, width: number, height: number, bar: string) {
  fill(0, 0, width, height, white);
  fill(0, 0, width, 34, bar);
  [1, 0.72, 0.44].forEach((opacity, index) => {
    context.globalAlpha = opacity;
    dot(18 + index * 15, 17, 4.5, white);
  });
  context.globalAlpha = 1;
}

function paintList(painter: Painter, width: number, height: number) {
  const { box, rows } = painter;
  paintWindow(painter, width, height, ink);
  [0, 91, 182].forEach((x, index) => {
    box(16 + x, 48, 83, 40, 5, soft);
    box(26 + x, 58, 20, 20, 4, index ? ink : red);
    box(54 + x, 64, 32, 8, 4, mid);
  });
  rows(18, 106, 250, 24, 4);
}

function paintReport(painter: Painter, width: number, height: number) {
  const { context, text, box, bars } = painter;
  paintWindow(painter, width, height, ink);
  text({ id: "Laporan", en: "Reports" }, 16, 56, 16, ink);
  box(16, 74, 178, 112, 6, soft);
  bars(24, 86, 162, 92, [0.35, 0.5, 0.45, 0.7, 0.95, 0.8]);

  box(204, 74, 80, 112, 6, soft);
  const arcs = [
    { color: ink, from: 0, to: 7 },
    { color: red, from: -1.57, to: 0.7 },
  ];
  context.lineWidth = 13;
  arcs.forEach(({ color, from, to }) => {
    context.strokeStyle = color;
    context.beginPath();
    context.arc(244, 130, 24, from, to);
    context.stroke();
  });
}

function paintMap(painter: Painter, width: number, height: number) {
  const { context, text, fill, dot } = painter;
  paintWindow(painter, width, height, red);
  text({ id: "Proyek kami", en: "Our projects" }, 16, 56, 16, ink);

  context.save();
  context.beginPath();
  context.roundRect(16, 74, 268, 112, 6);
  context.clip();
  fill(16, 74, 268, 112, "#e1e1e5");
  [108, 152].forEach((y) =>
    drawPath(painter, white, 9, [
      [16, y],
      [284, y],
    ]),
  );
  [82, 164, 232].forEach((x) =>
    drawPath(painter, white, 9, [
      [x, 74],
      [x, 186],
    ]),
  );
  context.restore();

  context.lineJoin = "round";
  drawPath(painter, red, 5, [
    [46, 152],
    [82, 152],
    [82, 108],
    [200, 108],
  ]);
  dot(46, 152, 7, ink);
  dot(200, 108, 8, red);
}

function paintTasks({ fill, text, box }: Painter, width: number, height: number) {
  fill(0, 0, width, height, white);
  fill(0, 0, width, 48, ink);
  text({ id: "Tugas", en: "Tasks" }, 12, 30, 13, white);
  [0, 36, 72, 108].forEach((y, index) => {
    box(9, 58 + y, width - 18, 30, 5, soft);
    box(15, 64 + y, 18, 18, 4, index ? ink : red);
    box(40, 70 + y, 38, 7, 3, mid);
  });
}

/** Tiga jendela aplikasi bertumpuk yang merenggang, dengan satu ponsel di depannya. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { createScreen, dispose } = createScreenFactory(context);

  const windows = [paintList, paintReport, paintMap].map((paint) => {
    const group = new Group();
    group.add(
      createSlab({ width: 3.06, height: 2.06, depth: 0.09, radius: 0.12, material: materials.ink }),
      createScreen({
        width: 3,
        height: 2,
        radius: 0.1,
        resolution: 240,
        position: [0, 0, 0.125],
        paint,
      }),
    );
    return group;
  });

  const phone = new Group();
  phone.add(
    createSlab({ width: 1.12, height: 2.22, depth: 0.14, radius: 0.18, material: materials.ink }),
    createScreen({
      width: 1.02,
      height: 2.12,
      radius: 0.14,
      resolution: 300,
      position: [0, 0, 0.165],
      paint: paintTasks,
    }),
  );

  return createDevice({
    parts: [...windows, phone],
    scale: 0.8 * 1.1,
    offset: [-0.38, -0.38],
    move: ({ time, isStill }, reveal) => {
      const breath = isStill ? 0.5 : 0.5 + Math.sin(time * 0.9) * 0.5;
      const spread = reveal * (0.9 + breath * 0.16);
      windows.forEach((part, index) => {
        part.position.set(
          (index - 1) * 0.5 * spread - 0.42,
          (1 - index) * 0.66 * spread + 0.1,
          index * 0.52 * spread - 0.3,
        );
      });
      phone.position.set(
        1.32 * spread - 0.1,
        -0.66 - Math.sin(time * 1.2) * 0.04,
        1.65 * spread - 0.2,
      );
    },
    dispose,
  });
};
