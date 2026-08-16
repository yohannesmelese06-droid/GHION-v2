"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Brand note: the Time Machine turns Ghion's history from something you read
 * into something you physically drag — the guest performs the passage of time.
 */
export type TimeMachineSide = {
  src: string;
  year: string;
  note: string;
};

export function TimeMachineSlider({
  before,
  after,
  label,
}: {
  before: TimeMachineSide;
  after: TimeMachineSide;
  label: string;
}) {
  const [pos, setPos] = useState(50);
  const frame = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const move = useCallback((clientX: number) => {
    const el = frame.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)));
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => dragging.current && move(e.clientX);
    const onUp = () => (dragging.current = false);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [move]);

  return (
    <figure className="w-full">
      <div
        ref={frame}
        onPointerDown={(e) => {
          dragging.current = true;
          move(e.clientX);
        }}
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden bg-black touch-pan-y"
      >
        <img
          src={after.src}
          alt={`${label} today`}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        >
          <img
            src={before.src}
            alt={`${label} in ${before.year}`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover grayscale contrast-125 sepia-[0.15]"
          />
          <span className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-40 paper-grain" />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-4 top-4 bg-black/70 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-white">
          {before.year}
        </span>
        <span className="pointer-events-none absolute right-4 top-4 bg-white/85 px-3 py-1 text-[10px] uppercase tracking-[0.3em] text-black">
          {after.year}
        </span>

        {/* Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-px bg-white/90"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/80 bg-black/70 text-white backdrop-blur-sm">
            <span aria-hidden className="text-xs tracking-[0.2em]">
              ‹ ›
            </span>
          </span>
        </div>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        aria-label={`Reveal ${label} between ${before.year} and ${after.year}`}
        onChange={(e) => setPos(Number(e.target.value))}
        className="mt-4 w-full accent-black"
      />

      <figcaption className="mt-3 grid grid-cols-1 gap-3 text-sm text-basalt/65 sm:grid-cols-2">
        <span>
          <strong className="font-serif text-base text-basalt">
            {before.year}
          </strong>{" "}
          — {before.note}
        </span>
        <span className="sm:text-right">
          <strong className="font-serif text-base text-basalt">
            {after.year}
          </strong>{" "}
          — {after.note}
        </span>
      </figcaption>
    </figure>
  );
}
