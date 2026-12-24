import {
  CapsuleGeometry,
  CylinderGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  OctahedronGeometry,
  SphereGeometry,
} from "three";
import type { BufferGeometry, Material } from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { disposeTree } from "../engine/dispose-tree";
import { createDeviceMaterials } from "../engine/materials";
import type { Position } from "../engine/shapes";
import { robotPoses } from "./robot-poses";
import type { RobotPose, RobotPoseName } from "./robot-poses";

const ARM = { upper: 0.4, lower: 0.36, radius: 0.125 };
const LEG = { upper: 0.42, lower: 0.4, radius: 0.15 };
/** Tinggi panggul dari lantai. Sama saat duduk dan berdiri. */
const PELVIS_HEIGHT = 1.08;

function createPart(geometry: BufferGeometry, material: Material, position: Position): Mesh {
  const part = new Mesh(geometry, material);
  part.position.set(...position);
  return part;
}

function createBox(size: Position, radius: number, material: Material, position: Position): Mesh {
  return createPart(new RoundedBoxGeometry(...size, 5, radius), material, position);
}

interface LimbOptions {
  upper: number;
  lower: number;
  radius: number;
  joint: Material;
  shell: Material;
  position: Position;
}

/** Lengan atau kaki dengan dua ruas. Kelompok luar berputar di pangkal, kelompok dalam di tengah. */
function createLimb({ upper, lower, radius, joint, shell, position }: LimbOptions) {
  const root = new Group();
  root.position.set(...position);
  const bend = new Group();
  bend.position.y = -upper;
  root.add(
    createPart(new CapsuleGeometry(radius * 0.8, upper, 6, 16), joint, [0, -upper / 2, 0]),
    bend,
  );
  bend.add(
    createPart(new CapsuleGeometry(radius, lower * 0.7, 6, 16), shell, [0, -lower * 0.55, 0]),
  );
  return { root, bend };
}

function createHead(shell: Material, ink: Material, cherry: Material) {
  const head = new Group();
  head.position.y = 1.12;
  const eyeMaterial = new MeshBasicMaterial({ color: 0xffffff });
  const eyes = [-0.27, 0.27].map((x) =>
    createPart(new CapsuleGeometry(0.12, 0.14, 6, 16), eyeMaterial, [x, 0.6, 0.62]),
  );
  const antenna = createPart(new OctahedronGeometry(0.17), cherry, [0, 1.52, 0]);
  head.add(
    createBox([1.6, 1.14, 1.08], 0.36, shell, [0, 0.6, 0]),
    createBox([1.3, 0.78, 0.2], 0.1, ink, [0, 0.6, 0.5]),
    createBox([0.16, 0.42, 0.42], 0.07, cherry, [-0.84, 0.6, 0]),
    createBox([0.16, 0.42, 0.42], 0.07, cherry, [0.84, 0.6, 0]),
    createPart(new CylinderGeometry(0.035, 0.035, 0.26, 12), ink, [0, 1.27, 0]),
    antenna,
    ...eyes,
  );
  return { head, eyes, antenna };
}

function createLaptop(shell: Material, cherry: Material): Group {
  const laptop = new Group();
  const lid = createBox([1.24, 0.78, 0.06], 0.03, cherry, [0, 0.36, 0.2]);
  lid.rotation.x = 0.28;
  lid.add(createPart(new OctahedronGeometry(0.13), shell, [0, 0, 0.03]));
  laptop.add(createBox([1.24, 0.07, 0.62], 0.03, shell, [0, -0.04, -0.1]), lid);
  laptop.position.set(0, 0.34, 0.84);
  return laptop;
}

export interface RobotFrame {
  time: number;
  delta: number;
  mode: RobotPoseName;
  isStill: boolean;
}

/** Robot asisten. Tiap sikap ada di robot-poses, gerakan kecilnya ditambahkan di sini. */
export function createRobot() {
  const { shell, ink, cherry } = createDeviceMaterials();
  // Sendi lebih terang dari ink supaya tetap terlihat di kepala panel yang gelap.
  const joint = new MeshStandardMaterial({ color: 0x77777c, roughness: 0.4, metalness: 0.4 });
  const root = new Group();
  const torso = new Group();
  root.position.y = PELVIS_HEIGHT;

  const arms = [-1, 1].map((side) =>
    createLimb({ ...ARM, joint, shell, position: [side * 0.62, 0.84, 0] }),
  );
  arms.forEach(({ bend }) =>
    bend.add(createPart(new SphereGeometry(0.15, 20, 14), joint, [0, -ARM.lower - 0.08, 0])),
  );
  const legs = [-1, 1].map((side) =>
    createLimb({ ...LEG, joint, shell, position: [side * 0.28, 0, 0] }),
  );
  legs.forEach(({ bend }) =>
    bend.add(createBox([0.36, 0.2, 0.52], 0.09, joint, [0, -LEG.lower - 0.12, 0.08])),
  );

  const { head, eyes, antenna } = createHead(shell, ink, cherry);
  const laptop = createLaptop(shell, cherry);
  torso.add(
    createBox([1.08, 1.02, 0.78], 0.28, shell, [0, 0.5, 0]),
    createPart(new CylinderGeometry(0.2, 0.24, 0.2, 20), ink, [0, 1.05, 0]),
    createPart(new OctahedronGeometry(0.17), cherry, [0, 0.58, 0.36]),
    head,
    laptop,
    ...arms.map((arm) => arm.root),
  );
  root.add(torso, ...legs.map((leg) => leg.root));

  const pose: RobotPose = { ...robotPoses.resting };
  const joints = Object.keys(pose) as (keyof RobotPose)[];

  /** 0 diam, 1 bergerak penuh. */
  let move = 0;
  let wasBlinking = false;
  /** Sikap akhirnya sudah dipasang tepat dan sudah digambar. */
  let isAtRest = false;

  /** Mengembalikan false kalau tidak ada yang berubah, jadi tidak perlu digambar ulang. */
  const update = ({ time, delta, mode, isStill }: RobotFrame): boolean => {
    // Saat santai robot diam dan hanya berkedip, supaya tidak menyaingi isi halaman.
    const isResting = mode === "resting" || mode === "portrait";
    const isBlinking = !isStill && time % (isResting ? 5.2 : 3.6) < 0.13;
    const isSettled =
      move < 0.001 &&
      joints.every((joint) => Math.abs(robotPoses[mode][joint] - pose[joint]) < 0.001);
    const canRest = isSettled && (isResting || isStill);
    if (canRest && isAtRest && isBlinking === wasBlinking) return false;
    wasBlinking = isBlinking;
    isAtRest = canRest;
    // Sisa gerakan yang tidak terlihat langsung dihabiskan, supaya robot benar-benar diam.
    const ease = isStill || canRest ? 1 : 1 - Math.exp(-delta * 9);

    joints.forEach((joint) => {
      pose[joint] += (robotPoses[mode][joint] - pose[joint]) * ease;
    });
    move += ((isResting || isStill ? 0 : 1) - move) * ease;

    const breath = Math.sin(time * 2.2) * 0.018 * move;
    const typing = pose.laptop * move;
    const waving = mode === "greeting" ? Math.sin(time * 9) * 0.32 * move : 0;
    const blink = isBlinking ? 0.1 : 1;

    root.rotation.y = pose.turn;
    torso.rotation.x = pose.lean + breath;
    head.rotation.set(
      pose.headX + breath,
      Math.sin(time * (mode === "busy" ? 3.2 : 0.7)) * 0.14 * move,
      pose.headZ,
    );

    legs.forEach(({ root: hip, bend }, index) => {
      // Saat duduk ujung kakinya bergerak bergantian.
      const swing =
        (pose.hip / robotPoses.resting.hip) * Math.sin(time * 1.7 + index * Math.PI) * 0.08 * move;
      hip.rotation.x = pose.hip;
      // Satu kaki lebih lurus supaya duduknya santai.
      bend.rotation.x = pose.knee * (index ? 0.6 : 1) + swing;
    });

    const [left, right] = arms;
    if (left && right) {
      left.root.rotation.set(pose.leftShoulder, 0, -pose.leftSpread);
      right.root.rotation.set(pose.rightShoulder, 0, pose.rightSpread + waving);
      left.bend.rotation.x = pose.leftElbow + Math.sin(time * 19) * 0.16 * typing;
      right.bend.rotation.x = pose.rightElbow + Math.sin(time * 19 + 2) * 0.16 * typing;
    }

    eyes.forEach((eye) => {
      eye.scale.y = Math.max(0.1, pose.eyes * blink);
      eye.position.x = Math.sign(eye.position.x) * 0.27 + Math.sin(time * 6) * 0.05 * typing;
    });
    antenna.rotation.y += delta * (mode === "busy" ? 7 : 0.8) * move;
    laptop.visible = pose.laptop > 0.03;
    laptop.scale.setScalar(Math.max(0.01, pose.laptop));
    return true;
  };

  return { root, update, dispose: () => disposeTree(root) };
}
