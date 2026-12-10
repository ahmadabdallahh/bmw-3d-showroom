/**
 * Static configuration for the BMW showroom.
 * Kept free of Three.js and React imports so both the server-rendered shell
 * and the client-only viewer can read it without pulling in WebGL.
 */

export const MODEL_PATH = "/models/bmw.glb";

/** Local Draco decoders. Used only if a future GLB actually declares KHR_draco_mesh_compression. */
export const DRACO_PATH = "/draco/";

/** Normalised length in world units. The source model is ~4.8 units long already. */
export const TARGET_MODEL_LENGTH = 4.8;

export type ViewId = "hero" | "front" | "side" | "rear" | "reset";

export interface CameraPreset {
  id: Exclude<ViewId, "reset">;
  label: string;
  /** Camera position in world units. Car front points toward +X, side toward +Z. */
  position: [number, number, number];
  /** OrbitControls / CameraControls target. */
  target: [number, number, number];
}

export const CAMERA_PRESETS: CameraPreset[] = [
  { id: "hero", label: "Hero 3/4", position: [4.6, 2.1, 5.2], target: [0, 0.7, 0] },
  { id: "front", label: "Front Grille", position: [7.4, 1.35, 0.2], target: [0, 0.72, 0] },
  { id: "side", label: "Side Profile", position: [0, 1.5, 8.2], target: [0, 0.7, 0] },
  { id: "rear", label: "Rear", position: [-7.2, 1.6, 0.4], target: [0, 0.72, 0] },
];

export const HERO_PRESET = CAMERA_PRESETS[0];

export interface Paint {
  id: string;
  label: string;
  hex: string;
}

export const PAINTS: Paint[] = [
  { id: "alpine-white", label: "Alpine White", hex: "#e8eaed" },
  { id: "sapphire-black", label: "Sapphire Black", hex: "#111318" },
  { id: "portimao-blue", label: "Portimao Blue", hex: "#1d4f8c" },
  { id: "isle-of-man-green", label: "Isle of Man Green", hex: "#2c5843" },
  { id: "brooklyn-grey", label: "Brooklyn Grey", hex: "#8b919b" },
];

export const DEFAULT_PAINT = PAINTS[2];

export interface Spec {
  label: string;
  value: string;
}

/** Real figures for the G82 M4 CSL. */
export const SPECS: Spec[] = [
  { label: "Model", value: "M4 CSL (G82)" },
  { label: "Output", value: "543 hp / 405 kW" },
  { label: "0-100 km/h", value: "3.7 s" },
  { label: "Drivetrain", value: "RWD, 7-speed M Steptronic" },
];
