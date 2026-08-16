"use client";

import { useState } from "react";
import { PageIntro } from "@/components/PageIntro";
import { Polaroid } from "@/components/Polaroid";
import { Lightbox, type LightboxItem } from "@/components/Lightbox";
import { photos } from "@/lib/photos";
import haileSelassie1953Img from "@/assets/haile-selassie-1953.jpg";
const haileSelassie1953 = haileSelassie1953Img.src;
import { SoundPostcards } from "@/components/signature/SoundPostcards";
import { Panorama360 } from "@/components/signature/Panorama360";

const imperial: LightboxItem[] = [
  {
    src: haileSelassie1953,
    caption: "Haile Selassie I · 1953",
    meta: "GH · PH · 053",
    focal: "50% 15%",
  },
  {
    src: photos.imperialPostcard,
    caption: "Ghion Imperial · postcard",
    meta: "GH · MS · 051",
  },
  { src: photos.gardenPath, caption: "The Gardens", meta: "GH · GD · 004" },
  { src: photos.bungalow1, caption: "Bungalow", meta: "GH · BG · 001" },
];

const modern: LightboxItem[] = [
  {
    src: photos.gardenPool,
    caption: "The gardens and pool",
    meta: "GH · GD · 011",
  },
  {
    src: photos.roomInterior,
    caption: "Guest room interior",
    meta: "GH · RM · 021",
  },
  {
    src: photos.jazzPerformance,
    caption: "African Jazz Village performance",
    meta: "GH · AJV · 031",
  },
  { src: photos.gardenPath, caption: "Garden path", meta: "GH · GD · 004" },
  { src: photos.indoorPool, caption: "The pool", meta: "GH · PL · 041" },
  {
    src: photos.jazzSign,
    caption: "African Jazz Village sign",
    meta: "GH · AJV · 032",
  },
  { src: photos.lobby, caption: "The lobby", meta: "GH · LB · 051" },
  {
    src: photos.bungalow2,
    caption: "Bungalow exterior",
    meta: "GH · BG · 002",
  },
  {
    src: photos.jazzExterior,
    caption: "African Jazz Village exterior",
    meta: "GH · AJV · 033",
  },
];

const all: LightboxItem[] = [...imperial, ...modern];

const gridSpans = [
  "row-span-2 col-span-2",
  "",
  "row-span-2",
  "",
  "col-span-2",
  "",
  "",
  "",
  "col-span-2",
];

function Gallery() {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <>
      <PageIntro
        eyebrow="The Living Archive"
        title="Fragments of a Century"
        lede="Photographs and artefacts gathered across more than seventy years of Ghion, from imperial residence to the hotel of today."
      />

      {/* Archive — scattered polaroids */}
      <section className="py-16 px-6 lg:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-baseline gap-4">
            <h2 className="font-serif text-3xl text-mahogany">
              I. The Imperial Era
            </h2>
            <div className="h-px flex-1 bg-mahogany/15" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-ink/50">
              From 1951
            </span>
          </div>
          <div className="relative h-[560px]">
            {imperial.map((item, i) => {
              const layout = [
                {
                  rotate: -11,
                  className: "absolute top-4 left-[6%] z-10",
                  size: "md" as const,
                },
                {
                  rotate: 5,
                  className: "absolute top-20 left-[32%] z-20",
                  size: "lg" as const,
                },
                {
                  rotate: -3,
                  className: "absolute top-8 right-[8%] z-30",
                  size: "md" as const,
                },
                {
                  rotate: 8,
                  className: "absolute bottom-0 left-[16%] z-40",
                  size: "sm" as const,
                },
              ][i];
              return (
                <button
                  key={item.src + i}
                  onClick={() => setIndex(i)}
                  aria-label={`Open ${item.caption}`}
                  className={`${layout.className} cursor-zoom-in`}
                >
                  <Polaroid
                    src={item.src}
                    caption={item.caption}
                    rotate={layout.rotate}
                    size={layout.size}
                    filter="none"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modern — clean editorial grid */}
      <section className="py-24 px-6 lg:px-10 bg-paper-warm">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex items-baseline gap-4">
            <h2 className="font-serif text-3xl text-mahogany">
              II. The Modern Chapter
            </h2>
            <div className="h-px flex-1 bg-mahogany/15" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-ink/50">
              Today
            </span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 auto-rows-[200px] md:auto-rows-[260px]">
            {modern.map((item, i) => (
              <button
                key={item.src + i}
                onClick={() => setIndex(imperial.length + i)}
                aria-label={`Open ${item.caption}`}
                className={`group relative overflow-hidden cursor-zoom-in ${gridSpans[i] ?? ""}`}
              >
                <img
                  src={item.src}
                  loading="lazy"
                  alt={item.caption}
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.19,1,0.22,1)] group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 bg-mahogany/0 transition-colors duration-700 group-hover:bg-mahogany/25" />
                <span className="pointer-events-none absolute bottom-3 left-3 right-3 text-left text-[10px] uppercase tracking-[0.3em] text-paper opacity-0 translate-y-2 transition-all duration-700 group-hover:opacity-100 group-hover:translate-y-0">
                  {item.caption}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <SoundPostcards />

      <Panorama360 />

      <Lightbox
        items={all}
        index={index}
        onClose={() => setIndex(null)}
        onIndexChange={setIndex}
      />
    </>
  );
}

export default Gallery;
