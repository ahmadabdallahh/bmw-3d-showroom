"use client";

/**
 * Client shell. Owns all UI state and lazy-loads the WebGL viewer so the
 * server never evaluates Three.js, OrbitControls, or window/WebGL APIs.
 */

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";

import Hud from "./Hud";
import { DEFAULT_PAINT, type Paint, type ViewId } from "./config";

const BmwShowroom = dynamic(() => import("./BmwShowroom"), {
  ssr: false,
  loading: () => <BootLoader />,
});

function BootLoader() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0b0d10]">
      <div className="w-56 text-center">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/40">
          Starting studio
        </p>
        <div className="h-px w-full overflow-hidden bg-white/10">
          <div className="h-px w-1/3 animate-[boot_1.2s_ease-in-out_infinite] bg-[var(--accent)]" />
        </div>
      </div>
    </div>
  );
}

function LoadingOverlay({ progress, ready }: { progress: number; ready: boolean }) {
  return (
    <div
      aria-hidden={ready}
      className={`absolute inset-0 z-30 flex items-center justify-center bg-[#0b0d10] transition-opacity duration-700 ${
        ready ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-64 text-center">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-white/45">
          Preparing studio
        </p>
        <div className="h-px w-full bg-white/12">
          <div
            className="h-px bg-[var(--accent)] transition-[width] duration-300 ease-out"
            style={{ width: `${Math.max(3, Math.min(100, progress))}%` }}
          />
        </div>
        <p className="mt-3 font-mono text-[10px] text-white/30">
          {Math.round(progress)}%
        </p>
      </div>
    </div>
  );
}

function ErrorFallback({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="absolute inset-0 z-40 flex items-center justify-center bg-[#0b0d10] px-6">
      <div className="max-w-md text-center">
        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-[var(--accent)]">
          Studio offline
        </p>
        <h1 className="mt-4 text-2xl font-medium tracking-tight text-white">
          The model could not be loaded.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-white/50">
          Check that <code className="font-mono text-white/70">public/models/bmw.glb</code>{" "}
          exists, then try again. The browser console has the loader error.
        </p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-7 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b0d10] transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Retry
        </button>
      </div>
    </div>
  );
}

interface BoundaryProps {
  children: ReactNode;
  onRetry: () => void;
}

interface BoundaryState {
  failed: boolean;
}

/** Catches missing/malformed GLB loads and WebGL failures without a blank page. */
class ViewerBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[showroom] viewer failed", error, info.componentStack);
  }

  render() {
    if (this.state.failed) return <ErrorFallback onRetry={this.props.onRetry} />;
    return this.props.children;
  }
}

export default function Showroom() {
  const [activeView, setActiveView] = useState<ViewId>("hero");
  const [viewNonce, setViewNonce] = useState(0);
  const [paint, setPaint] = useState<Paint>(DEFAULT_PAINT);
  const [autoRotate, setAutoRotate] = useState(true);
  const [hudVisible, setHudVisible] = useState(true);
  const [specsOpen, setSpecsOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [viewerKey, setViewerKey] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setAutoRotate(false);
    }
  }, []);

  const selectView = useCallback((view: ViewId) => {
    setActiveView(view);
    setViewNonce((value) => value + 1);
  }, []);

  const handleProgress = useCallback((value: number) => setProgress(value), []);
  const handleReady = useCallback(() => setReady(true), []);

  const retry = useCallback(() => {
    setProgress(0);
    setReady(false);
    setViewerKey((value) => value + 1);
  }, []);

  return (
    <main className="relative h-[100dvh] w-full overflow-hidden bg-[#0b0d10]">
      <ViewerBoundary key={viewerKey} onRetry={retry}>
        <BmwShowroom
          view={activeView}
          viewNonce={viewNonce}
          paintHex={paint.hex}
          autoRotate={autoRotate}
          onProgress={handleProgress}
          onReady={handleReady}
        />
      </ViewerBoundary>

      <LoadingOverlay progress={progress} ready={ready} />

      <Hud
        activeView={activeView}
        onSelectView={selectView}
        activePaintId={paint.id}
        onSelectPaint={setPaint}
        autoRotate={autoRotate}
        onToggleAutoRotate={() => setAutoRotate((value) => !value)}
        hudVisible={hudVisible}
        onToggleHud={() => setHudVisible((value) => !value)}
        specsOpen={specsOpen}
        onToggleSpecs={() => setSpecsOpen((value) => !value)}
      />
    </main>
  );
}
