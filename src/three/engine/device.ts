import { Group } from "three";
import type { Object3D } from "three";
import type { Frame, HeroObject } from "../types";
import { disposeTree } from "./dispose-tree";

interface DeviceOptions {
  parts: Object3D[];
  scale: number;
  offset: readonly [x: number, y: number];
  /** Gerakan bagian di dalam benda. `reveal` naik dari 0 ke 1 saat benda masuk. */
  move?: (frame: Frame, reveal: number) => void;
  dispose?: () => void;
}

/** Gerakan masuk dan mengambang yang sama untuk semua benda selain logo. */
export function createDevice({ parts, scale, offset, move, dispose }: DeviceOptions): HeroObject {
  const root = new Group();
  root.add(...parts);
  root.visible = false;
  let reveal = 0;

  return {
    root,
    update: (frame) => {
      reveal += (1 - reveal) * (frame.isStill ? 1 : 1 - Math.exp(-frame.delta * 5.5));
      root.visible = reveal > 0.015;
      if (!root.visible) return;
      root.position.set(
        offset[0],
        offset[1] + Math.sin(frame.time * 1.2) * 0.04,
        -1.5 + reveal * 2.35,
      );
      root.rotation.set(
        0.3 - (1 - reveal) * 0.9,
        -0.12 + (1 - reveal) * 1.1 + frame.pointerX * 0.12,
        -0.02,
      );
      root.scale.setScalar(reveal * scale);
      move?.(frame, reveal);
    },
    dispose: () => {
      dispose?.();
      disposeTree(root);
    },
  };
}
