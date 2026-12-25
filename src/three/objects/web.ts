import { ExtrudeGeometry, Group, Mesh, Shape } from "three";
import type { Material } from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, cherry, ink, mid, soft, white } = palette;

function paintShop({ fill, box, dot, text, logo }: Painter, width: number, height: number) {
  fill(0, 0, width, height, white);
  fill(0, 0, width, 40, ink);
  [red, white, "#8a8a90"].forEach((color, index) => dot(20 + index * 17, 20, 5.5, color));
  box(84, 10, 290, 20, 10, "#3a3a3e");
  text({ id: "www.bisnisanda.com", en: "www.yourbusiness.com" }, 98, 21, 11, white, 500);

  logo(30, 64, 11);
  [
    { id: "Produk", en: "Products" },
    { id: "Layanan", en: "Services" },
    { id: "Kontak", en: "Contact" },
  ].forEach((label, index) => text(label, 236 + index * 62, 65, 11.5, ink, 500));
  box(18, 88, width - 36, 118, 6, soft);
  text({ id: "Toko Anda", en: "Your shop" }, 36, 120, 23, ink);
  text({ id: "buka di mana saja", en: "open anywhere" }, 36, 146, 15, ink, 500);
  [0, 134, 268].forEach((x, index) => {
    box(18 + x, 220, 126, 58, 6, soft);
    box(28 + x, 232, 34, 34, 4, index === 1 ? red : mid);
    box(72 + x, 236, 58, 8, 4, mid);
    box(72 + x, 252, 40, 8, 4, mid);
  });
}

function paintVisitors({ fill, text, bars }: Painter, width: number, height: number) {
  fill(0, 0, width, height, white);
  text({ id: "Pengunjung", en: "Visitors" }, 14, 20, 13, ink);
  bars(10, 36, width - 20, 62, [0.35, 0.5, 0.45, 0.72, 0.95, 0.8]);
}

function paintOrder({ fill, text }: Painter, width: number, height: number) {
  fill(0, 0, width, height, cherry);
  text({ id: "Pesan sekarang", en: "Order now" }, 9, height / 2 + 1, 13, white);
}

function createCursor(material: Material): Mesh {
  const shape = new Shape();
  shape.moveTo(0, 0);
  shape.lineTo(0, -0.62);
  shape.lineTo(0.15, -0.49);
  shape.lineTo(0.26, -0.73);
  shape.lineTo(0.37, -0.68);
  shape.lineTo(0.27, -0.45);
  shape.lineTo(0.46, -0.44);
  shape.closePath();
  const cursor = new Mesh(
    new ExtrudeGeometry(shape, {
      depth: 0.1,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.02,
      bevelSegments: 2,
    }),
    material,
  );
  cursor.castShadow = true;
  return cursor;
}

/** Jendela browser dengan kartu, tombol, dan kursor yang melayang di depannya. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { createScreen, dispose } = createScreenFactory(context);

  const frame = createSlab({
    width: 4.36,
    height: 3.01,
    depth: 0.09,
    radius: 0.14,
    material: materials.ink,
  });
  const page = createScreen({
    width: 4.3,
    height: 2.95,
    radius: 0.12,
    resolution: 240,
    position: [0, 0, 0.13],
    paint: paintShop,
  });

  const visitors = new Group();
  visitors.add(
    createSlab({ width: 1.5, height: 1.12, depth: 0.07, radius: 0.08, material: materials.shell }),
    createScreen({
      width: 1.46,
      height: 1.08,
      radius: 0.07,
      resolution: 256,
      position: [0, 0, 0.1],
      paint: paintVisitors,
    }),
  );

  const order = new Group();
  order.add(
    createSlab({ width: 1.3, height: 0.42, depth: 0.1, radius: 0.07, material: materials.cherry }),
    createScreen({
      width: 1.2,
      height: 0.34,
      radius: 0.05,
      resolution: 256,
      position: [0, 0, 0.125],
      paint: paintOrder,
    }),
  );
  const cursor = createCursor(materials.ink);

  return createDevice({
    parts: [frame, page, visitors, order, cursor],
    scale: 0.93 * 1.05,
    offset: [-0.48, -0.3],
    move: ({ time }, reveal) => {
      visitors.position.set(1.2, 0.3, 0.2 + reveal * (0.6 + Math.sin(time * 1.3) * 0.06));
      order.position.set(-1.05, -0.62, 0.16 + reveal * 0.34);
      cursor.position.set(
        -0.62 + Math.sin(time * 0.9) * 0.1,
        -0.7 + Math.cos(time * 0.9) * 0.07,
        0.5 + reveal * 0.45,
      );
    },
    dispose,
  });
};
