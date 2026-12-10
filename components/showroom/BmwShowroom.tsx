"use client";

/**
 * Client-only 3D viewer. Imported through next/dynamic with ssr:false so no
 * WebGL or `window` access ever happens on the server.
 */

import { Suspense, useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { CameraControls, ContactShadows, useGLTF } from "@react-three/drei";
import type CameraControlsImpl from "camera-controls";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

import {
  CAMERA_PRESETS,
  DRACO_PATH,
  HERO_PRESET,
  MODEL_PATH,
  TARGET_MODEL_LENGTH,
  type ViewId,
} from "./config";
import {
  applyPaint,
  disposeScene,
  prepareMaterials,
  setHeadlightGlow,
  setRimHighlight,
} from "./materials";

export interface BmwShowroomProps {
  view: ViewId;
  /** Incremented on every preset click so the same view can be replayed. */
  viewNonce: number;
  paintHex: string;
  autoRotate: boolean;
  onProgress: (progress: number) => void;
  onReady: () => void;
}

/** Procedural studio reflections. No HDRI fetch, no network dependency. */
function StudioEnvironment() {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const room = new RoomEnvironment();
    const target = pmrem.fromScene(room, 0.04);
    scene.environment = target.texture;
    scene.environmentIntensity = 1.05;

    return () => {
      scene.environment = null;
      target.dispose();
      room.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);

  return null;
}

/**
 * Feeds real byte progress back to the DOM overlay. We listen to Three's
 * loading manager directly instead of drei's useProgress store: that store is
 * written during the model component's render, which React flags as a
 * cross-component update.
 */
function ProgressBridge({ onProgress }: { onProgress: (value: number) => void }) {
  useEffect(() => {
    const manager = THREE.DefaultLoadingManager;
    const previousStart = manager.onStart;
    const previousProgress = manager.onProgress;
    const previousLoad = manager.onLoad;

    manager.onStart = (url, loaded, total) => {
      onProgress(total > 0 ? (loaded / total) * 100 : 0);
      previousStart?.(url, loaded, total);
    };
    manager.onProgress = (url, loaded, total) => {
      // Hold at 99 until the manager reports a completed load.
      onProgress(total > 0 ? Math.min(99, (loaded / total) * 100) : 99);
      previousProgress?.(url, loaded, total);
    };
    manager.onLoad = () => {
      onProgress(100);
      previousLoad?.();
    };

    return () => {
      manager.onStart = previousStart;
      manager.onProgress = previousProgress;
      manager.onLoad = previousLoad;
    };
  }, [onProgress]);

  return null;
}

/** Eases camera position and target together when a preset is selected. */
function CameraRig({
  view,
  viewNonce,
  autoRotate,
}: Pick<BmwShowroomProps, "view" | "viewNonce" | "autoRotate">) {
  const controls = useRef<CameraControlsImpl>(null);
  const isDragging = useRef(false);

  useEffect(() => {
    const preset =
      view === "reset"
        ? HERO_PRESET
        : (CAMERA_PRESETS.find((item) => item.id === view) ?? HERO_PRESET);

    void controls.current?.setLookAt(
      ...preset.position,
      ...preset.target,
      true, // smooth transition
    );
  }, [view, viewNonce]);

  useFrame((_, delta) => {
    const rig = controls.current;
    if (!rig || !autoRotate || isDragging.current) return;
    // Do not fight an in-flight preset transition or a user gesture.
    if (rig.currentAction !== 0) return;
    rig.rotate(-delta * 0.08, 0, false);
  });

  return (
    <CameraControls
      ref={controls}
      makeDefault
      smoothTime={0.7}
      minDistance={3.4}
      maxDistance={14}
      minPolarAngle={0.2}
      maxPolarAngle={Math.PI / 2 - 0.04}
      truckSpeed={0.4}
      onControlStart={() => {
        isDragging.current = true;
      }}
      onControlEnd={() => {
        isDragging.current = false;
      }}
    />
  );
}

/** Load, normalise, and ground the GLB. All part-name targeting is defensive. */
function CarModel({
  paintHex,
  onReady,
}: Pick<BmwShowroomProps, "paintHex" | "onReady">) {
  // A string second argument points DRACOLoader at local decoders. The model
  // has no Draco extension today, so the decoder is never actually requested.
  const gltf = useGLTF(MODEL_PATH, DRACO_PATH);

  const car = useMemo(() => {
    const scene = gltf.scene;
    prepareMaterials(scene);

    // Auto-centre and auto-scale onto a y=0 studio floor.
    const bounds = new THREE.Box3().setFromObject(scene);
    const size = bounds.getSize(new THREE.Vector3());
    const longestSide = Math.max(size.x, size.z);
    const scale = Number.isFinite(longestSide) && longestSide > 0
      ? TARGET_MODEL_LENGTH / longestSide
      : 1;
    scene.scale.setScalar(scale);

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

  useEffect(() => {
    onReady();
  }, [car, onReady]);

  // Dev-only inspection hook. See README for the console snippet that lists
  // every mesh and material name in the loaded GLB.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      (window as Window & { __bmwScene?: THREE.Object3D }).__bmwScene = car;
    }
  }, [car]);

  useEffect(
    () => () => {
      // R3F owns the renderer. Here we release model-owned GPU resources and
      // drop the cached GLTF so a remount always starts from a clean scene.
      disposeScene(car);
      useGLTF.clear(MODEL_PATH);
    },
    [car],
  );

  return <primitive object={car} />;
}

export default function BmwShowroom({
  view,
  viewNonce,
  paintHex,
  autoRotate,
  onProgress,
  onReady,
}: BmwShowroomProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{
        fov: 38,
        near: 0.1,
        far: 120,
        position: HERO_PRESET.position,
      }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <color attach="background" args={["#0b0d10"]} />
      <fog attach="fog" args={["#0b0d10", 18, 46]} />

      <StudioEnvironment />
      <ProgressBridge onProgress={onProgress} />

      <ambientLight intensity={0.28} />
      <directionalLight
        castShadow
        position={[5.5, 8, 4.5]}
        intensity={3.2}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0004}
      />
      <directionalLight position={[-5, 3, -5]} intensity={1.5} color="#a9c7ff" />
      <directionalLight position={[2, 2.5, -6]} intensity={0.85} />

      <Suspense fallback={null}>
        <CarModel paintHex={paintHex} onReady={onReady} />
      </Suspense>

      <mesh receiveShadow rotation-x={-Math.PI / 2} position-y={-0.002}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#0b0d10"
          roughness={1}
          metalness={0}
          envMapIntensity={0.08}
        />
      </mesh>
      <ContactShadows
        position={[0, 0.004, 0]}
        scale={12}
        opacity={0.6}
        blur={2.6}
        far={2.4}
        resolution={512}
        color="#000000"
      />

      <CameraRig view={view} viewNonce={viewNonce} autoRotate={autoRotate} />
    </Canvas>
  );
}
