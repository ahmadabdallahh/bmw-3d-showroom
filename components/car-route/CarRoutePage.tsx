"use client";

/**
 * /car-route: a light-blue rental landing page built from 3d-model/test.html,
 * with the M4 CSL as a live 3D hero and a scroll-scrubbed camera story.
 */

import dynamic from "next/dynamic";
import {
  Component,
  useEffect,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  CalendarBlank,
  Car,
  Clock,
  CurrencyDollar,
  DownloadSimple,
  Envelope,
  Gear,
  Headset,
  List,
  MapPin,
  Phone,
  Snowflake,
  Star,
  UserCircle,
  X,
} from "@phosphor-icons/react";
import {
  siAcura,
  siBmw,
  siHonda,
  siNissan,
  siVolvo,
} from "simple-icons";

import { STORY_STOPS } from "./story";

const ScrollShowroom = dynamic(() => import("./ScrollShowroom"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center bg-[#e6f0fb]">
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#1572D3]">
        Loading studio
      </span>
    </div>
  ),
});

const BRAND = "#1572D3";

const NAV_LINKS = [
  { label: "Become a renter", href: "#how-it-works" },
  { label: "Rental deals", href: "#popular-deals" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Why choose us", href: "#why-choose-us" },
];

const FEATURES = [
  {
    icon: CurrencyDollar,
    title: "Best price guaranteed",
    body: "Find a lower price and we refund the difference in full.",
  },
  {
    icon: UserCircle,
    title: "Experienced drivers",
    body: "Need a driver? We have qualified drivers ready for every booking.",
  },
  {
    icon: Clock,
    title: "24 hour delivery",
    body: "Book at any hour and we bring the car straight to you.",
  },
  {
    icon: Headset,
    title: "24/7 support",
    body: "Our support team answers questions whenever they come up.",
  },
];

const DEALS = [
  {
    name: "Jaguar XE L P250",
    rating: "4.8",
    reviews: "2,436 reviews",
    passengers: "4 Passengers",
    transmission: "Automatic",
    air: "Air conditioning",
    doors: "4 Doors",
    price: "$1,800",
    image:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/jaguar-xe-rental/600/400",
  },
  {
    name: "Audi R8",
    rating: "4.6",
    reviews: "1,936 reviews",
    passengers: "2 Passengers",
    transmission: "Automatic",
    air: "Air conditioning",
    doors: "2 Doors",
    price: "$2,100",
    image:
      "https://images.unsplash.com/photo-1614200179396-2bdb77wq8c7b?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/audi-r8-rental/600/400",
  },
  {
    name: "BMW M4 CSL",
    rating: "4.9",
    reviews: "1,204 reviews",
    passengers: "4 Passengers",
    transmission: "Automatic",
    air: "Air conditioning",
    doors: "2 Doors",
    price: "$2,400",
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/bmw-m4-rental/600/400",
  },
  {
    name: "Lamborghini Huracan",
    rating: "4.3",
    reviews: "2,236 reviews",
    passengers: "2 Passengers",
    transmission: "Automatic",
    air: "Air conditioning",
    doors: "2 Doors",
    price: "$2,300",
    image:
      "https://images.unsplash.com/photo-1542362567-89113e52632c?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/huracan-rental/600/400",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I feel secure using Rentcars. The support team is responsive and the driver always arrives on time.",
    name: "Charlie Johnson",
    place: "New York, US",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/charlie-rentcars/600/600",
  },
  {
    quote:
      "I have rented with Rentcars for years. Every question gets a quick answer and the cars are ready on schedule.",
    name: "Emma Wilson",
    place: "California, US",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/emma-rentcars/600/600",
  },
];

const FOOTER_COLUMNS = [
  {
    title: "Our Product",
    links: ["Career", "Car", "Packages", "Features", "Priceline"],
  },
  {
    title: "Resources",
    links: ["Download", "Help Centre", "Guides", "Partner Network", "Developer"],
  },
  {
    title: "About Rentcars",
    links: ["Why choose us", "Our Story", "Investor Relations", "Press Center", "Advertise"],
  },
];

function Photo({
  src,
  fallback,
  alt,
  className,
}: {
  src: string;
  fallback: string;
  alt: string;
  className: string;
}) {
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={(event) => {
        const image = event.currentTarget;
        if (image.src !== fallback) image.src = fallback;
      }}
    />
  );
}

interface BoundaryProps {
  children: ReactNode;
}

/** Keeps a missing GLB or failed WebGL context from blanking the whole route. */
class ViewerBoundary extends Component<BoundaryProps, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[car-route] viewer failed", error, info.componentStack);
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="absolute inset-0 flex items-center justify-center bg-[#e6f0fb] px-6">
          <p className="max-w-sm text-center text-sm text-[#6D6D6D]">
            The 3D preview is unavailable. Check that{" "}
            <code className="font-mono text-[#1572D3]">public/models/bmw.glb</code>{" "}
            exists and reload the page.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function Logo() {
  return (
    <a href="#top" className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-[#1572D3]">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1572D3] text-white">
        <Car size={16} weight="bold" aria-hidden="true" />
      </span>
      <span>RENTCARS</span>
    </a>
  );
}

export default function CarRoutePage() {
  const progressRef = useRef(0);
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
        const progress = instance.progress;
        progressRef.current = progress;
        const scaled = progress * (STORY_STOPS.length - 1);

        cardRefs.current.forEach((card, index) => {
          if (!card) return;
          const isActive = index === Math.round(scaled);
          card.style.opacity = isActive ? "1" : "0";
          card.style.pointerEvents = isActive ? "auto" : "none";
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
      progressRef.current = 0;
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
          progressRef.current = index / (STORY_STOPS.length - 1);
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
              <a key={link.label} href={link.href} className="transition-colors hover:text-[#1572D3]">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3 sm:gap-5">
            <a href="#login" className="hidden px-2 py-1.5 text-sm font-medium hover:text-[#1572D3] sm:block">
              Log in
            </a>
            <a
              href="#signup"
              className="rounded-lg bg-[#1572D3] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#105AA8]"
            >
              Sign up
            </a>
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
                <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)} className="py-1">
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <div className="mx-auto max-w-7xl px-4 pt-6 pb-12 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Hero Left Content */}
          <div className="space-y-6 lg:col-span-5">
            <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl">
              Find, book and rent a car <span className="text-[#1572D3]">Easily</span>
            </h1>
            <p className="max-w-md text-base leading-relaxed text-[#6D6D6D] sm:text-lg">
              Get a car wherever and whenever you need it with your iOS and Android device.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#download-app"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#242424] px-4 py-2.5 text-white transition-colors hover:bg-black"
              >
                <DownloadSimple size={20} aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-300">Get it on</span>
                  <span className="block text-sm font-semibold">Google Play</span>
                </span>
              </a>
              <a
                href="#download-app"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#242424] px-4 py-2.5 text-white transition-colors hover:bg-black"
              >
                <DownloadSimple size={20} aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] text-slate-300">Download on the</span>
                  <span className="block text-sm font-semibold">App Store</span>
                </span>
              </a>
            </div>
          </div>

          {/* Hero Right 3D Stage Preview (Interactive) */}
          <div className="relative h-[360px] w-full overflow-hidden rounded-3xl border border-[#1572D3]/20 bg-gradient-to-br from-[#EBF5FF] to-[#D8E9fc] shadow-lg sm:h-[420px] lg:col-span-7 lg:h-[460px]">
            <div className="absolute inset-0">
              <ViewerBoundary>
                <ScrollShowroom progressRef={{ current: 0 }} />
              </ViewerBoundary>
            </div>
            <div className="pointer-events-none absolute top-4 right-4 rounded-full border border-[#1572D3]/20 bg-white/80 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-[#1572D3] backdrop-blur">
              Drag to rotate 3D
            </div>
          </div>
        </div>

        {/* Search Filter Bar */}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            scrollToDeals();
          }}
          className="mt-8 rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_10px_30px_rgba(21,114,211,0.10)] sm:p-5 lg:mt-10"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
            <div className="md:col-span-3 md:border-r md:border-slate-200 md:pr-4">
              <label htmlFor="pickup-location" className="block text-xs font-semibold">
                Location
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <MapPin size={18} color={BRAND} aria-hidden="true" />
                <input
                  id="pickup-location"
                  type="text"
                  placeholder="Search your location"
                  className="w-full bg-transparent text-sm text-[#242424] placeholder:text-[#9C9C9C] focus:outline-none"
                />
              </div>
            </div>
            <div className="md:col-span-3 md:border-r md:border-slate-200 md:pr-4">
              <label htmlFor="pickup-date" className="block text-xs font-semibold">
                Pickup date
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <CalendarBlank size={18} color={BRAND} aria-hidden="true" />
                <input
                  id="pickup-date"
                  type="datetime-local"
                  defaultValue="2026-12-12T10:00"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>
            <div className="md:col-span-3">
              <label htmlFor="return-date" className="block text-xs font-semibold">
                Return date
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <CalendarBlank size={18} color={BRAND} aria-hidden="true" />
                <input
                  id="return-date"
                  type="datetime-local"
                  defaultValue="2026-12-15T18:00"
                  className="w-full bg-transparent text-sm focus:outline-none"
                />
              </div>
            </div>
            <div className="md:col-span-3 md:flex md:justify-end">
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1572D3] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#105AA8]"
              >
                Search
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Pinned 3D Story Section */}
      <section ref={storyRef} className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative h-auto md:h-[280vh]">
          <div className="flex flex-col gap-4 py-8 md:sticky md:top-24 md:h-[calc(100vh-7rem)] md:py-0">
            <div className="relative h-[420px] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-[#e6f0fb] shadow-lg md:h-full">
              <ViewerBoundary>
                <ScrollShowroom progressRef={progressRef} />
              </ViewerBoundary>

              {/* Cards floating inside the pinned stage */}
              <div className="pointer-events-none absolute inset-0 p-4 sm:p-8 flex items-center justify-start">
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

      <section id="how-it-works" className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="inline-block rounded-md bg-[#EBF5FF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">
              How it works
            </span>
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
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em]">
                  {brand.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      <section id="why-choose-us" className="overflow-hidden bg-white py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="flex items-center justify-center lg:col-span-6">
            <div className="flex h-72 w-72 rotate-6 items-center justify-center rounded-3xl bg-[#F3F8FE] sm:h-96 sm:w-96">
              <Photo
                src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=1000&q=80"
                fallback="https://picsum.photos/seed/coupe-studio/1000/700"
                alt="Silver performance coupe"
                className="h-56 w-full max-w-md -rotate-6 rounded-2xl object-cover shadow-lg sm:h-64"
              />
            </div>
          </div>
          <div className="space-y-6 lg:col-span-6">
            <span className="inline-block rounded-md bg-[#EBF5FF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">
              Why Rentcars
            </span>
            <h2 className="text-2xl font-bold leading-snug sm:text-3xl">
              A better experience on every booking
            </h2>
            <div className="space-y-5 pt-2">
              {FEATURES.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EBF5FF] text-[#1572D3]">
                    <feature.icon size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6D6D6D]">{feature.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="popular-deals" className="bg-[#F3F8FE] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-md bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">
              Popular rental deals
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">Cars guests book most</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {DEALS.map((deal) => (
              <article
                key={deal.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-colors hover:border-[#1572D3]/30"
              >
                <div>
                  <div className="flex h-36 items-center justify-center overflow-hidden rounded-xl bg-[#F3F8FE] p-3">
                    <Photo
                      src={deal.image}
                      fallback={deal.fallback}
                      alt={deal.name}
                      className="h-full w-full rounded-lg object-cover"
                    />
                  </div>
                  <h3 className="mt-4 text-base font-semibold">{deal.name}</h3>
                  <div className="mt-1.5 flex items-center gap-1.5 text-xs">
                    <Star size={14} weight="fill" className="text-amber-400" aria-hidden="true" />
                    <span className="font-semibold">{deal.rating}</span>
                    <span className="text-[#9C9C9C]">({deal.reviews})</span>
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-y-2.5 border-t border-slate-100 pt-4 text-xs text-[#6D6D6D]">
                    <span className="flex items-center gap-1.5"><UserCircle size={14} aria-hidden="true" />{deal.passengers}</span>
                    <span className="flex items-center gap-1.5"><Gear size={14} aria-hidden="true" />{deal.transmission}</span>
                    <span className="flex items-center gap-1.5"><Snowflake size={14} aria-hidden="true" />{deal.air}</span>
                    <span className="flex items-center gap-1.5"><Car size={14} aria-hidden="true" />{deal.doors}</span>
                  </div>
                </div>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <div className="mb-4 flex items-baseline justify-between">
                    <span className="text-xs text-[#6D6D6D]">Price</span>
                    <span className="text-base font-bold">{deal.price}<span className="text-xs font-normal text-[#9C9C9C]">/day</span></span>
                  </div>
                  <a
                    href="#booking"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1572D3] px-4 py-3 text-xs font-medium text-white transition-colors hover:bg-[#105AA8]"
                  >
                    Rent now <ArrowRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={scrollToDeals}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-6 py-2.5 text-sm font-medium text-[#6D6D6D] transition-colors hover:border-[#1572D3] hover:text-[#1572D3]"
            >
              Show all vehicles <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-[#EBF5FF] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-xl text-center">
            <span className="inline-block rounded-md bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">
              Testimonials
            </span>
            <h2 className="mt-4 text-2xl font-bold sm:text-3xl">What guests say about us</h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <article key={item.name} className="grid grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_rgba(15,23,42,0.06)] sm:grid-cols-12">
                <div className="h-60 sm:col-span-5 sm:h-auto">
                  <Photo src={item.image} fallback={item.fallback} alt={item.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
                  <div>
                    <div className="flex items-baseline gap-1.5">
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

      <section id="download-app" className="overflow-hidden bg-white pt-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-end gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 pb-16 lg:col-span-6 lg:pb-24">
            <span className="inline-block rounded-md bg-[#EBF5FF] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#1572D3]">
              Download
            </span>
            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Rentcars on your phone, <span className="text-[#1572D3]">free</span>
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-[#6D6D6D] sm:text-base">
              Faster booking and exclusive deals in your pocket.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#top" className="inline-flex items-center gap-2.5 rounded-lg bg-[#242424] px-4 py-2.5 text-white hover:bg-black">
                <DownloadSimple size={20} aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] uppercase tracking-wider text-slate-300">Get it on</span>
                  <span className="block text-sm font-semibold">Google Play</span>
                </span>
              </a>
              <a href="#top" className="inline-flex items-center gap-2.5 rounded-lg bg-[#242424] px-4 py-2.5 text-white hover:bg-black">
                <DownloadSimple size={20} aria-hidden="true" />
                <span className="text-left leading-tight">
                  <span className="block text-[10px] text-slate-300">Download on the</span>
                  <span className="block text-sm font-semibold">App Store</span>
                </span>
              </a>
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
                  <div className="mt-0.5 text-sm font-bold">BMW M4 CSL</div>
                  <Photo
                    src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80"
                    fallback="https://picsum.photos/seed/m4-app-card/600/400"
                    alt="Car preview in the Rentcars app"
                    className="mt-2.5 h-32 w-full rounded-lg object-cover"
                  />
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
                <li className="flex items-start gap-2.5"><MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />25566 Hc 1, Glenallen, Alaska, 99588, USA</li>
                <li className="flex items-center gap-2.5"><Phone size={14} aria-hidden="true" />+603 4784 273 12</li>
                <li className="flex items-center gap-2.5"><Envelope size={14} aria-hidden="true" />rentcars@example.com</li>
              </ul>
            </div>
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="mb-4 text-sm font-semibold text-white">{column.title}</h3>
                <ul className="space-y-2.5 text-xs text-slate-400">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a href="#top" className="transition-colors hover:text-white">{link}</a>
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
    </div>
  );
}
