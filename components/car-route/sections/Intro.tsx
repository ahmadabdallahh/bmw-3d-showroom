"use client";

import {
  CalendarBlank,
  Car,
  Clock,
  CurrencyDollar,
  Headset,
  MapPin,
  UserCircle,
} from "@phosphor-icons/react";
import { siAcura, siBmw, siHonda, siNissan, siVolvo } from "simple-icons";

import { FEATURES, Photo } from "../shared";

const FEATURE_ICONS = {
  CurrencyDollar,
  UserCircle,
  Clock,
  Headset,
};

export default function Intro() {
  return (
    <>
      <section id="how-it-works" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="inline-block rounded-md bg-[#EBF5FF] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">How it works</span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Rent in three clear steps</h2>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-10 text-center md:grid-cols-3">
            {[
              { icon: MapPin, title: "Choose a location", body: "Pick where you want to collect the car." },
              { icon: CalendarBlank, title: "Set the dates", body: "Choose your pick-up and return times." },
              { icon: Car, title: "Book and drive", body: "Confirm the booking and we deliver the car to you." },
            ].map((step) => (
              <div key={step.title} className="flex flex-col items-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EBF5FF] text-[#1572D3]">
                  <step.icon size={28} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#6D6D6D]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-label="Partner car brands" className="border-y border-slate-100 bg-white py-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 items-center justify-items-center gap-8 px-4 sm:grid-cols-3 lg:grid-cols-6 lg:px-8">
          {[
            { label: "Honda", icon: siHonda },
            { label: "Jaguar", icon: null },
            { label: "Nissan", icon: siNissan },
            { label: "Volvo", icon: siVolvo },
            { label: "BMW", icon: siBmw },
            { label: "Acura", icon: siAcura },
          ].map((brand) => (
            <div key={brand.label} className="flex flex-col items-center gap-2 text-[#9C9C9C]">
              {brand.icon ? (
                <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current" aria-hidden="true">
                  <path d={brand.icon.path} />
                </svg>
              ) : (
                <span className="text-sm font-bold tracking-[0.22em]">JAGUAR</span>
              )}
              <span className="sr-only">{brand.label}</span>
              {brand.icon && (
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">{brand.label}</span>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="why-choose-us" className="overflow-hidden bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="flex h-72 w-72 rotate-6 items-center justify-center rounded-3xl bg-[#F3F8FE] sm:h-96 sm:w-96">
              <div className="relative h-56 w-full max-w-md -rotate-6 rounded-2xl shadow-lg sm:h-64">
                <Photo
                  src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80"
                  fallback="https://picsum.photos/seed/coupe-studio/1000/700"
                  alt="Silver performance coupe"
                  className="rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-block rounded-md bg-[#EBF5FF] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">Why Rentcars</span>
            <h2 className="text-2xl font-bold leading-snug sm:text-3xl">A better experience on every booking</h2>
            <div className="space-y-5 pt-2">
              {FEATURES.map((feature) => {
                const Icon = FEATURE_ICONS[feature.icon];
                return (
                  <div key={feature.title} className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EBF5FF] text-[#1572D3]">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold">{feature.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#6D6D6D]">{feature.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
