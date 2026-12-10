"use client";

/**
 * /car-route page shell. The hero and story each own a canvas; both share one
 * paint value. Wheel always scrolls the page, drag belongs to the hero only.
 */

import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { List, X } from "@phosphor-icons/react";

import { DEFAULT_PAINT } from "@/components/showroom/config";
import { Logo, NAV_LINKS } from "./shared";
import { STORY_STOPS } from "./story";
import Hero from "./sections/Hero";
import Story from "./sections/Story";
import Intro from "./sections/Intro";
import Deals from "./sections/Deals";
import Outro from "./sections/Outro";

export default function CarRoutePage() {
  const heroProgressRef = useRef(0);
  const storyProgressRef = useRef(0);
  const storyRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(min-width: 768px)", () => {
      const story = storyRef.current;
      if (!story) return;

      const applyProgress = (instance: ScrollTrigger) => {
        storyProgressRef.current = instance.progress;
        const scaled = instance.progress * (STORY_STOPS.length - 1);
        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const active = index === Math.round(scaled);
          card.style.opacity = active ? "1" : "0";
          card.style.pointerEvents = active ? "auto" : "none";
        });
      };

      const trigger = ScrollTrigger.create({
        trigger: story,
        start: "top top",
        end: "bottom bottom",
        onUpdate: applyProgress,
        onRefresh: applyProgress,
      });
      applyProgress(trigger);
      return () => trigger.kill();
    });

    media.add("(max-width: 767px)", () => {
      storyProgressRef.current = 0;
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.opacity = "1";
        card.style.transform = "none";
        card.style.pointerEvents = "auto";
      });

      const observer = new IntersectionObserver(
        (entries) => {
          const best = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (!best) return;
          const index = Number((best.target as HTMLElement).dataset.index ?? 0);
          storyProgressRef.current = index / (STORY_STOPS.length - 1);
        },
        { rootMargin: "-35% 0px -35% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] },
      );
      cardRefs.current.forEach((card) => {
        if (card) observer.observe(card);
      });
      return () => observer.disconnect();
    });

    return () => media.revert();
  }, []);

  const scrollToDeals = () => {
    document.getElementById("popular-deals")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div id="top" className="min-h-screen bg-white text-[#242424]" style={{ colorScheme: "light" }}>
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav aria-label="Primary navigation" className="hidden items-center gap-8 text-sm font-medium md:flex">
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href} className="transition-colors hover:text-[#1572D3]">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            <Link href="#login" className="hidden px-2 py-2 text-sm font-medium hover:text-[#1572D3] sm:block">Log in</Link>
            <Link href="#signup" className="rounded-lg bg-[#1572D3] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#105AA8]">Sign up</Link>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 md:hidden"
            >
              {menuOpen ? <X size={20} /> : <List size={20} />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <nav aria-label="Mobile navigation" className="border-t border-slate-100 bg-white px-4 py-4 md:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium">
              {NAV_LINKS.map((link) => (
                <Link key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="py-1">
                  {link.label}
                </Link>
              ))}
            </div>
          </nav>
        )}
      </header>

      <Hero
        progressRef={heroProgressRef as RefObject<number>}
        paintHex={DEFAULT_PAINT.hex}
        onSearch={scrollToDeals}
      />
      <Story
        storyRef={storyRef}
        cardRefs={cardRefs}
        progressRef={storyProgressRef}
        paintHex={DEFAULT_PAINT.hex}
      />
      <Intro />
      <Deals onSearch={scrollToDeals} />
      <Outro />
    </div>
  );
}
