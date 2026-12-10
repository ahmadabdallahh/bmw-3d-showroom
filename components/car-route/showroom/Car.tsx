"use client";

import { useEffect, useLayoutEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

import {
  DRACO_PATH,
  MODEL_PATH,
  TARGET_MODEL_LENGTH,
} from "@/components/showroom/config";
import {
  applyPaint,
  disposeScene,
  prepareMaterials,
  setHeadlightGlow,
  setRimHighlight,
} from "@/components/showroom/materials";

/** One GLB clone per canvas, normalised onto a y=0 floor. */
export default function Car({ paintHex }: { paintHex: string }) {
  const gltf = useGLTF(MODEL_PATH, DRACO_PATH);

  const car = useMemo(() => {
    // Why: clone so the hero and story canvases own independent node trees.
    const scene = gltf.scene.clone(true);
    prepareMaterials(scene);

    const bounds = new THREE.Box3().setFromObject(scene);
    const size = bounds.getSize(new THREE.Vector3());
    const longest = Math.max(size.x, size.z);
    scene.scale.setScalar(longest > 0 ? TARGET_MODEL_LENGTH / longest : 1);

    bounds.setFromObject(scene);
    const centre = bounds.getCenter(new THREE.Vector3());
    scene.position.x -= centre.x;
    scene.position.z -= centre.z;
    scene.position.y -= bounds.min.y;

    scene.traverse((object) => {
      const mesh = object as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
    });
    return scene;
  }, [gltf.scene]);

  useLayoutEffect(() => {
    applyPaint(car, paintHex);
  }, [car, paintHex]);

  useEffect(() => {
    setHeadlightGlow(car, true);
    setRimHighlight(car, true);
  }, [car]);

  useEffect(
    () => () => {
      disposeScene(car);
      // Why: each canvas owns its clone; clearing the cache avoids stale GPU state.
      useGLTF.clear(MODEL_PATH);
    },
    [car],
  );

  return <primitive object={car} />;
}
