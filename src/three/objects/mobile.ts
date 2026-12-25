import { ExtrudeGeometry, Group, Mesh, Path, Shape } from "three";
import type { Material } from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, ink, mid, soft, white } = palette;
const muted = "#6a6a6e";

function paintApp(painter: Painter, width: number, height: number) {
  const { context, fill, box, dot, text, rows } = painter;
  fill(0, 0, width, height, white);
  fill(0, 0, width, 112, ink);
  box(66, 10, 54, 14, 7, "#000000");
  text({ id: "Halo, Anda", en: "Hello there" }, 18, 50, 17, white);
  text({ id: "Mau pesan apa?", en: "What do you need?" }, 18, 73, 11.5, white, 500);

  box(14, 92, width - 28, 34, 8, white);
  context.strokeStyle = mid;
  context.lineWidth = 1.5;
  context.beginPath();
  context.roundRect(14, 92, width - 28, 34, 8);
  context.stroke();
  text({ id: "Cari", en: "Search" }, 28, 110, 12, muted, 500);

  [
    { id: "Antar", en: "Deliver" },
    { id: "Belanja", en: "Shop" },
    { id: "Bayar", en: "Pay" },
    { id: "Riwayat", en: "History" },
  ].forEach((label, index) => {
    const x = 14 + (index % 2) * 82;
    const y = 140 + Math.floor(index / 2) * 74;
    const isActive = index === 0;
    box(x, y, 76, 66, 8, isActive ? red : soft);
    box(x + 11, y + 11, 22, 22, 6, isActive ? white : ink);
    text(label, x + 11, y + 49, 11.5, isActive ? white : ink);
  });
  rows(18, 300, 150, 24);

  fill(0, height - 44, width, 44, soft);
  [0, 1, 2, 3].forEach((index) => dot(28 + index * 43.5, height - 24, 8, index ? "#9a9aa0" : red));
}

function paintNotification({ fill, text, logo }: Painter, width: number, height: number) {
  fill(0, 0, width, height, white);
  logo(27, height / 2, 14);
  text({ id: "Pesanan tiba", en: "Order arrived" }, 50, 20, 13, ink);
  text({ id: "Baru saja", en: "Just now" }, 50, 39, 11, muted, 500);
}

function createPin(material: Material): Mesh {
  const shape = new Shape();
  shape.moveTo(0, -0.62);
  shape.quadraticCurveTo(-0.42, -0.1, -0.4, 0.12);
  shape.absarc(0, 0.12, 0.4, Math.PI, 0, true);
  shape.quadraticCurveTo(0.42, -0.1, 0, -0.62);
  const hole = new Path();
  hole.absarc(0, 0.12, 0.16, 0, Math.PI * 2);
  shape.holes.push(hole);

  const pin = new Mesh(
    new ExtrudeGeometry(shape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 20,
    }),
    material,
  );
  pin.castShadow = true;
  return pin;
}

/** Ponsel dengan notifikasi dan pin lokasi yang memantul. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { createScreen, dispose } = createScreenFactory(context);

  const body = createSlab({
    width: 2.02,
    height: 4.08,
    depth: 0.19,
    radius: 0.32,
    material: materials.ink,
  });
  const sideButton = createSlab({
    width: 0.05,
    height: 0.5,
    depth: 0.08,
    radius: 0.02,
    material: materials.shell,
    position: [1.05, 0.7, 0.05],
  });
  const screen = createScreen({
    width: 1.86,
    height: 3.92,
    radius: 0.26,
    resolution: 300,
    position: [0, 0, 0.215],
    paint: paintApp,
  });

  const notification = new Group();
  notification.add(
    createSlab({ width: 1.95, height: 0.62, depth: 0.07, radius: 0.14, material: materials.shell }),
    createScreen({
      width: 1.9,
      height: 0.57,
      radius: 0.12,
      resolution: 256,
      position: [0, 0, 0.1],
      paint: paintNotification,
    }),
  );
  const pin = createPin(materials.cherry);

  return createDevice({
    parts: [body, sideButton, screen, notification, pin],
    scale: 0.97 * 1.02,
    offset: [-0.3, -0.42],
    move: ({ time }, reveal) => {
      notification.position.set(-0.92, -1.12 + Math.sin(time * 1.3) * 0.05, 0.25 + reveal * 0.55);
      pin.position.set(1.08, 0.62 + Math.abs(Math.sin(time * 1.7)) * 0.14, 0.2 + reveal * 0.6);
    },
    dispose,
  });
};
