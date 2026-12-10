/**
 * Safe, name-based material helpers for the loaded GLB.
 *
 * The source model (bmw_m4csl.glb) contains `Car_Paint`, `Car_Paint_.001`,
 * `lightt`, `Car_chrome`, and other named materials. Every helper below is a
 * no-op when a name is absent, so a replacement GLB can never crash the viewer.
 */

import * as THREE from "three";

/**
 * `useGLTF` caches its scene. Clone materials once before mutating them so the
 * cached asset is never left in a half-tinted state between mounts.
 */
const clonedMaterials = new WeakSet<THREE.Material>();

function cloneOnce(material: THREE.Material): THREE.Material {
  if (clonedMaterials.has(material)) return material;
  const copy = material.clone();
  clonedMaterials.add(copy);
  return copy;
}

/** Clone every material on the scene, including multi-material meshes. */
export function prepareMaterials(root: THREE.Object3D): void {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(cloneOnce)
      : cloneOnce(mesh.material);
  });
}

/** Apply an update to every material whose name matches the predicate. */
export function forEachNamedMaterial(
  root: THREE.Object3D,
  matches: (name: string) => boolean,
  update: (material: THREE.Material) => void,
): void {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh || !mesh.material) return;
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials) {
      if (material && matches(material.name ?? "")) update(material);
    }
  });
}

const PAINT_NAME = /car[\s_-]*paint/i;

/** Tint body paint. Covers both `Car_Paint` and `Car_Paint_.001` when present. */
export function applyPaint(root: THREE.Object3D, hex: string): void {
  const color = new THREE.Color(hex);
  forEachNamedMaterial(
    root,
    (name) => PAINT_NAME.test(name),
    (material) => {
      const painted = material as THREE.MeshStandardMaterial;
      if (painted.color) painted.color.copy(color);

      // Physical paint in this GLB already carries clearcoat. Keep the
      // authored metalness/roughness so the finish still reads as metallic.
      const physical = material as THREE.MeshPhysicalMaterial;
      if (physical.isMeshPhysicalMaterial && physical.clearcoat !== undefined) {
        physical.clearcoat = Math.max(physical.clearcoat, 0.6);
        physical.clearcoatRoughness = Math.min(physical.clearcoatRoughness ?? 0.2, 0.18);
      }
      material.needsUpdate = true;
    },
  );
}

/**
 * Subtle headlight glow. `lightt` already has an emissive map in this GLB;
 * lowering the intensity keeps it readable without blowing out the grille.
 */
export function setHeadlightGlow(root: THREE.Object3D, enabled: boolean): void {
  forEachNamedMaterial(
    root,
    (name) => /^(lightt|headlight)/i.test(name),
    (material) => {
      const lit = material as THREE.MeshStandardMaterial;
      if (!lit.emissive) return;
      lit.emissive.set(enabled ? "#cfe4ff" : "#000000");
      lit.emissiveIntensity = enabled ? 0.85 : 0;
      material.needsUpdate = true;
    },
  );
}

/** Optional rim/chrome accent hook. Safe when no chrome named material exists. */
export function setRimHighlight(root: THREE.Object3D, enabled: boolean): void {
  forEachNamedMaterial(
    root,
    (name) => /chrome|steel/i.test(name),
    (material) => {
      const metal = material as THREE.MeshStandardMaterial;
      if (!metal.color) return;
      if (enabled) metal.envMapIntensity = Math.max(metal.envMapIntensity ?? 1, 1.6);
      else metal.envMapIntensity = 1;
      material.needsUpdate = true;
    },
  );
}

/**
 * Release GPU resources owned by the model. R3F disposes the renderer on
 * Canvas unmount; this covers geometry, materials and their textures.
 */
export function disposeScene(root: THREE.Object3D): void {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    mesh.geometry?.dispose();
    const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    for (const material of materials) {
      if (!material) continue;
      for (const value of Object.values(material)) {
        const texture = value as THREE.Texture | null;
        if (texture && typeof texture === "object" && (texture as THREE.Texture).isTexture) {
          texture.dispose();
        }
      }
      material.dispose();
    }
  });
}
