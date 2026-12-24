import { DirectionalLight, PointLight } from "three";

export function createLights() {
  const key = new DirectionalLight(0xffffff, 2.6);
  key.position.set(-5, 8, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.radius = 5;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.02;
  Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 30 });

  const near = new PointLight(0xffffff, 55, 0, 2);
  const rim = new PointLight(0xff5a48, 10, 0, 2);

  return { key, near, rim };
}
