"use client";

import type { CSSProperties } from "react";
import { motion } from "framer-motion";

type PolaroidProps = {
  src: string;
  caption: string;
  rotate?: number;
  size?: "sm" | "md" | "lg";
  filter?: "sepia" | "bw" | "none";
  className?: string;
  style?: CSSProperties;
  catalog?: string;
  tape?: boolean;
  /** Aspect ratio of the photo window. Portrait keeps faces uncropped. */
  frame?: "square" | "portrait";
  /** `contain` guarantees the full subject stays visible at every viewport. */
  fit?: "cover" | "contain";
};

const frames = {
  square: "aspect-square",
  portrait: "aspect-[3/4]",
};

const sizes = {
  sm: "w-44 sm:w-48",
  md: "w-52 sm:w-60",
  lg: "w-60 sm:w-72",
};

const filters = {
  sepia: "sepia-[0.4] contrast-[1.05] saturate-75",
  bw: "grayscale contrast-110",
  none: "",
};

function catalogFrom(caption: string): string {
  let hash = 0;
  for (let i = 0; i < caption.length; i++)
    hash = (hash * 31 + caption.charCodeAt(i)) | 0;
  const n = (Math.abs(hash) % 900) + 100;
  const letters = ["A", "B", "C", "D", "E"];
  return `GH · ${letters[Math.abs(hash) % letters.length]} · ${n}`;
}

export function Polaroid({
  src,
  caption,
  rotate = 0,
  size = "md",
  filter = "sepia",
  className = "",
  style,
  catalog,
  tape = true,
  frame = "square",
  fit = "cover",
}: PolaroidProps) {
  const cat = catalog ?? catalogFrom(caption);
  return (
    <motion.figure
      initial={{ opacity: 0, y: 40, rotate: rotate * 0.3, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, rotate, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
      whileHover={{ rotate: 0, scale: 1.04, zIndex: 30 }}
      className={`relative bg-white p-3 pb-14 shadow-[0_20px_45px_-15px_rgba(26,21,18,0.4)] ring-1 ring-black/5 ${sizes[size]} ${className}`}
      style={style}
    >
      {tape && (
        <span
          aria-hidden
          className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-16 bg-gold-soft/35 rotate-[3deg] shadow-sm"
        />
      )}
      <div className={`relative overflow-hidden bg-[#e9e3d6] ${frames[frame]}`}>
        <img
          src={src}
          alt={caption}
          loading="lazy"
          className={`h-full w-full ${fit === "contain" ? "object-contain object-top" : "object-cover"} ${filters[filter]}`}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-30 mix-blend-multiply"
          style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, rgba(255,240,200,0.2), transparent 60%), radial-gradient(circle at 70% 80%, rgba(60,40,20,0.35), transparent 55%)",
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.12] mix-blend-overlay"
          style={{
            backgroundImage:
              "radial-gradient(rgba(0,0,0,0.6) 1px, transparent 1px), radial-gradient(rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "3px 3px, 5px 5px",
          }}
        />
      </div>
      <figcaption className="absolute bottom-6 left-1/2 -translate-x-1/2 font-hand text-xl text-ink/60 whitespace-nowrap">
        {caption}
      </figcaption>
      <div className="absolute bottom-1.5 left-3 right-3 flex justify-between text-[8px] uppercase tracking-[0.25em] text-ink/35 tabular-nums">
        <span>Ghion Archive</span>
        <span>{cat}</span>
      </div>
    </motion.figure>
  );
}
