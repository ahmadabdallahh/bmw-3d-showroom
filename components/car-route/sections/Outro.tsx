"use client";

import Link from "next/link";
import { DownloadSimple, Envelope, MapPin, Phone } from "@phosphor-icons/react";

import { FOOTER_COLUMNS, Logo, Photo } from "../shared";

export default function Outro() {
  return (
    <>
      <section id="download-app" className="overflow-hidden bg-white pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 pb-16 lg:col-span-6 lg:pb-24">
            <span className="inline-block rounded-md bg-[#EBF5FF] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">Download</span>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Rentcars on your phone, <span className="text-[#1572D3]">free</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#6D6D6D] sm:text-base">
              Faster booking and exclusive deals in your pocket.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="#top" className="inline-flex items-center gap-2 rounded-lg bg-[#242424] px-4 py-3 text-white hover:bg-black">
                <DownloadSimple size={20} aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-300">Get it on</span>
                  <span className="block text-sm font-semibold">Google Play</span>
                </span>
              </Link>
              <Link href="#top" className="inline-flex items-center gap-2 rounded-lg bg-[#242424] px-4 py-3 text-white hover:bg-black">
                <DownloadSimple size={20} aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] text-slate-300">Download on the</span>
                  <span className="block text-sm font-semibold">App Store</span>
                </span>
              </Link>
            </div>
          </div>
          <div className="flex justify-center lg:col-span-6 lg:justify-end">
            <div className="w-72 rounded-t-[40px] border-x-4 border-t-4 border-slate-800 bg-[#242424] p-3.5 pb-0 shadow-2xl sm:w-80">
              <div className="space-y-4 rounded-t-[30px] bg-white p-5 pb-8">
                <div className="mx-auto h-4 w-20 rounded-full bg-[#242424]" />
                <div className="flex items-center justify-between text-xs text-[#6D6D6D]">
                  <span className="font-semibold text-[#242424]">Rentcars</span>
                  <span>9:41</span>
                </div>
                <div className="rounded-xl bg-[#F3F8FE] p-3">
                  <div className="text-[11px] text-[#6D6D6D]">Available near you</div>
                  <div className="mt-1 text-sm font-bold">BMW M4 CSL</div>
                  <div className="relative mt-2 h-32 w-full">
                    <Photo
                      src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80"
                      fallback="https://picsum.photos/seed/m4-app-card/600/400"
                      alt="Car preview in the Rentcars app"
                      className="rounded-lg object-cover"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-[11px] text-[#9C9C9C]">Daily rate</div>
                    <div className="text-base font-bold text-[#1572D3]">$2,400/day</div>
                  </div>
                  <span className="rounded-lg bg-[#1572D3] px-4 py-2 text-xs font-medium text-white">Book</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#051423] pb-8 pt-14 text-slate-300" id="booking">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-5">
            <div className="space-y-4 lg:col-span-2">
              <Logo />
              <ul className="max-w-xs space-y-2.5 text-xs text-slate-400">
                <li className="flex items-start gap-2"><MapPin size={14} className="mt-1 shrink-0" aria-hidden="true" />25566 Hc 1, Glenallen, Alaska, 99588, USA</li>
                <li className="flex items-center gap-2"><Phone size={14} aria-hidden="true" />+603 4784 273 12</li>
                <li className="flex items-center gap-2"><Envelope size={14} aria-hidden="true" />rentcars@example.com</li>
              </ul>
            </div>
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="mb-4 text-sm font-semibold text-white">{column.title}</h3>
                <ul className="space-y-2.5 text-xs text-slate-400">
                  {column.links.map((link) => (
                    <li key={link}>
                      <Link href="#top" className="transition-colors hover:text-white">{link}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-2 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>Copyright 2026 Rentcars. All rights reserved.</p>
            <p>Built with the M4 CSL 3D studio.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
