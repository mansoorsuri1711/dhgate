"use client";

import Image from "next/image";
import HoneycombBackground from "@/components/HoneycombBackground";
import TrackingWidget from "@/components/TrackingWidget";
import { BRAND, IMAGES } from "@/lib/siteConfig";

export default function HomeHero() {
  return (
    <section className="relative min-h-[min(92vh,820px)] overflow-hidden text-white">
      <HoneycombBackground />

      <div className="relative z-10 mx-auto flex min-h-[min(92vh,820px)] max-w-4xl flex-col items-center justify-center px-4 pb-16 pt-14 text-center md:px-6 md:pt-20">
        <Image
          src={IMAGES.brandLogo}
          alt={`${BRAND.name} logo`}
          width={96}
          height={96}
          priority
          className="mb-6 rounded-2xl shadow-lift"
        />

        <h1 className="font-display text-4xl font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl md:text-6xl">
          <span className="text-white">DH</span>
          <span className="text-brand">gate</span>
          <span className="ml-2 text-white sm:ml-3">Tracking</span>
        </h1>

        <p className="mt-3 max-w-xl text-lg text-white/90 md:text-xl">
          Paste the tracking number from My Orders. Follow DHLink and last-mile updates.
        </p>

        <p className="mt-2 text-sm font-medium tracking-wide text-white/70">
          dhgatetracking.org
        </p>

        <div className="mt-8 w-full max-w-xl">
          <TrackingWidget />
        </div>

        <div
          className="mt-8 h-px w-full max-w-xl opacity-50"
          style={{
            background:
              "linear-gradient(90deg, transparent 8%, rgba(255,193,7,0.45) 35%, rgba(255,193,7,0.7) 50%, rgba(255,193,7,0.45) 65%, transparent 92%)",
          }}
          aria-hidden
        />
      </div>
    </section>
  );
}
