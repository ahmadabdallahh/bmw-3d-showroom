"use client";

/** Minimal floating HUD. It never covers the centre of the car. */

import {
  CAMERA_PRESETS,
  PAINTS,
  SPECS,
  type Paint,
  type ViewId,
} from "./config";

export interface HudProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  activePaintId: string;
  onSelectPaint: (paint: Paint) => void;
  autoRotate: boolean;
  onToggleAutoRotate: () => void;
  hudVisible: boolean;
  onToggleHud: () => void;
  specsOpen: boolean;
  onToggleSpecs: () => void;
}

const controlClass =
  "pointer-events-auto rounded-full border border-white/15 bg-[#0b0d10]/55 px-4 py-2 " +
  "text-[10px] font-medium uppercase tracking-[0.18em] text-white/55 backdrop-blur-md " +
  "transition-[color,border-color,background-color,transform] duration-200 " +
  "hover:border-white/35 hover:text-white active:scale-[0.98] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]";

export default function Hud({
  activeView,
  onSelectView,
  activePaintId,
  onSelectPaint,
  autoRotate,
  onToggleAutoRotate,
  hudVisible,
  onToggleHud,
  specsOpen,
  onToggleSpecs,
}: HudProps) {
  if (!hudVisible) {
    return (
      <div className="pointer-events-none absolute inset-0 z-20 p-5 sm:p-8">
        <button
          type="button"
          onClick={onToggleHud}
          className={`${controlClass} absolute right-5 bottom-5 sm:right-8 sm:bottom-8`}
          aria-label="Show controls"
        >
          Show controls
        </button>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-5 sm:p-8">
      <header className="flex items-start justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="text-[13px] font-semibold tracking-[0.42em] text-white">
            BMW
          </span>
          <span className="h-3 w-px bg-white/25" aria-hidden="true" />
          <span className="text-[10px] uppercase tracking-[0.26em] text-white/45">
            M4 CSL Studio
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden font-mono text-[10px] tracking-[0.12em] text-white/35 md:inline">
            Drag to orbit / Scroll to zoom
          </span>
          <button
            type="button"
            onClick={onToggleHud}
            className={controlClass}
            aria-label="Hide controls"
          >
            Hide controls
          </button>
        </div>
      </header>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="pointer-events-auto self-start">
          <button
            type="button"
            onClick={onToggleSpecs}
            className={controlClass}
            aria-expanded={specsOpen}
            aria-controls="showroom-specs"
          >
            Specs <span className="ml-2 text-white/35">{specsOpen ? "-" : "+"}</span>
          </button>

          {specsOpen && (
            <div
              id="showroom-specs"
              className="mt-3 w-[min(17rem,calc(100vw-2.5rem))] rounded-xl border border-white/10 bg-[#0b0d10]/80 p-4 backdrop-blur-md"
            >
              <dl className="space-y-2.5">
                {SPECS.map((spec) => (
                  <div key={spec.label} className="flex items-baseline justify-between gap-4">
                    <dt className="text-[10px] uppercase tracking-[0.14em] text-white/40">
                      {spec.label}
                    </dt>
                    <dd className="text-right font-mono text-[11px] text-white/85">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>

        <nav
          aria-label="Camera views"
          className="pointer-events-auto flex max-w-full gap-1.5 overflow-x-auto rounded-full border border-white/10 bg-[#0b0d10]/55 p-1 backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CAMERA_PRESETS.map((preset) => {
            const isActive = activeView === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectView(preset.id)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-full px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] transition-[color,background-color,transform] duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  isActive
                    ? "bg-[var(--accent)] text-[#0b0d10]"
                    : "text-white/55 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
          <span className="mx-0.5 my-1 w-px shrink-0 bg-white/15" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onSelectView("reset")}
            aria-pressed={activeView === "reset"}
            className="shrink-0 rounded-full px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-white/55 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Reset view
          </button>
        </nav>

        <div className="pointer-events-auto flex flex-col items-start gap-3 sm:items-end">
          <div
            className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0b0d10]/55 p-1.5 backdrop-blur-md"
            role="group"
            aria-label="Paint finish"
          >
            {PAINTS.map((paint) => {
              const isActive = activePaintId === paint.id;
              return (
                <button
                  key={paint.id}
                  type="button"
                  onClick={() => onSelectPaint(paint)}
                  aria-label={paint.label}
                  aria-pressed={isActive}
                  title={paint.label}
                  className={`h-7 w-7 rounded-full border transition-transform duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                    isActive
                      ? "scale-110 border-[var(--accent)] ring-2 ring-[var(--accent)]/35"
                      : "border-white/25 hover:scale-105"
                  }`}
                  style={{ backgroundColor: paint.hex }}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={onToggleAutoRotate}
            aria-pressed={autoRotate}
            className={controlClass}
          >
            Auto rotate{" "}
            <span className={autoRotate ? "ml-1 text-[var(--accent)]" : "ml-1 text-white/35"}>
              {autoRotate ? "On" : "Off"}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
