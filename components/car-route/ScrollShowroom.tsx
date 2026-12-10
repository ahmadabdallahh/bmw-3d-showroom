"use client";

/**
 * Interactive 3D viewer for /car-route.
 * In hero state (progress ~0), user can drag/orbit/zoom the car with mouse or touch.
 * When scrolling, GSAP ScrollTrigger updates progressRef and drives the camera
 * smoothly between story viewpoints.
 */

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { CameraControls, ContactShadows, useGLTF } from "@react-three/drei";
import type CameraControlsImpl from "camera-controls";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import {
  DEFAULT_PAINT,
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
import { STORY_STOPS } from "./story";

export interface ScrollShowroomProps {
  progressRef: RefObject<number>;
}

function StudioEnvironment() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = 0.95;

    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

function ScrollCamera({ progressRef }: ScrollShowroomProps) {
  const camera = useThree((state) => state.camera);
  const controlsRef = useRef<CameraControlsImpl>(null);
  const isDragging = useRef(false);
  const initialized = useRef(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      (window as Window & { __carRouteCamera?: THREE.Camera }).__carRouteCamera = camera;
    }
  }, [camera]);

  const positions = useMemo(
    () => STORY_STOPS.map((stop) => new THREE.Vector3(...stop.position)),
    [],
  );
  const targets = useMemo(
    () => STORY_STOPS.map((stop) => new THREE.Vector3(...stop.target)),
    [],
  );

  useEffect(() => {
    const controls = controlsRef.current;
    if (controls && !initialized.current) {
      initialized.current = true;
      void controls.setLookAt(
        positions[0].x,
        positions[0].y,
        positions[0].z,
        targets[0].x,
        targets[0].y,
        targets[0].z,
        false,
      );
    }
  }, [positions, targets]);

  useFrame((_, delta) => {
    const progress = THREE.MathUtils.clamp(progressRef.current ?? 0, 0, 1);
    const controls = controlsRef.current;

    if (!controls) return;

    if (progress <= 0.001) {
      if (!isDragging.current && controls.currentAction === 0) {
        controls.azimuthAngle += delta * 0.15;
      }
      return;
    }

    const scaled = progress * (STORY_STOPS.length - 1);
    const index = Math.min(Math.floor(scaled), STORY_STOPS.length - 2);
    const t = scaled - index;
    const blend = THREE.MathUtils.smoothstep(t, 0, 1);

    const currentPos = new THREE.Vector3().lerpVectors(positions[index], positions[index + 1], blend);
    const currentTarget = new THREE.Vector3().lerpVectors(targets[index], targets[index + 1], blend);

    void controls.setLookAt(
      currentPos.x,
      currentPos.y,
      currentPos.z,
      currentTarget.x,
      currentTarget.y,
      currentTarget.z,
      false,
    );
  });

  return (
    <CameraControls
      ref={controlsRef}
      makeDefault
      smoothTime={0.4}
      minDistance={3.2}
      maxDistance={14}
      minPolarAngle={0.1}
      maxPolarAngle={Math.PI / 2 - 0.02}
      onControlStart={() => {
        isDragging.current = true;
      }}
      onControlEnd={() => {
        isDragging.current = false;
      }}
    />
  );
}

function Car() {
  const gltf = useGLTF(MODEL_PATH, DRACO_PATH);

  const car = useMemo(() => {
    // Clone scene so multiple Canvas instances (Hero preview + Pinned story)
    // each receive their own independent Three.js node hierarchy.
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
    applyPaint(car, DEFAULT_PAINT.hex);
  }, [car]);

  useEffect(() => {
    setHeadlightGlow(car, true);
    setRimHighlight(car, true);
  }, [car]);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      (window as Window & { __carRouteScene?: THREE.Object3D }).__carRouteScene = car;
    }
  }, [car]);

  useEffect(
    () => () => {
      disposeScene(car);
      useGLTF.clear(MODEL_PATH);
    },
    [car],
  );

  return <primitive object={car} />;
}

export default function ScrollShowroom({ progressRef }: ScrollShowroomProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{
        fov: 38,
        near: 0.1,
        far: 120,
        position: STORY_STOPS[0].position,
      }}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <color attach="background" args={["#e6f0fb"]} />
      <fog attach="fog" args={["#e6f0fb", 18, 46]} />

      <StudioEnvironment />
      <ScrollCamera progressRef={progressRef} />

      <ambientLight intensity={0.45} />
      <directionalLight
        castShadow
        position={[5.5, 8, 4.5]}
        intensity={2.8}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-5, 3, -5]} intensity={1.2} color="#c9dcff" />

      <Suspense fallback={null}>
        <Car />
      </Suspense>

      <mesh receiveShadow rotation-x={-Math.PI / 2} position-y={-0.002}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#dbe8f7"
          roughness={0.88}
          metalness={0.05}
          envMapIntensity={0.5}
        />
      </mesh>
      <ContactShadows
        frames={1}
        position={[0, 0.004, 0]}
        scale={11}
        opacity={0.4}
        blur={2.5}
        far={2.4}
        resolution={512}
        color="#0a1e33"
      />
    </Canvas>
  );
}
