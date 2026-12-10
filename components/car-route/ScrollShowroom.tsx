"use client";

/**
 * Client-only 3D stage for /car-route. Two instances share paint but have
 * distinct control scopes: hero allows drag, story follows scroll.
 * Wheel is disabled on both so page scrolling always wins.
 */

import { Suspense, useRef, type RefObject } from "react";
import { Canvas } from "@react-three/fiber";
import { ContactShadows } from "@react-three/drei";
import type CameraControlsImpl from "camera-controls";

import { DEFAULT_PAINT } from "@/components/showroom/config";
import Car from "./showroom/Car";
import ScrollCamera from "./showroom/ScrollCamera";
import StudioEnvironment from "./showroom/StudioEnvironment";
import { STORY_STOPS } from "./story";

export interface ScrollShowroomProps {
  progressRef: RefObject<number>;
  paintHex?: string;
  interactive?: boolean;
}

export default function ScrollShowroom({
  progressRef,
  paintHex = DEFAULT_PAINT.hex,
  interactive = false,
}: ScrollShowroomProps) {
  const controlsRef = useRef<CameraControlsImpl>(null);

  return (
    <div className="relative h-full w-full" style={{ touchAction: "pan-y" }}>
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
        style={{ touchAction: "pan-y" }}
      >
        <color attach="background" args={["#e6f0fb"]} />
        <fog attach="fog" args={["#e6f0fb", 18, 46]} />

        <StudioEnvironment />
        <ScrollCamera
          progressRef={progressRef}
          controlsRef={controlsRef}
          interactive={interactive}
        />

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
          <Car paintHex={paintHex} />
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
    </div>
  );
}
