import {
  CircleGeometry,
  CylinderGeometry,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhysicalMaterial,
  Shape,
  SphereGeometry,
  TorusGeometry,
} from "three";
import { createDevice } from "../engine/device";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab } from "../engine/shapes";
import type { CreateHeroObject } from "../types";

const { red, ink, mid, soft, white } = palette;

type DeviceMaterials = ReturnType<typeof createDeviceMaterials>;

function paintPlan({ context, fill, box, text }: Painter, width: number, height: number) {
  const drawLine = (color: string, points: readonly (readonly [x: number, y: number])[]) => {
    context.strokeStyle = color;
    context.lineWidth = 5;
    context.lineJoin = "round";
    context.beginPath();
    points.forEach(([x, y]) => context.lineTo(x, y));
    context.stroke();
  };

  fill(0, 0, width, height, white);
  text({ id: "Rencana sistem", en: "System plan" }, 22, 34, 21, ink);
  box(22, 54, 130, 8, 4, mid);

  const steps = [
    [66, 112],
    [176, 112],
    [176, 178],
  ] as const;
  const goal = [286, 178] as const;
  drawLine(ink, [...steps, goal]);
  steps.forEach(([x, y]) => {
    box(x - 25, y - 21, 50, 42, 7, ink);
    box(x - 13, y - 4, 26, 8, 4, white);
  });
  box(goal[0] - 25, goal[1] - 21, 50, 42, 7, red);
  drawLine(white, [
    [276, 178],
    [284, 186],
    [297, 170],
  ]);

  const rows = [
    { label: { id: "Masalah", en: "Problem" }, color: red, length: 150 },
    { label: { id: "Prioritas", en: "Priority" }, color: red, length: 104 },
    { label: { id: "Anggaran", en: "Budget" }, color: mid, length: 128 },
  ];
  rows.forEach(({ label, color, length }, index) => {
    const y = 226 + index * 34;
    box(22, y, width - 44, 27, 5, soft);
    box(31, y + 6, 15, 15, 4, color);
    text(label, 56, y + 14, 12.5, ink);
    box(146, y + 10, length, 7, 4, mid);
  });
}

function createBubbleShape(): Shape {
  const x = 0.86;
  const y = 0.5;
  const corner = 0.2;
  const shape = new Shape();
  shape.moveTo(-x + corner, -y);
  // Ekor balon.
  shape.lineTo(-0.42, -y);
  shape.lineTo(-0.56, -y - 0.36);
  shape.lineTo(0.02, -y);
  shape.lineTo(x - corner, -y);
  shape.absarc(x - corner, -y + corner, corner, -Math.PI / 2, 0);
  shape.lineTo(x, y - corner);
  shape.absarc(x - corner, y - corner, corner, 0, Math.PI / 2);
  shape.lineTo(-x + corner, y);
  shape.absarc(-x + corner, y - corner, corner, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + corner);
  shape.absarc(-x + corner, -y + corner, corner, Math.PI, Math.PI * 1.5);
  return shape;
}

/** Balon percakapan dengan tiga titik yang naik bergantian. */
function createBubble({ cherry, shell }: DeviceMaterials) {
  const group = new Group();
  const body = new Mesh(
    new ExtrudeGeometry(createBubbleShape(), {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 14,
    }),
    cherry,
  );
  body.castShadow = true;

  const dots = [-0.42, 0, 0.42].map((x) => {
    const dot = new Mesh(new SphereGeometry(0.115, 24, 16), shell);
    dot.position.set(x, 0, 0.24);
    dot.castShadow = true;
    return dot;
  });
  group.add(body, ...dots);
  return { group, dots };
}

function createMagnifier({ cherry, ink: dark }: DeviceMaterials): Group {
  const ring = new Mesh(new TorusGeometry(0.56, 0.085, 20, 56), dark);
  ring.castShadow = true;
  const glass = new Mesh(
    new CircleGeometry(0.52, 48),
    new MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.2,
      roughness: 0.05,
      metalness: 0,
      clearcoat: 1,
      envMapIntensity: 1.1,
    }),
  );

  const grip = new Mesh(new CylinderGeometry(0.09, 0.115, 0.82, 24), dark);
  const cuff = new Mesh(new CylinderGeometry(0.1, 0.1, 0.13, 24), cherry);
  const handle = [
    { part: grip, distance: 1.1 },
    { part: cuff, distance: 0.68 },
  ];
  handle.forEach(({ part, distance }) => {
    part.position.set(distance * Math.SQRT1_2, -distance * Math.SQRT1_2, 0);
    part.rotation.z = Math.PI / 4;
    part.castShadow = true;
  });

  const group = new Group();
  group.add(ring, glass, grip, cuff);
  return group;
}

/** Papan rencana dengan balon percakapan dan kaca pembesar yang menelusurinya. */
export const createObject: CreateHeroObject = (context) => {
  const materials = createDeviceMaterials();
  const { createScreen, dispose } = createScreenFactory(context);

  const board = createSlab({
    width: 3.66,
    height: 3.46,
    depth: 0.1,
    radius: 0.14,
    material: materials.ink,
  });
  const plan = createScreen({
    width: 3.5,
    height: 3.3,
    radius: 0.08,
    resolution: 256,
    position: [0, 0, 0.13],
    paint: paintPlan,
  });
  const bubble = createBubble(materials);
  const magnifier = createMagnifier(materials);

  return createDevice({
    parts: [board, plan, bubble.group, magnifier],
    scale: 0.86 * 1.08,
    offset: [-0.5, -0.38],
    move: ({ time, isStill }, reveal) => {
      bubble.group.position.set(1.3, 1.32 + Math.sin(time * 1.2) * 0.05, 0.2 + reveal * 0.6);
      bubble.dots.forEach((dot, index) => {
        dot.position.y = isStill ? 0 : Math.max(0, Math.sin(time * 3 - index * 0.7)) * 0.09;
      });
      magnifier.position.set(
        0.95 + Math.sin(time * 0.8) * 0.16,
        -0.42 + Math.cos(time * 0.8) * 0.1,
        0.25 + reveal * 0.6,
      );
    },
    dispose,
  });
};
