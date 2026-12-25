import { CanvasTexture, Mesh, MeshBasicMaterial, ShapeGeometry, SRGBColorSpace } from "three";
import type { ObjectContext } from "../types";
import { getFontFamily } from "./painter";
import type { Painter } from "./painter";
import { createPainter } from "./painter";
import { roundedRect } from "./shapes";
import type { Position } from "./shapes";

interface ScreenOptions {
  width: number;
  height: number;
  radius: number;
  /** Piksel tekstur per satuan 3D. */
  resolution: number;
  position?: Position;
  /** Ukuran gambar adalah ukuran 3D dikali 100. */
  paint: (painter: Painter, width: number, height: number) => void;
}

/**
 * Membuat permukaan bergambar. Tulisannya digambar ulang setelah huruf selesai dimuat,
 * karena canvas tidak memperbarui huruf dengan sendirinya.
 */
export function createScreenFactory({ requestRender, locale }: ObjectContext) {
  const redraws: (() => void)[] = [];
  let isDisposed = false;

  const createScreen = (options: ScreenOptions): Mesh => {
    const { width, height, radius, resolution, position = [0, 0, 0], paint } = options;
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(width * resolution);
    canvas.height = Math.round(height * resolution);
    const texture = new CanvasTexture(canvas);
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;

    const redraw = () => {
      const context = canvas.getContext("2d");
      if (!context) return;
      const scale = resolution / 100;
      context.setTransform(scale, 0, 0, scale, 0, 0);
      context.clearRect(0, 0, width * 100, height * 100);
      paint(createPainter(context, locale), width * 100, height * 100);
      texture.needsUpdate = true;
    };
    redraw();
    redraws.push(redraw);

    const geometry = new ShapeGeometry(roundedRect(width, height, radius), 10);
    const uv = geometry.getAttribute("uv");
    for (let index = 0; index < uv.count; index++) {
      uv.setXY(index, uv.getX(index) / width + 0.5, uv.getY(index) / height + 0.5);
    }
    const screen = new Mesh(geometry, new MeshBasicMaterial({ map: texture }));
    screen.position.set(...position);
    return screen;
  };

  const family = getFontFamily();
  void Promise.all([500, 600].map((weight) => document.fonts.load(`${weight} 16px ${family}`)))
    .then(() => {
      if (isDisposed) return;
      redraws.forEach((redraw) => redraw());
      requestRender();
    })
    .catch(() => undefined);

  return {
    createScreen,
    dispose: () => {
      isDisposed = true;
    },
  };
}
