import { type Material, Mesh, type Object3D } from "three";

function disposeMaterial(material: Material) {
  if ("map" in material) {
    const texture = material.map as { dispose: () => void } | null;

    texture?.dispose();
  }

  material.dispose();
}

/** Frees everything the meshes inside of an object keep on the graphics card. */
export function disposeMeshes(object: Object3D) {
  object.traverse((child) => {
    if (child instanceof Mesh) {
      child.geometry.dispose();
      [child.material].flat().forEach(disposeMaterial);
    }
  });
}
