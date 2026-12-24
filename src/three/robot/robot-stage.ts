import { DirectionalLight, PerspectiveCamera, Scene, WebGLRenderer } from "three";
import { createEnvironment } from "../engine/environment";
import { createRobot } from "./robot";
import type { RobotMode } from "./robot-poses";

/** Robotnya kecil dan selalu tampil, jadi cukup 30 gambar per detik supaya hemat baterai. */
const FRAME_INTERVAL = 1000 / 30;

export interface RobotStage {
  setMode: (mode: RobotMode) => void;
  dispose: () => void;
}

/** `onReady` dipanggil setelah gambar pertama tampil. */
export function createRobotStage(canvas: HTMLCanvasElement, onReady: () => void): RobotStage {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const scene = new Scene();
  let environment: ReturnType<typeof createEnvironment> | null = null;
  const light = new DirectionalLight(0xffffff, 2.4);
  light.position.set(-3, 6, 8);

  const camera = new PerspectiveCamera(20, 1, 0.1, 40);
  // Kanvas persegi berarti tombol bulat di ponsel, jadi hanya kepala robot yang dibingkai.
  let isPortrait = false;
  const frameCamera = () => {
    if (isPortrait) {
      camera.position.set(0, 3, 6.9);
      camera.lookAt(0, 2.87, 0);
    } else {
      camera.position.set(1.4, 3.7, 11.6);
      camera.lookAt(0, 1.86, 0);
    }
  };

  const robot = createRobot();
  scene.add(light, robot.root);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const startedAt = performance.now();
  let mode: RobotMode = "resting";
  let lastFrameAt = startedAt;
  let animationFrame = 0;
  let isVisible = false;
  let isReady = false;
  let isDisposed = false;

  const render = (now: number, isForced = false) => {
    const delta = Math.min(0.1, (now - lastFrameAt) / 1000);
    lastFrameAt = now;
    const hasChanged = robot.update({
      time: (now - startedAt) / 1000,
      delta,
      mode: isPortrait ? "portrait" : mode,
      isStill: reducedMotion.matches,
    });
    if (hasChanged || isForced) renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    if (reducedMotion.matches) {
      render(now);
      return;
    }
    if (now - lastFrameAt >= FRAME_INTERVAL - 2) render(now);
    if (isVisible) animationFrame = requestAnimationFrame(loop);
  };

  const start = () => {
    cancelAnimationFrame(animationFrame);
    if (isVisible && isReady) animationFrame = requestAnimationFrame(loop);
  };

  const resizeObserver = new ResizeObserver(() => {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    isPortrait = width === height;
    frameCamera();
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    if (isReady) render(performance.now(), true);
  });
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? false;
    start();
  });

  // Persiapan dipecah dan shader disusun di latar, supaya halaman tidak tersendat saat robot datang.
  const prepareTimer = setTimeout(() => {
    environment = createEnvironment(renderer);
    scene.environment = environment.texture;
    const markReady = () => {
      if (isDisposed) return;
      isReady = true;
      render(performance.now(), true);
      onReady();
      start();
    };
    // Kalau penyusunan di latar gagal, shader disusun saat gambar pertama.
    renderer.compileAsync(scene, camera).then(markReady, markReady);
  });

  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);
  reducedMotion.addEventListener("change", start);

  return {
    setMode: (nextMode) => {
      mode = nextMode;
      start();
    },
    dispose: () => {
      isDisposed = true;
      clearTimeout(prepareTimer);
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener("change", start);
      robot.dispose();
      environment?.dispose();
      renderer.dispose();
    },
  };
}
