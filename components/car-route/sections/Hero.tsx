"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import type { RefObject } from "react";
import { CalendarBlank, DownloadSimple, MapPin } from "@phosphor-icons/react";

import { BRAND, ViewerBoundary } from "../shared";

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

export default function Hero({
  progressRef,
  paintHex,
  onSearch,
}: {
  progressRef: RefObject<number>;
  paintHex: string;
  onSearch: () => void;
}) {
  return (
    <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
            Find, book and rent a car <span className="text-[#1572D3]">Easily</span>
          </h1>
          <p className="max-w-md text-base leading-relaxed text-[#6D6D6D] sm:text-lg">
            Get a car wherever and whenever you need it with your iOS and Android device.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link href="#download-app" className="inline-flex items-center gap-2 rounded-lg bg-[#242424] px-4 py-3 text-white transition-colors hover:bg-black">
              <DownloadSimple size={20} aria-hidden="true" />
              <span className="text-left leading-tight">
                <span className="block text-[10px] uppercase tracking-wider text-slate-300">Get it on</span>
                <span className="block text-sm font-semibold">Google Play</span>
              </span>
            </Link>
            <Link href="#download-app" className="inline-flex items-center gap-2 rounded-lg bg-[#242424] px-4 py-3 text-white transition-colors hover:bg-black">
              <DownloadSimple size={20} aria-hidden="true" />
              <span className="text-left leading-tight">
                <span className="block text-[10px] text-slate-300">Download on the</span>
                <span className="block text-sm font-semibold">App Store</span>
              </span>
            </Link>
          </div>
        </div>

        <div className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-[#1572D3]/20 bg-gradient-to-br from-[#EBF5FF] to-[#D8E9FC] shadow-lg sm:h-[420px] lg:col-span-7 lg:h-[460px]">
          <ViewerBoundary>
            <ScrollShowroom progressRef={progressRef} paintHex={paintHex} interactive />
          </ViewerBoundary>
          <div className="pointer-events-none absolute top-4 right-4 rounded-full border border-[#1572D3]/20 bg-white/80 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#1572D3] backdrop-blur">
            Drag to rotate 3D
          </div>
        </div>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
        className="mt-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_10px_30px_rgba(21,114,211,0.10)] sm:p-5 lg:mt-10"
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
          <div className="md:col-span-3 md:border-r md:border-slate-200 md:pr-4">
            <label htmlFor="pickup-location" className="block text-xs font-semibold">Location</label>
            <div className="mt-2 flex items-center gap-2">
              <MapPin size={18} color={BRAND} aria-hidden="true" />
              <input id="pickup-location" type="text" placeholder="Search your location" className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#9C9C9C] focus:outline-none" />
            </div>
          </div>
          <div className="md:col-span-3 md:border-r md:border-slate-200 md:pr-4">
            <label htmlFor="pickup-date" className="block text-xs font-semibold">Pickup date</label>
            <div className="mt-2 flex items-center gap-2">
              <CalendarBlank size={18} color={BRAND} aria-hidden="true" />
              <input id="pickup-date" type="datetime-local" defaultValue="2026-12-12T10:00" className="w-full bg-transparent text-sm focus:outline-none" />
            </div>
          </div>
          <div className="md:col-span-3">
            <label htmlFor="return-date" className="block text-xs font-semibold">Return date</label>
            <div className="mt-2 flex items-center gap-2">
              <CalendarBlank size={18} color={BRAND} aria-hidden="true" />
              <input id="return-date" type="datetime-local" defaultValue="2026-12-15T18:00" className="w-full bg-transparent text-sm focus:outline-none" />
            </div>
          </div>
          <div className="md:col-span-3 md:flex md:justify-end">
            <button type="submit" className="w-full rounded-lg bg-[#1572D3] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#105AA8]">Search</button>
          </div>
        </div>
      </form>
    </div>
  );
}
