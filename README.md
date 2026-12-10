# M4 CSL Studio

Interactive 3D BMW showcase built with Next.js App Router, TypeScript, Tailwind CSS, React Three Fiber, drei, and Three.js.

## Getting started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000). Use `bun build` for a production build.

## Folder structure

```
app/
  layout.tsx              Root layout, Geist fonts, metadata, dark theme
  page.tsx                Server component, renders the showroom shell
  globals.css             Tailwind import, theme tokens, keyframes
components/showroom/
  Showroom.tsx            Client shell: dynamic import, state, error boundary, loaders
  BmwShowroom.tsx         Client-only Canvas, lighting, camera rig, GLB loader
  Hud.tsx                 Floating overlay: views, paint, toggles, specs
  config.ts               Camera presets, paint swatches, specs, asset paths
  materials.ts            Defensive, name-based material targeting and disposal
public/
  models/bmw.glb          The car (67 MB, copied from 3d-model/bmw_m4csl.glb)
  draco/                  Local Draco decoders (used only if a future GLB needs them)
3d-model/
  bmw_m4csl.glb           Source asset, kept for reference
```

## Model placement

The viewer loads `/models/bmw.glb`, so the file must live at `public/models/bmw.glb`. A copy of `3d-model/bmw_m4csl.glb` is already there. To swap models, replace that file and keep the same path.

The loader is configured with a local Draco decoder path (`/draco/`). This GLB has no `KHR_draco_mesh_compression` extension, so no decoder is downloaded. For production, compress the asset with Draco or meshopt to cut the 67 MB transfer. The decoder files in `public/draco/` come from `three/examples/jsm/libs/draco/`.

The model is auto-centred on X/Z, scaled so its longest horizontal side is 4.8 world units, and shifted so its lowest point sits at `y = 0`. Front faces +X, side faces +Z.

## Material targeting

`components/showroom/materials.ts` matches material names, not mesh names. Every helper is a no-op when nothing matches, so a replacement GLB cannot crash the viewer.

| Feature | Matched material names in the current GLB |
| --- | --- |
| Paint colour | `Car_Paint`, `Car_Paint_.001` |
| Headlight glow | `lightt` |
| Rim / chrome highlight | any name containing `chrome` or `steel` |

To verify names in a replacement model, the dev build exposes the scene as `window.__bmwScene`. After the car finishes loading, paste this into the browser console:

```js
const names = new Set();
window.__bmwScene.traverse((object) => {
  if (!object.isMesh) return;
  const materials = Array.isArray(object.material) ? object.material : [object.material];
  materials.forEach((material) => names.add(material.name));
});
console.log([...names].sort());
```

Then adjust the regexes in `components/showroom/materials.ts` and the paint presets in `components/showroom/config.ts`.

## Controls

- Drag to orbit, scroll or pinch to zoom.
- Camera presets: Hero 3/4, Front Grille, Side Profile, Rear, Reset View.
- Paint swatches: Alpine White, Sapphire Black, Portimao Blue, Isle of Man Green, Brooklyn Grey.
- Auto-rotate and full HUD visibility toggles. Auto-rotate starts off when the OS requests reduced motion.
- Specs drawer with M4 CSL (G82) figures.

## Rendering notes

- `BmwShowroom` is imported with `next/dynamic(..., { ssr: false })` from a `'use client'` shell. SSR never touches WebGL or `window`.
- `dpr={[1, 2]}` caps pixel ratio. R3F disposes the renderer on unmount; geometry, materials, and textures are released explicitly and the GLTF cache is cleared.
- Studio reflections come from a procedural `RoomEnvironment` baked through `PMREMGenerator`, so there is no HDRI network fetch. A key directional light casts soft shadows; two rim lights shape the silhouette; `ContactShadows` grounds the car.
- Real loader progress feeds the overlay. A React error boundary shows a friendly retry card if the GLB is missing or WebGL fails.
