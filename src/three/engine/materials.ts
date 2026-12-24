import { MeshBasicMaterial, MeshPhysicalMaterial } from "three";

export function createLogoMaterials() {
  const dark = new MeshPhysicalMaterial({
    color: 0x1b1b1e,
    roughness: 0.3,
    metalness: 0.6,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.5,
  });
  const red = new MeshPhysicalMaterial({
    color: 0xec0d08,
    roughness: 0.28,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    envMapIntensity: 1.1,
  });
  const glow = new MeshBasicMaterial({ color: 0xff2a1c });
  const pale = new MeshBasicMaterial({ color: 0xffd9d4 });

  return { dark, red, glow, pale };
}

export type LogoMaterials = ReturnType<typeof createLogoMaterials>;

/** Bahan untuk benda layanan: badan terang, badan gelap, dan aksen merah. */
export function createDeviceMaterials() {
  return {
    shell: new MeshPhysicalMaterial({
      color: 0xe9e9ee,
      roughness: 0.32,
      metalness: 0.25,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
      envMapIntensity: 0.55,
    }),
    ink: new MeshPhysicalMaterial({
      color: 0x1b1b1e,
      roughness: 0.3,
      metalness: 0.5,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.2,
    }),
    cherry: new MeshPhysicalMaterial({
      color: 0xe00c08,
      roughness: 0.3,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 0.9,
    }),
  };
}
