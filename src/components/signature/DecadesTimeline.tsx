"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";

/**
 * Brand note: the Decades Timeline is the archive drawer sliding open — a
 * stage light travelling down seventy years of Ghion, one milestone at a time.
 */
const MILESTONES = [
  {
    year: "Before 1951",
    title: "An imperial residence",
    body: "Commissioned by Emperor Haile Selassie I for Prince Sahle Selassie, beside the Jubilee Palace.",
  },
  {
    year: "1951",
    title: "The doors open",
    body: "The residence becomes a hotel and earns its name: the Garden Palace Hotel of East Africa.",
  },
  {
    year: "1960s",
    title: "A city of diplomacy",
    body: "As Addis Ababa becomes the seat of African diplomacy, Ghion hosts heads of state and delegations.",
  },
  {
    year: "2013",
    title: "African Jazz Village",
    body: "The venue associated with Dr. Mulatu Astatke opens on the hotel grounds on 15 November 2013.",
  },
  {
    year: "2021",
    title: "The stage restored",
    body: "BGI Ethiopia renovates the African Jazz Village and hands it back to Mulatu Astatke on 3 July 2021.",
  },
  {
    year: "Today",
    title: "Still playing",
    body: "Seven hectares of garden, the old bungalows, the pool — and live Ethio-jazz across the lawn.",
  },
];

export function DecadesTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 20,
    mass: 0.4,
  });
  const height = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section
      aria-labelledby="decades-heading"
      className="bg-black px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <p className="text-[10px] uppercase tracking-[0.42em] text-white/45">
          Scroll the archive
        </p>
        <h2
          id="decades-heading"
          className="mt-5 font-serif text-4xl md:text-5xl"
        >
          Seven decades, one long take
        </h2>

        <div ref={ref} className="relative mt-16 pl-10 sm:pl-16">
          <span
            aria-hidden
            className="absolute left-[3px] top-0 h-full w-px bg-white/15 sm:left-[11px]"
          />
          <motion.span
            aria-hidden
            style={{ height: reduce ? "100%" : height }}
            className="absolute left-[3px] top-0 w-px bg-white sm:left-[11px]"
          />

          <ol className="space-y-16">
            {MILESTONES.map((m) => (
              <motion.li
                key={m.year}
                initial={reduce ? false : { opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
                className="relative"
              >
                <span
                  aria-hidden
                  className="absolute -left-10 top-2 h-2 w-2 rounded-full bg-white shadow-[0_0_0_6px_rgba(255,255,255,0.12)] sm:-left-16 sm:ml-2"
                />
                <p className="font-serif text-2xl text-white/60">{m.year}</p>
                <h3 className="mt-2 font-serif text-2xl md:text-3xl">
                  {m.title}
                </h3>
                <p className="mt-3 max-w-[58ch] text-pretty leading-relaxed text-white/65">
                  {m.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
