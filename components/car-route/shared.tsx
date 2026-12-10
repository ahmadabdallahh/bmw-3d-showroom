"use client";

import { Component, useState, type ErrorInfo, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Car } from "@phosphor-icons/react";

export const BRAND = "#1572D3";

export const NAV_LINKS = [
  { label: "Become a renter", href: "#how-it-works" },
  { label: "Rental deals", href: "#popular-deals" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Why choose us", href: "#why-choose-us" },
];

export const FEATURES = [
  {
    icon: "CurrencyDollar",
    title: "Best price guaranteed",
    body: "Find a lower price and we refund the difference in full.",
  },
  {
    icon: "UserCircle",
    title: "Experienced drivers",
    body: "Need a driver? We have qualified drivers ready for every booking.",
  },
  {
    icon: "Clock",
    title: "24 hour delivery",
    body: "Book at any hour and we bring the car straight to you.",
  },
  {
    icon: "Headset",
    title: "24/7 support",
    body: "Our support team answers questions whenever they come up.",
  },
] as const;

export const DEALS = [
  {
    name: "Jaguar XE L P250",
    rating: "4.8",
    reviews: "2,436 reviews",
    passengers: "4 Passengers",
    transmission: "Automatic",
    air: "Air conditioning",
    doors: "4 Doors",
    price: "$1,800",
    image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80",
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
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/huracan-rental/600/400",
  },
];

export const TESTIMONIALS = [
  {
    quote: "I feel secure using Rentcars. The support team is responsive and the driver always arrives on time.",
    name: "Charlie Johnson",
    place: "New York, US",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/charlie-rentcars/600/600",
  },
  {
    quote: "I have rented with Rentcars for years. Every question gets a quick answer and the cars are ready on schedule.",
    name: "Emma Wilson",
    place: "California, US",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80",
    fallback: "https://picsum.photos/seed/emma-rentcars/600/600",
  },
];

export const FOOTER_COLUMNS = [
  { title: "Our Product", links: ["Career", "Car", "Packages", "Features", "Priceline"] },
  { title: "Resources", links: ["Download", "Help Centre", "Guides", "Partner Network", "Developer"] },
  { title: "About Rentcars", links: ["Why choose us", "Our Story", "Investor Relations", "Press Center", "Advertise"] },
];

export function Photo({ src, fallback, alt, className, sizes = "(max-width: 768px) 100vw, 50vw" }: {
  src: string;
  fallback: string;
  alt: string;
  className: string;
  sizes?: string;
}) {
  // Why: derive the failed source during render instead of syncing in an effect.
  const [failed, setFailed] = useState(false);
  const source = failed ? fallback : src;

  return (
    <Image alt={alt}
      src={source}
      fill
      sizes={sizes}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

class ViewerBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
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
            <code className="font-mono text-[#1572D3]">public/models/bmw.glb</code> exists and reload the page.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

export function Logo() {
  return (
    <Link href="#top" className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight text-[#1572D3]">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1572D3] text-white">
        <Car size={16} weight="bold" aria-hidden="true" />
      </span>
      <span>RENTCARS</span>
    </Link>
  );
}

export { ViewerBoundary };
