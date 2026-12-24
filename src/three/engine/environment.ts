import {
  BackSide,
  BoxGeometry,
  Color,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
} from "three";
import type { WebGLRenderer, WebGLRenderTarget } from "three";
import { disposeTree } from "./dispose-tree";

/** Posisi x, y, z, lalu lebar, tinggi, dan terang tiap panel cahaya. */
const panels = [
  [-6, 7, 5, 7, 2.2, 9],
  [8, 2, 4, 1.2, 9, 7],
  [-8, -3, 3, 1, 8, 3],
  [2, 9, -2, 9, 1.4, 6],
  [0, -9, 4, 8, 1, 1.6],
] as const;

/** Studio dengan panel cahaya yang hanya terlihat sebagai pantulan di permukaan benda. */
export function createEnvironment(renderer: WebGLRenderer): WebGLRenderTarget {
  const studio = new Scene();
  studio.add(
    new Mesh(
      new BoxGeometry(20, 20, 20),
      new MeshBasicMaterial({ color: 0x55555a, side: BackSide }),
    ),
  );

  for (const [x, y, z, width, height, brightness] of panels) {
    const panel = new Mesh(
      new PlaneGeometry(width, height),
      new MeshBasicMaterial({
        color: new Color(brightness, brightness, brightness),
        side: DoubleSide,
      }),
    );
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  }

  const generator = new PMREMGenerator(renderer);
  const target = generator.fromScene(studio, 0.03);
  generator.dispose();
  disposeTree(studio);
  return target;
}
