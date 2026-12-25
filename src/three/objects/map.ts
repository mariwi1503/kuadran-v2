import {
  Color,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  Mesh,
  MeshPhysicalMaterial,
  Object3D,
  Path,
  Shape,
} from "three";
import type { Material } from "three";
import { disposeTree } from "../engine/dispose-tree";
import { createDeviceMaterials } from "../engine/materials";
import { palette } from "../engine/painter";
import type { Painter } from "../engine/painter";
import { createScreenFactory } from "../engine/screens";
import { createSlab, createStudGeometry } from "../engine/shapes";
import type { CreateHeroObject, Frame, Placement } from "../types";
import { batamCell, mapCells } from "./map-cells";

const CELL_SIZE = 0.098;
/** Lebar peta sebelum diskalakan. */
const MAP_WIDTH = 9.6;
/** Blok sedekat ini dari Batam selalu merah. */
const HOME_RADIUS = 1.05;

const colors = {
  dark: new Color(0x232326),
  gray: new Color(0x55555b),
  red: new Color(0xe00c08),
};

/** Peta terbaring di tengah bawah, di bawah judul. */
const placement: Placement = {
  rotation: [-0.8, 0, 0],
  pointer: [0.08, 0.1],
  sway: [0.015, 0.02],
  backdropZ: -0.34,
  position: ({ isDesktop, isTablet }) => [0, isDesktop ? -1.25 : isTablet ? -1.75 : -0.5],
};

function toPosition({ u, v }: { u: number; v: number }) {
  const step = CELL_SIZE * Math.SQRT1_2;
  return { x: (u - v) * step, y: (u + v) * step };
}

/** Angka acak yang selalu sama untuk kotak yang sama, dari -1 sampai 1. */
function getVariation(u: number, v: number): number {
  const value = Math.sin(u * 12.9898 + v * 78.233) * 43758.5453;
  return (value - Math.floor(value)) * 2 - 1;
}

const batam = toPosition(batamCell);

const blocks = mapCells.map((cell) => {
  const { x, y } = toPosition(cell);
  const distance = Math.hypot(x - batam.x, y - batam.y);
  return { x, y, distance, variation: getVariation(cell.u, cell.v) };
});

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
  pin.position.y = 0.66;
  pin.castShadow = true;
  return pin;
}

function paintLabel({ fill, text }: Painter, width: number, height: number) {
  fill(0, 0, width, height, palette.white);
  text("Batam", 15, 21, 19, palette.ink);
  text({ id: "Kantor kami", en: "Our office" }, 15, 42, 12.5, palette.muted, 500);
}

/** Peta Indonesia dari blok kecil, dengan penanda di Batam. */
export const createObject: CreateHeroObject = (context) => {
  const { shell, ink, cherry } = createDeviceMaterials();
  ink.dispose();
  const { createScreen, dispose } = createScreenFactory(context);
  const root = new Group();

  const tiles = new InstancedMesh(
    createStudGeometry(),
    new MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.32,
      metalness: 0.35,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.15,
    }),
    blocks.length,
  );
  tiles.castShadow = true;
  tiles.receiveShadow = true;
  tiles.frustumCulled = false;

  const label = new Group();
  label.add(
    createSlab({ width: 1.5, height: 0.62, depth: 0.07, radius: 0.1, material: shell }),
    createScreen({
      width: 1.46,
      height: 0.58,
      radius: 0.08,
      resolution: 256,
      position: [0, 0, 0.1],
      paint: paintLabel,
    }),
  );
  label.position.set(1.32, 0.8, 0);

  const marker = new Group();
  marker.add(createPin(cherry), label);
  root.add(tiles, marker);

  const placeholder = new Object3D();
  placeholder.scale.set(0.655, 0.655, 0.62);
  const color = new Color();
  let markerScale = 1;

  const update = ({ time, intro, tilt, isStill }: Frame) => {
    blocks.forEach(({ x, y, distance, variation }, index) => {
      // Gelombang merah menyebar dari Batam dan melemah di kejauhan.
      const pulse = Math.pow(0.5 + 0.5 * Math.sin(distance * 1.5 - time * 1.5), 10);
      const wave = isStill ? 0 : pulse * Math.exp(-distance * 0.16);
      const nearness = Math.max(0, 1 - distance / HOME_RADIUS);
      const sunk = (1 - intro) * (1.2 + distance * 0.5);

      placeholder.position.set(
        x,
        y,
        0.12 + (variation + 1) * 0.035 + wave * 0.24 + nearness * 0.12 - sunk,
      );
      placeholder.updateMatrix();
      tiles.setMatrixAt(index, placeholder.matrix);

      color
        .copy(colors.dark)
        .lerp(colors.gray, variation > 0.72 ? 0.9 : 0)
        .lerp(colors.red, Math.min(1, wave * 1.1 + (nearness > 0.12 ? 1 : 0)));
      tiles.setColorAt(index, color);
    });
    tiles.instanceMatrix.needsUpdate = true;
    if (tiles.instanceColor) tiles.instanceColor.needsUpdate = true;

    const bounce = isStill ? 0 : Math.abs(Math.sin(time * 1.5)) * 0.1;
    marker.position.set(batam.x, batam.y, 0.36 + (1 - intro) * 2 + bounce);
    marker.rotation.x = -tilt * 0.92;
    marker.scale.setScalar(markerScale * (0.2 + intro * 0.8));
  };

  return {
    root,
    placement,
    update,
    resize: ({ width }) => {
      const scale = Math.min(1.04, (width * 0.86) / MAP_WIDTH);
      root.scale.setScalar(scale);
      // Di layar sempit peta mengecil, tetapi penandanya tetap terbaca.
      markerScale = Math.max(1, 0.8 / scale);
    },
    dispose: () => {
      dispose();
      disposeTree(root);
    },
  };
};
