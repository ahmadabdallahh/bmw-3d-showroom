"use client";

import dynamic from "next/dynamic";
import type { RefObject } from "react";

import { ViewerBoundary } from "../shared";
import { STORY_STOPS } from "../story";

const ScrollShowroom = dynamic(() => import("../ScrollShowroom"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-[#e6f0fb]">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#1572D3]">
        Loading studio
      </span>
    </div>
  ),
});

export default function Story({
  storyRef,
  cardRefs,
  progressRef,
  paintHex,
}: {
  storyRef: RefObject<HTMLElement | null>;
  cardRefs: RefObject<(HTMLElement | null)[]>;
  progressRef: RefObject<number>;
  paintHex: string;
}) {
  return (
    <section ref={storyRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative h-auto md:h-[280vh]">
        <div className="flex flex-col gap-4 py-8 md:sticky md:top-24 md:h-[calc(100vh-7rem)] md:py-0">
          <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-[#e6f0fb] shadow-lg md:h-full">
            <ViewerBoundary>
              <ScrollShowroom
                progressRef={progressRef}
                paintHex={paintHex}
                interactive={false}
              />
            </ViewerBoundary>

            <div className="pointer-events-none absolute inset-0 flex items-center justify-start p-4 sm:p-8">
              <div className="w-full max-w-md">
                {STORY_STOPS.map((stop, index) => (
                  <article
                    key={stop.id}
                    ref={(element) => {
                      cardRefs.current[index] = element;
                    }}
                    data-index={index}
                    className="rounded-2xl border border-[#1572D3]/15 bg-white/92 p-6 shadow-[0_12px_32px_rgba(15,23,42,0.12)] backdrop-blur transition-opacity duration-300 sm:p-7 md:absolute md:inset-x-8 md:top-1/2 md:-translate-y-1/2 md:max-w-md md:opacity-0"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1572D3]">
                      Featured detail
                    </p>
                    <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#242424]">
                      {stop.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#6D6D6D]">{stop.body}</p>
                    <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-slate-100 pt-4">
                      <span className="text-xs uppercase tracking-wider text-[#9C9C9C]">
                        {stop.specLabel}
                      </span>
                      <span className="font-mono text-sm font-semibold text-[#1572D3]">
                        {stop.specValue}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
