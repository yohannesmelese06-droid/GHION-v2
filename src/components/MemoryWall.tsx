"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useSpring } from "framer-motion";
import { photos } from "@/lib/photos";
import haileSelassie1953Img from "@/assets/haile-selassie-1953.jpg";
const haileSelassie1953 = haileSelassie1953Img.src;

type Memory = {
  year: string;
  headline: string;
  dateline: string;
  body: string;
  artifact: string;
  artifactCaption: string;
  catalog: string;
};

const memories: Memory[] = [
  {
    year: "1951",
    headline: "The Garden Palace Opens",
    dateline: "Addis Ababa · 1951",
    body: "A private residence commissioned by Emperor Haile Selassie I for Prince Sahle Selassie opens its doors as a hotel, beside what was then the Jubilee Palace. Its gardens earn it a name that endures: the Garden Palace Hotel of East Africa.",
    artifact: photos.imperialPostcard,
    artifactCaption: "Ghion Imperial · postcard",
    catalog: "GH · MS · 051 / A",
  },
  {
    year: "1953",
    headline: "The Emperor's Ethiopia",
    dateline: "Addis Ababa · 1953",
    body: "Emperor Haile Selassie I, photographed in 1953. Through this era Addis Ababa grew into a centre of African diplomacy, and Ghion counted among the city's leading hotels — a hotel of choice for visiting heads of state and envoys.",
    artifact: haileSelassie1953,
    artifactCaption: "Haile Selassie I · 1953",
    catalog: "GH · PH · 053 / I",
  },
  {
    year: "2013",
    headline: "African Jazz Village Launches",
    dateline: "Addis Ababa · 15 November 2013",
    body: "The African Jazz Village, associated with Dr. Mulatu Astatke — the father of Ethio-jazz — launches on the hotel grounds, giving Ghion a permanent stage for Ethiopian music.",
    artifact: photos.jazzExterior,
    artifactCaption: "African Jazz Village",
    catalog: "GH · EV · 013 / AJV",
  },
  {
    year: "2021",
    headline: "The Village, Renewed",
    dateline: "Addis Ababa · 3 July 2021",
    body: "BGI Ethiopia completes a renovation of the African Jazz Village and hands the venue back to Mulatu Astatke, and the music continues in the gardens.",
    artifact: photos.jazzPerformance,
    artifactCaption: "Live at the Village",
    catalog: "GH · EV · 021 / AJV",
  },
];

const EASE = [0.19, 1, 0.22, 1] as const;

function Milestone({
  memory,
  index,
  total,
  onActive,
}: {
  memory: Memory;
  index: number;
  total: number;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  const flip = index % 2 === 1;

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "-15%" }}
      transition={{ staggerChildren: 0.12 }}
      className="grid grid-cols-1 md:grid-cols-5 gap-10 items-start py-20 first:pt-0"
    >
      {/* Artifact */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 60, rotate: flip ? 3 : -4 },
          shown: { opacity: 1, y: 0, rotate: flip ? 2 : -2 },
        }}
        transition={{ duration: 1, ease: EASE }}
        className={`md:col-span-2 ${flip ? "md:order-2" : ""}`}
      >
        <div className="relative bg-white p-3 pb-14 shadow-[0_30px_60px_-20px_rgba(26,21,18,0.45)] ring-1 ring-black/5">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 h-6 w-24 bg-gold-soft/40 backdrop-blur-sm rotate-2" />
          <div className="relative aspect-[4/5] overflow-hidden bg-zinc-200">
            <img
              src={memory.artifact}
              alt={memory.artifactCaption}
              loading="lazy"
              className="h-full w-full object-cover sepia-[0.35] contrast-[1.05]"
            />
            <div
              className="pointer-events-none absolute inset-0 mix-blend-multiply opacity-40"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 30% 30%, rgba(255,240,200,0.2), transparent 60%), radial-gradient(circle at 70% 80%, rgba(60,40,20,0.4), transparent 55%)",
              }}
            />
          </div>
          <figcaption className="absolute bottom-3 left-0 right-0 text-center font-hand text-xl text-ink/60">
            {memory.artifactCaption}
          </figcaption>
        </div>
        <div className="mt-5 text-[10px] uppercase tracking-[0.35em] text-ink/40 tabular-nums">
          Cat. № {memory.catalog}
        </div>
      </motion.div>

      {/* Manuscript */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: 40 },
          shown: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 1, ease: EASE }}
        className={`md:col-span-3 md:pt-6 ${flip ? "md:order-1" : ""}`}
      >
        <div className="text-[10px] uppercase tracking-[0.4em] text-gold mb-4">
          {memory.dateline}
        </div>
        <h3 className="font-serif text-3xl md:text-4xl text-mahogany leading-tight">
          {memory.headline}
        </h3>
        <motion.div
          variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
          transition={{ duration: 1.2, ease: EASE }}
          style={{ transformOrigin: "left" }}
          className="mt-6 gold-rule w-16"
        />
        <p className="mt-6 text-lg leading-relaxed text-ink/75 text-pretty max-w-[54ch]">
          {memory.body}
        </p>
        <div className="mt-10 flex items-center gap-6 text-[10px] uppercase tracking-[0.3em] text-ink/40">
          <span>Ghion Private Archive</span>
          <span className="h-px w-8 bg-ink/20" />
          <span>
            Chapter {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function MemoryWall() {
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 60%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.4,
  });

  return (
    <section className="bg-ivory paper-grain py-32 px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col md:flex-row items-baseline gap-6">
          <div>
            <span className="text-gold text-[11px] font-medium tracking-[0.4em] uppercase">
              The Memory Wall
            </span>
            <h2 className="font-serif text-4xl md:text-5xl mt-3 text-mahogany">
              Every year, an <em className="font-normal">artifact</em>.
            </h2>
          </div>
          <div className="h-px flex-1 bg-gold/25" />
          <p className="max-w-sm text-sm text-ink/60 leading-relaxed">
            Keep scrolling. The archive opens in order — a photograph, a
            headline, a letter — drawn from Ghion's private catalogue.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Year rail — sticky, driven by scroll */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-32">
              <div className="relative flex lg:flex-col gap-6 lg:gap-0 overflow-x-auto lg:overflow-visible pl-6">
                <div className="absolute left-0 top-0 bottom-0 w-px bg-ink/10 hidden lg:block" />
                <motion.div
                  style={{ scaleY: progress, transformOrigin: "top" }}
                  className="absolute left-0 top-0 bottom-0 w-px bg-gold hidden lg:block"
                />
                {memories.map((m, i) => {
                  const isActive = i === active;
                  return (
                    <div key={m.year} className="relative py-3">
                      <span
                        className={`absolute -left-[25px] top-1/2 -translate-y-1/2 h-2 w-2 rounded-full transition-all duration-700 hidden lg:block ${
                          isActive
                            ? "bg-gold scale-125 shadow-[0_0_12px_rgba(197,160,89,0.7)]"
                            : i < active
                              ? "bg-gold/50"
                              : "bg-ink/20"
                        }`}
                      />
                      <span
                        className={`font-serif text-3xl tabular-nums transition-colors duration-700 ${
                          isActive ? "text-mahogany" : "text-ink/25"
                        }`}
                      >
                        {m.year}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Chronological reveal */}
          <div ref={trackRef} className="lg:col-span-9 divide-y divide-gold/15">
            {memories.map((m, i) => (
              <Milestone
                key={m.year}
                memory={m}
                index={i}
                total={memories.length}
                onActive={setActive}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
