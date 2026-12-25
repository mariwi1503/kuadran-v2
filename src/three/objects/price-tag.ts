import { ExtrudeGeometry, Group, Mesh, Path, Shape } from "three";
import type { Material } from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, cherry, ink, graphite, mid, soft, white } = palette;

function paintWebsite(painter: Painter, width: number, height: number) {
  const { context, fill, box, dot, text, logo } = painter;
  fill(0, 0, width, height, white);
  fill(0, 0, width, 36, ink);
  [red, white, "#8a8a90"].forEach((color, index) => dot(19 + index * 16, 18, 5, color));
  box(78, 9, 240, 18, 9, "#3a3a3e");

  logo(27, 58, 10);
  [0, 1, 2].forEach((index) => box(250 + index * 44, 55, 32, 6, 3, mid));
  text({ id: "Usaha Anda", en: "Your business" }, 20, 100, 25, ink);
  text({ id: "mudah ditemukan", en: "easy to find" }, 20, 128, 17, ink, 500);
  box(20, 148, 96, 30, 5, red);
  text({ id: "Hubungi", en: "Contact" }, 40, 164, 13, white);

  context.save();
  context.beginPath();
  context.roundRect(228, 78, 142, 108, 7);
  context.clip();
  fill(228, 78, 142, 108, graphite);
  fill(242, 128, 34, 60, "#6a6a70");
  fill(330, 138, 30, 50, "#6a6a70");
  fill(284, 104, 38, 84, red);
  context.restore();

  [0, 1, 2].forEach((index) => {
    const x = index * 119;
    box(20 + x, 202, 111, 62, 6, soft);
    box(30 + x, 213, 24, 24, 4, index ? ink : red);
    box(62 + x, 219, 52, 7, 3, mid);
    box(30 + x, 248, 74, 7, 3, mid);
  });
}

function paintPrice({ fill, text }: Painter, width: number, height: number) {
  fill(0, 0, width, height, cherry);
  text({ id: "mulai", en: "from" }, 9, 20, 17, white, 500);
  text({ id: "Rp1.500.000", en: "Rp1,500,000" }, 8, 54, 30, white);
}

function paintDomain({ context, fill, box, text }: Painter, width: number, height: number) {
  fill(0, 0, width, height, white);
  box(9, 9, 26, 26, 5, red);
  context.strokeStyle = white;
  context.lineWidth = 3.5;
  context.beginPath();
  context.moveTo(16, 22);
  context.lineTo(21, 27);
  context.lineTo(29, 17);
  context.stroke();
  text({ id: "www.usahaanda.com", en: "www.yourshop.com" }, 45, height / 2 + 1, 15.5, ink);
}

/** Label harga dengan ujung runcing dan lubang tali. */
function createTag(material: Material): Mesh {
  const shape = new Shape();
  shape.moveTo(-1.3, 0);
  shape.lineTo(-0.92, 0.5);
  shape.lineTo(1.3, 0.5);
  shape.lineTo(1.3, -0.5);
  shape.lineTo(-0.92, -0.5);
  shape.closePath();
  const hole = new Path();
  hole.absarc(-0.9, 0, 0.1, 0, Math.PI * 2);
  shape.holes.push(hole);

  const tag = new Mesh(
    new ExtrudeGeometry(shape, {
      depth: 0.13,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 4,
      curveSegments: 18,
    }),
    material,
  );
  tag.castShadow = true;
  return tag;
}

/** Jendela website dengan label harga dan alamat domain yang melayang. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { createScreen, dispose } = createScreenFactory(context);

  const frame = createSlab({
    width: 3.96,
    height: 2.86,
    depth: 0.09,
    radius: 0.12,
    material: materials.ink,
  });
  const website = createScreen({
    width: 3.9,
    height: 2.8,
    radius: 0.1,
    resolution: 240,
    position: [0, 0, 0.13],
    paint: paintWebsite,
  });

  const price = new Group();
  price.add(
    createTag(materials.cherry),
    createScreen({
      width: 1.98,
      height: 0.86,
      radius: 0.04,
      resolution: 300,
      position: [0.27, 0, 0.165],
      paint: paintPrice,
    }),
  );

  const domain = new Group();
  domain.add(
    createSlab({ width: 2.45, height: 0.5, depth: 0.08, radius: 0.12, material: materials.shell }),
    createScreen({
      width: 2.39,
      height: 0.44,
      radius: 0.1,
      resolution: 280,
      position: [0, 0, 0.11],
      paint: paintDomain,
    }),
  );

  return createDevice({
    parts: [frame, website, price, domain],
    scale: 0.86 * 1.1,
    offset: [-0.38, -0.38],
    move: ({ time, isStill }, reveal) => {
      price.position.set(0.42, -1.2 + Math.sin(time * 1.2) * 0.05, 0.25 + reveal * 0.65);
      price.rotation.z = 0.07 + (isStill ? 0 : Math.sin(time * 1.6) * 0.035);
      domain.position.set(-0.72, 1.42 + Math.cos(time * 1.1) * 0.04, 0.2 + reveal * 0.45);
    },
    dispose,
  });
};
