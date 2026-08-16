"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { photos } from "@/lib/photos";

type Chapter = {
  eyebrow: string;
  title: string;
  body: string;
  img: string;
  to: "/restaurant" | "/events" | "/about" | "/gallery";
  cta: string;
};

const CHAPTERS: Chapter[] = [
  {
    eyebrow: "Eat & drink",
    title: "Coffee, roasted at your table",
    body: "The full buna ceremony — green beans roasted, ground and brewed in a jebena beside you — plus Ethiopian and international kitchens, Tikule Bar, Unity Bar and the Swimming Bar under the trees.",
    img: photos.lobby,
    to: "/restaurant",
    cta: "Dining & ceremony",
  },
  {
    eyebrow: "The grounds",
    title: "Gardens, pool, sauna and gym",
    body: "Seven hectares of lawn and old jacaranda wrap a spring-fed swimming pool. Massage, sauna and gym sit a short path away, screened from the city by hedge and birdsong.",
    img: photos.gardenPath,
    to: "/events",
    cta: "Wellness & events",
  },
  {
    eyebrow: "After dark",
    title: "African Jazz Village",
    body: "Ethio-jazz lives here. The stage that carried Mulatu Astatke's circle still runs most nights — brass, keys and a room that has not changed its mind since the sixties.",
    img: photos.jazzPerformance,
    to: "/gallery",
    cta: "Enter the archive",
  },
];

/** Alternating full-bleed editorial chapters, Six Senses style. */
export function SsChapters() {
  return (
    <section className="bg-paper">
      {CHAPTERS.map((c, i) => (
        <motion.article
          key={c.title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: [0.19, 1, 0.22, 1] }}
          className="grid items-center gap-10 px-6 py-16 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-24"
        >
          <div
            className={`relative aspect-[5/4] overflow-hidden bg-ink/5 ${i % 2 ? "lg:order-2" : ""}`}
          >
            <img
              src={c.img}
              alt={c.title}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mx-auto max-w-lg">
            <p className="text-[10px] uppercase tracking-[0.42em] text-terra">
              {c.eyebrow}
            </p>
            <h2 className="mt-5 font-serif text-3xl font-light leading-tight text-ink sm:text-[2.5rem]">
              {c.title}
            </h2>
            <p className="mt-6 text-pretty leading-relaxed text-ink/65">
              {c.body}
            </p>
            <Link
              href={c.to}
              className="mt-8 inline-block border-b border-ink/30 pb-1 text-[11px] uppercase tracking-[0.3em] text-ink/70 transition-colors hover:border-terra hover:text-terra"
            >
              {c.cta}
            </Link>
          </div>
        </motion.article>
      ))}
    </section>
  );
}
