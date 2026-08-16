"use client";

import { motion } from "framer-motion";
import heroGardenImg from "@/assets/hero-garden.jpg";
const heroGarden = heroGardenImg.src;

/**
 * Six Senses–style opener: a single full-bleed frame, a slow drift,
 * one quiet serif statement bottom-left, and a map link.
 *
 * NOTE: this is the single largest, most-stretched image on the site
 * (100svh full-bleed), so it uses the HD garden asset rather than one
 * of our real (but ~600px-wide) Ghion photos, which would look soft at
 * this size. Swap back to `photos.gardenPool` once the hotel supplies
 * real HD exterior/garden photography.
 */
export function SsHero() {
  return (
    <section
      aria-label="Ghion Hotel — welcome"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-shola-deep px-6 pb-16 pt-40 text-parch lg:px-12 lg:pb-24"
    >
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={heroGarden}
          alt=""
          fetchPriority="high"
          className="h-full w-full animate-slow-zoom object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,26,20,0.55)_0%,rgba(36,26,20,0.12)_38%,rgba(36,26,20,0.78)_100%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.19, 1, 0.22, 1] }}
        className="mx-auto w-full max-w-[1400px]"
      >
        <h1 className="max-w-[19ch] text-balance font-serif text-[2.35rem] font-light leading-[1.08] sm:text-5xl lg:text-[4.25rem]">
          Some hotels you visit. Ghion, you remember —
          <span className="italic">
            {" "}
            seven hectares of garden in the heart of Addis.
          </span>
        </h1>
        <a
          href="#location"
          className="mt-10 inline-flex items-center gap-3 border-b border-parch/40 pb-1 text-[11px] uppercase tracking-[0.32em] text-parch/85 transition-colors hover:border-parch hover:text-parch"
        >
          View the grounds on map
          <span aria-hidden>&rsaquo;</span>
        </a>
      </motion.div>
    </section>
  );
}
