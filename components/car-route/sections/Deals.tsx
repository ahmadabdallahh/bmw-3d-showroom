"use client";

import Link from "next/link";
import { ArrowRight, Car, Gear, Snowflake, Star, UserCircle } from "@phosphor-icons/react";

import { DEALS, Photo, TESTIMONIALS } from "../shared";

export default function Deals({ onSearch }: { onSearch: () => void }) {
  return (
    <>
      <section id="popular-deals" className="bg-[#F3F8FE] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-md bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">Popular rental deals</span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Cars guests book most</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DEALS.map((deal) => (
              <article key={deal.name} className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-colors hover:border-[#1572D3]/30">
                <div>
                  <div className="relative flex h-36 items-center justify-center overflow-hidden rounded-xl bg-[#F3F8FE] p-3">
                    <Photo src={deal.image} fallback={deal.fallback} alt={deal.name} className="h-full w-full rounded-lg object-cover" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{deal.name}</h3>
                  <div className="mt-2 flex items-center gap-2 text-xs">
                    <Star size={14} weight="fill" className="text-amber-400" aria-hidden="true" />
                    <span className="font-semibold">{deal.rating}</span>
                    <span className="text-[#9C9C9C]">({deal.reviews})</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-y-2.5 border-t border-slate-100 pt-4 text-xs text-[#6D6D6D]">
                    <span className="flex items-center gap-2"><UserCircle size={14} aria-hidden="true" />{deal.passengers}</span>
                    <span className="flex items-center gap-2"><Gear size={14} aria-hidden="true" />{deal.transmission}</span>
                    <span className="flex items-center gap-2"><Snowflake size={14} aria-hidden="true" />{deal.air}</span>
                    <span className="flex items-center gap-2"><Car size={14} aria-hidden="true" />{deal.doors}</span>
                  </div>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="mb-4 flex items-baseline justify-between">
                    <span className="text-xs text-[#6D6D6D]">Price</span>
                    <span className="text-base font-bold">{deal.price}<span className="text-xs font-normal text-[#9C9C9C]">/day</span></span>
                  </div>
                  <Link href="#booking" className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1572D3] px-4 py-3 text-xs font-medium text-white transition-colors hover:bg-[#105AA8]">
                    Rent now <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button type="button" onClick={onSearch} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-6 py-3 text-sm font-medium text-[#6D6D6D] transition-colors hover:border-[#1572D3] hover:text-[#1572D3]">
              Show all vehicles <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#EBF5FF] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="inline-block rounded-md bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">Testimonials</span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">What guests say about us</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <article key={item.name} className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] sm:grid-cols-12">
                <div className="relative h-60 sm:col-span-5 sm:h-auto">
                  <Photo src={item.image} fallback={item.fallback} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-bold">5.0</span>
                      <span className="text-xs text-[#6D6D6D]">stars</span>
                    </div>
                    <div className="mt-1 flex text-amber-400" aria-label="5 out of 5 stars">
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star key={star} size={14} weight="fill" aria-hidden="true" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed">{item.quote}</p>
                  </div>
                  <div className="mt-6">
                    <div className="text-sm font-semibold">{item.name}</div>
                    <div className="text-xs text-[#9C9C9C]">From {item.place}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
