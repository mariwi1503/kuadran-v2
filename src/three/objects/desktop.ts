import { ExtrudeGeometry, Group, Mesh } from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab, roundedRect } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, ink, soft, white } = palette;

/** Kemiringan papan ketik dan tetikus terhadap layar. */
const DESK_TILT = -0.72;
const KEY_STEP = 0.215;

function paintReport(painter: Painter, width: number, height: number) {
  const { context, fill, box, text, logo, bars, rows } = painter;
  fill(0, 0, width, height, white);
  fill(0, 0, 92, height, ink);
  logo(46, 30, 15, white);
  [
    { id: "Beranda", en: "Home" },
    { id: "Pesanan", en: "Orders" },
    { id: "Stok", en: "Stock" },
    { id: "Laporan", en: "Reports" },
  ].forEach((label, index) => {
    if (index === 3) box(8, 62 + index * 30, 76, 24, 4, red);
    text(label, 17, 74 + index * 30, 11.5, white, 500);
  });

  text({ id: "Laporan", en: "Reports" }, 112, 26, 18, ink);
  box(330, 14, 64, 24, 4, red);
  text({ id: "Unduh", en: "Export" }, 344, 26, 11.5, white);
  box(112, 50, 176, 112, 6, soft);
  bars(122, 62, 156, 90, [0.4, 0.55, 0.48, 0.7, 0.62, 0.95, 0.78]);

  box(300, 50, 94, 112, 6, soft);
  const arcs = [
    { color: ink, from: 0, to: 1.35 },
    { color: red, from: 1.4, to: 1.95 },
  ];
  context.lineWidth = 15;
  arcs.forEach(({ color, from, to }) => {
    context.strokeStyle = color;
    context.beginPath();
    context.arc(347, 106, 30, Math.PI * from, Math.PI * to);
    context.stroke();
  });

  box(112, 174, 282, 56, 6, soft);
  rows(124, 184, 250, 22);
}

function createKeyboard({ shell, ink: dark, cherry }: ReturnType<typeof createDeviceMaterials>) {
  const keyboard = new Group();
  keyboard.add(createSlab({ width: 3, height: 0.98, depth: 0.08, radius: 0.08, material: shell }));

  const keyGeometry = new ExtrudeGeometry(roundedRect(0.17, 0.17, 0.03), {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.008,
    bevelSegments: 2,
  });
  for (let row = 0; row < 4; row++) {
    for (let column = 0; column < 13; column++) {
      const isSpaceBar = row === 3 && column > 3 && column < 9;
      if (isSpaceBar) continue;
      const isEnter = row === 1 && column === 12;
      const key = new Mesh(keyGeometry, isEnter ? cherry : dark);
      key.position.set((column - 6) * KEY_STEP, (1.5 - row) * KEY_STEP, 0.1);
      key.castShadow = true;
      keyboard.add(key);
    }
  }
  keyboard.add(
    createSlab({
      width: 1,
      height: 0.17,
      depth: 0.05,
      radius: 0.03,
      material: dark,
      position: [0, -0.3225, 0.1],
    }),
  );
  keyboard.position.set(-0.25, -1.62, 0.62);
  keyboard.rotation.x = DESK_TILT;
  return keyboard;
}

/** Monitor dengan papan ketik dan tetikus. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { createScreen, dispose } = createScreenFactory(context);

  const monitor = createSlab({
    width: 4.34,
    height: 2.66,
    depth: 0.12,
    radius: 0.12,
    material: materials.ink,
    position: [0, 0.62, 0],
  });
  const screen = createScreen({
    width: 4.1,
    height: 2.42,
    radius: 0.06,
    resolution: 256,
    position: [0, 0.62, 0.17],
    paint: paintReport,
  });
  const neck = createSlab({
    width: 0.5,
    height: 0.9,
    depth: 0.1,
    radius: 0.05,
    material: materials.shell,
    position: [0, -0.95, -0.14],
  });
  const base = createSlab({
    width: 1.5,
    height: 0.5,
    depth: 0.06,
    radius: 0.1,
    material: materials.shell,
    position: [0, -1.3, 0.05],
  });
  base.rotation.x = -1.1;
  const mouse = createSlab({
    width: 0.34,
    height: 0.56,
    depth: 0.12,
    radius: 0.16,
    material: materials.shell,
    position: [1.72, -1.6, 0.62],
  });
  mouse.rotation.x = DESK_TILT;

  return createDevice({
    parts: [monitor, screen, neck, base, createKeyboard(materials), mouse],
    scale: 0.93 * 1.04,
    offset: [-0.42, -0.32],
    dispose,
  });
};
