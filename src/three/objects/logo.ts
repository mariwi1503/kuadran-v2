import { ExtrudeGeometry, Group, InstancedMesh, Mesh, Object3D, Shape } from "three";
import { disposeTree } from "../engine/dispose-tree";
import { createLogoMaterials } from "../engine/materials";
import type { LogoMaterials } from "../engine/materials";
import { createStudGeometry } from "../engine/shapes";
import type { CreateHeroObject, Frame } from "../types";

const RADIUS = 2.45;
const GAP = 0.035;
const PLATE_COUNT = 5;
const STUD_SPACING = 0.152;
const RED_QUADRANT = 3;

/** Arah x dan y tiap kuadran. Urutannya sama dengan quadrantServices di content/services.ts. */
const directions = [
  [-1, 1],
  [1, 1],
  [-1, -1],
  [1, -1],
] as const;

interface Stud {
  x: number;
  y: number;
  tiltX: number;
  tiltY: number;
}

function createTriangle(sx: number, sy: number, gap: number, radius: number): Shape {
  const shape = new Shape();
  shape.moveTo(sx * gap, sy * gap);
  shape.lineTo(sx * (radius - gap), sy * gap);
  shape.lineTo(sx * gap, sy * (radius - gap));
  shape.closePath();
  return shape;
}

function createStuds(sx: number, sy: number): Stud[] {
  const studs: Stud[] = [];
  for (let u = -16; u <= 16; u++) {
    for (let v = -16; v <= 16; v++) {
      const x = (u - v) * STUD_SPACING * Math.SQRT1_2;
      const y = (u + v) * STUD_SPACING * Math.SQRT1_2;
      const alongX = x * sx;
      const alongY = y * sy;
      const isInside =
        alongX > GAP + 0.17 && alongY > GAP + 0.17 && alongX + alongY < RADIUS - 0.22;
      if (!isInside) continue;
      studs.push({
        x,
        y,
        tiltX: Math.sin(u * 12.9 + v * 78.2) * 0.07,
        tiltY: Math.sin(u * 39.3 + v * 11.1) * 0.07,
      });
    }
  }
  return studs;
}

function createQuadrant(index: number, studGeometry: ExtrudeGeometry, materials: LogoMaterials) {
  const [sx, sy] = directions[index] ?? directions[0];
  const isRed = index === RED_QUADRANT;
  const material = isRed ? materials.red : materials.dark;
  const group = new Group();

  const plates = Array.from({ length: PLATE_COUNT }, (_, layer) => {
    const plate = new Mesh(
      new ExtrudeGeometry(createTriangle(sx, sy, GAP + 0.02, RADIUS), {
        depth: 0.1,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.018,
        bevelSegments: 3,
      }),
      material,
    );
    plate.castShadow = true;
    plate.receiveShadow = true;
    // Garis menyala di sela pelat.
    if (layer > 0) {
      const line = new Mesh(
        new ExtrudeGeometry(createTriangle(sx, sy, GAP + 0.045, RADIUS - 0.02), {
          depth: 0.05,
          bevelEnabled: false,
        }),
        isRed ? materials.pale : materials.glow,
      );
      line.position.z = -0.068;
      plate.add(line);
    }
    return plate;
  });

  const studs = createStuds(sx, sy);
  const studMesh = new InstancedMesh(studGeometry, material, studs.length);
  studMesh.castShadow = true;
  studMesh.receiveShadow = true;
  studMesh.frustumCulled = false;
  group.add(...plates, studMesh);

  return { group, plates, studs, studMesh, sx, sy, lift: isRed ? 1 : 0 };
}

export const createObject: CreateHeroObject = () => {
  const materials = createLogoMaterials();
  const root = new Group();
  const studGeometry = createStudGeometry();
  const quadrants = directions.map((_, index) => createQuadrant(index, studGeometry, materials));
  root.add(...quadrants.map((quadrant) => quadrant.group));

  const topPlates = quadrants.flatMap((quadrant) => quadrant.plates.slice(-1));
  const placeholder = new Object3D();
  let activeIndex = RED_QUADRANT;

  const update = ({ time, ease, intro }: Frame) => {
    quadrants.forEach((quadrant, index) => {
      const { group, plates, studs, studMesh, sx, sy } = quadrant;
      quadrant.lift += ((activeIndex === index ? 1 : 0) - quadrant.lift) * ease;
      const { lift } = quadrant;

      const spread = 0.03 + lift * 0.17 + (1 - intro) * 2.2;
      group.position.set(sx * spread, sy * spread, lift * 0.42 + (1 - intro) * (index - 1.5) * 1.6);
      plates.forEach((plate, layer) => {
        plate.position.z = -1.0 + layer * (0.19 + lift * 0.085);
      });

      const top = -1.0 + (PLATE_COUNT - 1) * (0.19 + lift * 0.085) + 0.12;
      studs.forEach(({ x, y, tiltX, tiltY }, studIndex) => {
        const distance = Math.hypot(x + 0.6, y - 0.4);
        const phase = distance * 2.1 - time * 1.1 + Math.sin(x * 2.3) * 0.7;
        const wave = Math.pow(0.5 + 0.5 * Math.sin(phase), 3);
        placeholder.position.set(x, y, top + 0.05 + wave * (0.2 + lift * 0.2));
        placeholder.rotation.set(tiltX, tiltY, 0);
        placeholder.updateMatrix();
        studMesh.setMatrixAt(studIndex, placeholder.matrix);
      });
      studMesh.instanceMatrix.needsUpdate = true;
    });
  };

  return {
    root,
    update,
    setActive: (index) => {
      activeIndex = index;
    },
    pick: (raycaster) => {
      const hit = raycaster.intersectObjects(topPlates, false)[0];
      const index = topPlates.findIndex((plate) => plate === hit?.object);
      return index < 0 ? null : index;
    },
    dispose: () => disposeTree(root),
  };
};
