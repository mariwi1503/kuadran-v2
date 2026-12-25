import {
  Group,
  Mesh,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShadowMaterial,
  Vector2,
  WebGLRenderer,
} from "three";
import type { Locale } from "@/lib/locale";
import type { CreateHeroObject, Placement } from "../types";
import { disposeTree } from "./dispose-tree";
import { createEnvironment } from "./environment";
import { createLights } from "./lights";

/** Sama dengan --breakpoint-tablet dan --breakpoint-desktop di globals.css. */
const TABLET_MIN = 701;
const DESKTOP_MIN = 1101;

const CAMERA_DISTANCE = 13;
const INTRO_SECONDS = 1.7;
const STILL_TIME = 1.4;

/** Di desktop benda digeser ke kanan supaya tidak menutupi judul. */
const besideTitle: Placement = {
  rotation: [-0.5, 0.36, 0.06],
  pointer: [0.16, 0.24],
  sway: [0.03, 0.05],
  backdropZ: -2.1,
  position: ({ width, isDesktop }) =>
    isDesktop ? [Math.min(3.3, width * 0.243), -0.08] : [0, 0.1],
};

interface StageOptions {
  canvas: HTMLCanvasElement;
  /** Elemen tempat gerakan kursor dibaca. Lebih luas dari kanvas. */
  pointerArea: HTMLElement;
  createObject: CreateHeroObject;
  locale: Locale;
  onPick: (index: number) => void;
}

export interface Stage {
  setActive: (index: number) => void;
  dispose: () => void;
}

export function createStage({
  canvas,
  pointerArea,
  createObject,
  locale,
  onPick,
}: StageOptions): Stage {
  const container = canvas.parentElement ?? canvas;
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(27, 1, 0.1, 60);
  const environment = createEnvironment(renderer);
  scene.environment = environment.texture;

  const { key, near, rim } = createLights();
  scene.add(key, key.target, near, rim);

  const rig = new Group();
  const backdrop = new Mesh(
    new PlaneGeometry(40, 40),
    new ShadowMaterial({ color: 0x1c1c26, opacity: 0.34 }),
  );
  backdrop.receiveShadow = true;
  rig.add(backdrop);
  scene.add(rig);

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, smoothX: 0, smoothY: 0 };
  const pointerPosition = new Vector2();
  const raycaster = new Raycaster();
  const startedAt = performance.now();
  let lastFrameAt = startedAt;
  let animationFrame = 0;
  let wakeTimer: ReturnType<typeof setTimeout> | undefined;
  let isRunning = false;
  let isVisible = true;

  const render = (seconds: number, delta: number) => {
    const isStill = reducedMotion.matches;
    const ease = isStill ? 1 : 1 - Math.exp(-delta * 6);
    const time = isStill ? STILL_TIME : seconds;
    const intro = isStill ? 1 : 1 - Math.pow(1 - Math.min(1, seconds / INTRO_SECONDS), 4);

    pointer.smoothX += (pointer.x - pointer.smoothX) * ease * 0.6;
    pointer.smoothY += (pointer.y - pointer.smoothY) * ease * 0.6;
    rig.rotation.set(
      rotation[0] + pointer.smoothY * placement.pointer[0] + Math.sin(time * 0.5) * sway[0],
      rotation[1] + pointer.smoothX * placement.pointer[1] + Math.sin(time * 0.37) * sway[1],
      rotation[2],
    );
    const tilt = rig.rotation.x;
    object.update({ time, ease, intro, delta, pointerX: pointer.smoothX, tilt, isStill });
    renderer.render(scene, camera);
  };

  const loop = (now: number) => {
    const delta = Math.min(0.05, (now - lastFrameAt) / 1000);
    lastFrameAt = now;
    render((now - startedAt) / 1000, delta);
    isRunning = isVisible && !reducedMotion.matches;
    if (isRunning) animationFrame = requestAnimationFrame(loop);
  };

  const start = () => {
    cancelAnimationFrame(animationFrame);
    isRunning = true;
    lastFrameAt = performance.now();
    animationFrame = requestAnimationFrame(loop);
  };

  // Saat gerakan dikurangi, putaran sudah berhenti dan perlu satu gambar baru.
  const requestRender = () => {
    clearTimeout(wakeTimer);
    if (!isRunning) wakeTimer = setTimeout(start, 40);
  };

  const object = createObject({ requestRender, locale });
  const { placement = besideTitle } = object;
  const { rotation, sway } = placement;
  backdrop.position.z = placement.backdropZ;
  rig.add(object.root);

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = container;
    if (!width || !height) return;

    const isDesktop = window.innerWidth >= DESKTOP_MIN;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;

    const viewHeight = 2 * CAMERA_DISTANCE * Math.tan((camera.fov * Math.PI) / 360);
    const isTablet = !isDesktop && window.innerWidth >= TABLET_MIN;
    const fitWidth = isTablet ? 5.9 : 5.6;
    camera.position.z = isDesktop
      ? 12.7 * Math.max(1, 1.8 / camera.aspect)
      : Math.max(12, CAMERA_DISTANCE * (fitWidth / (viewHeight * camera.aspect)));
    camera.updateProjectionMatrix();

    const visibleHeight = (viewHeight * camera.position.z) / CAMERA_DISTANCE;
    const viewport = { width: visibleHeight * camera.aspect, isDesktop, isTablet };
    rig.position.set(...placement.position(viewport), 0);
    object.resize?.(viewport);
    near.position.set(rig.position.x - 1.6 + pointer.smoothX, rig.position.y + 2.2, 2.6);
    rim.position.set(rig.position.x - 2.6, rig.position.y - 3, 1.2);
    render((performance.now() - startedAt) / 1000, 0);
  };

  const handlePointer = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    pointerPosition.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      1 - ((event.clientY - bounds.top) / bounds.height) * 2,
    );
    pointer.x = pointerPosition.x;
    pointer.y = -pointerPosition.y;

    if (event.target !== canvas || !object.pick) return;
    raycaster.setFromCamera(pointerPosition, camera);
    const picked = object.pick(raycaster);
    if (picked !== null) onPick(picked);
  };

  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry?.isIntersecting ?? false;
    if (isVisible) start();
  });

  pointerArea.addEventListener("pointermove", handlePointer);
  pointerArea.addEventListener("pointerdown", handlePointer);
  reducedMotion.addEventListener("change", start);
  resizeObserver.observe(container);
  visibilityObserver.observe(container);
  resize();
  start();

  return {
    setActive: (index) => {
      object.setActive?.(index);
      requestRender();
    },
    dispose: () => {
      cancelAnimationFrame(animationFrame);
      clearTimeout(wakeTimer);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener("change", start);
      pointerArea.removeEventListener("pointermove", handlePointer);
      pointerArea.removeEventListener("pointerdown", handlePointer);
      object.dispose();
      disposeTree(backdrop);
      key.shadow.dispose();
      environment.dispose();
      renderer.dispose();
    },
  };
}
