import { InstancedMesh, Mesh, MeshBasicMaterial } from "three";
import type { Object3D } from "three";

/** Membuang geometri, bahan, dan tekstur semua mesh. Bahan yang dipakai bersama aman dibuang berulang. */
export function disposeTree(root: Object3D): void {
  root.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    node.geometry.dispose();
    const materials = Array.isArray(node.material) ? node.material : [node.material];
    materials.forEach((material) => {
      if (material instanceof MeshBasicMaterial) material.map?.dispose();
      material.dispose();
    });
    if (node instanceof InstancedMesh) node.dispose();
  });
}
