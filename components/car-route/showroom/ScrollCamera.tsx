"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { CameraControls } from "@react-three/drei";
import CameraControlsImpl from "camera-controls";
import * as THREE from "three";

import { STORY_STOPS } from "../story";

export interface ScrollCameraProps {
  progressRef: RefObject<number>;
  controlsRef: RefObject<CameraControlsImpl | null>;
  /** Hero canvas allows drag; story canvas is scroll-only. */
  interactive: boolean;
}

export default function ScrollCamera({
  progressRef,
  controlsRef,
  interactive,
}: ScrollCameraProps) {
  const camera = useThree((state) => state.camera);
  const dragging = useRef(false);
  const initialised = useRef(false);

  const positions = useMemo(
    () => STORY_STOPS.map((stop) => new THREE.Vector3(...stop.position)),
    [],
  );
  const targets = useMemo(
    () => STORY_STOPS.map((stop) => new THREE.Vector3(...stop.target)),
    [],
  );

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      (window as Window & { __carRouteCamera?: THREE.Camera }).__carRouteCamera = camera;
    }
  }, [camera]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls || initialised.current) return;
    initialised.current = true;
    void controls.setLookAt(
      positions[0].x,
      positions[0].y,
      positions[0].z,
      targets[0].x,
      targets[0].y,
      targets[0].z,
      false,
    );
  }, [controlsRef, positions, targets]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls) return;
    const progress = THREE.MathUtils.clamp(progressRef.current ?? 0, 0, 1);

    if (progress <= 0.001) {
      if (interactive && !dragging.current && controls.currentAction === 0) {
        controls.azimuthAngle += delta * 0.15;
      }
      return;
    }

    const scaled = progress * (STORY_STOPS.length - 1);
    const index = Math.min(Math.floor(scaled), STORY_STOPS.length - 2);
    const blend = THREE.MathUtils.smoothstep(scaled - index, 0, 1);
    const position = new THREE.Vector3().lerpVectors(
      positions[index],
      positions[index + 1],
      blend,
    );
    const target = new THREE.Vector3().lerpVectors(
      targets[index],
      targets[index + 1],
      blend,
    );

    void controls.setLookAt(
      position.x,
      position.y,
      position.z,
      target.x,
      target.y,
      target.z,
      false,
    );
  });

  const ACTION = CameraControlsImpl.ACTION;

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      smoothTime={0.4}
      minDistance={3.2}
      maxDistance={14}
      minPolarAngle={0.1}
      maxPolarAngle={Math.PI / 2 - 0.02}
      // Why: wheel must never block page scroll. Only hero accepts drag.
      mouseButtons={{
        left: interactive ? ACTION.ROTATE : ACTION.NONE,
        middle: ACTION.NONE,
        right: ACTION.NONE,
        wheel: ACTION.NONE,
      }}
      touches={{
        one: interactive ? ACTION.TOUCH_ROTATE : ACTION.NONE,
        two: ACTION.NONE,
        three: ACTION.NONE,
      }}
      onControlStart={() => {
        dragging.current = true;
      }}
      onControlEnd={() => {
        dragging.current = false;
      }}
    />
  );
}
