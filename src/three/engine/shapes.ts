import { ExtrudeGeometry, Mesh, Shape } from "three";
import type { Material } from "three";

export type Position = readonly [x: number, y: number, z: number];

export function roundedRect(width: number, height: number, radius: number): Shape {
  const x = width / 2;
  const y = height / 2;
  const shape = new Shape();
  shape.moveTo(-x + radius, -y);
  shape.lineTo(x - radius, -y);
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0);
  shape.lineTo(x, y - radius);
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2);
  shape.lineTo(-x + radius, y);
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI);
  shape.lineTo(-x, -y + radius);
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5);
  return shape;
}

interface SlabOptions {
  width: number;
  height: number;
  depth: number;
  radius: number;
  material: Material;
  position?: Position;
}

/** Lempeng bersudut bulat, bentuk dasar badan layar, kartu, dan tombol. */
export function createSlab(options: SlabOptions): Mesh {
  const { width, height, depth, radius, material, position = [0, 0, 0] } = options;
  const geometry = new ExtrudeGeometry(roundedRect(width, height, radius), {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
    curveSegments: 10,
  });
  const slab = new Mesh(geometry, material);
  slab.position.set(...position);
  slab.castShadow = true;
  slab.receiveShadow = true;
  return slab;
}

/** Tonjolan persegi bersudut tumpul, diputar agar sejajar sisi miring belah ketupat. */
export function createStudGeometry(): ExtrudeGeometry {
  const half = 0.062;
  const cut = 0.012;
  const shape = new Shape();
  shape.moveTo(-half + cut, -half);
  shape.lineTo(half - cut, -half);
  shape.lineTo(half, -half + cut);
  shape.lineTo(half, half - cut);
  shape.lineTo(half - cut, half);
  shape.lineTo(-half + cut, half);
  shape.lineTo(-half, half - cut);
  shape.lineTo(-half, -half + cut);
  shape.closePath();

  const geometry = new ExtrudeGeometry(shape, {
    depth: 0.5,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
  geometry.rotateZ(Math.PI / 4);
  geometry.translate(0, 0, -0.5);
  return geometry;
}
