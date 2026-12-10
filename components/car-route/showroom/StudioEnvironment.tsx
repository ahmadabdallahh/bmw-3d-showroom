"use client";

import { useEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Procedural studio reflections without any HDRI network request. */
export default function StudioEnvironment() {
  const gl = useThree((state) => state.gl);

  // Why: attach declaratively instead of mutating the scene from useThree.
  const target = useMemo(() => {
    const generator = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const result = generator.fromScene(room, 0.04);
    room.dispose();
    generator.dispose();
    return result;
  }, [gl]);

  useEffect(() => () => target.dispose(), [target]);

  return <primitive object={target.texture} attach="environment" />;
}
