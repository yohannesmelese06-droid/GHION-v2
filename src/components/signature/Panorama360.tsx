"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import panoramaImg from "@/assets/garden-panorama.jpg";
const panorama = panoramaImg.src;

/**
 * Brand note: one drag through the garden at dusk does what ten photographs
 * cannot — the guest stands in the grounds before they ever book a room.
 */
export function Panorama360() {
  const [x, setX] = useState(30);
  const drag = useRef<{ startX: number; startVal: number } | null>(null);
  const [hint, setHint] = useState(true);

  const clamp = (v: number) => ((v % 100) + 100) % 100;

  const onDown = (clientX: number) => {
    drag.current = { startX: clientX, startVal: x };
    setHint(false);
  };

  const onMove = useCallback((clientX: number, width: number) => {
    const d = drag.current;
    if (!d) return;
    setX(clamp(d.startVal - ((clientX - d.startX) / width) * 60));
  }, []);

  useEffect(() => {
    const up = () => (drag.current = null);
    window.addEventListener("pointerup", up);
    return () => window.removeEventListener("pointerup", up);
  }, []);

  return (
    <section
      aria-labelledby="pano-heading"
      className="bg-black px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.42em] text-white/45">
              Stand in the grounds
            </p>
            <h2
              id="pano-heading"
              className="mt-4 font-serif text-4xl md:text-5xl"
            >
              360° through the garden
            </h2>
          </div>
          <p className="max-w-[42ch] text-sm leading-relaxed text-white/55">
            Drag to look around seven hectares of imperial garden — the lawns,
            the old trees and the pool the city still calls the Olympic pool.
          </p>
        </div>

        <div
          onPointerDown={(e) => onDown(e.clientX)}
          onPointerMove={(e) => onMove(e.clientX, e.currentTarget.clientWidth)}
          role="img"
          aria-label="Panoramic view of the Ghion Hotel gardens at dusk"
          className="relative mt-10 h-[52vw] max-h-[540px] min-h-[240px] w-full cursor-grab touch-pan-y overflow-hidden border border-white/12 bg-black active:cursor-grabbing"
        >
          <div
            className="absolute inset-y-0 -left-0 w-[300%]"
            style={{
              backgroundImage: `url(${panorama})`,
              backgroundSize: "auto 100%",
              backgroundRepeat: "repeat-x",
              backgroundPosition: `${-x * 12}px center`,
            }}
          />
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/40"
          />
          {hint ? (
            <span className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 border border-white/30 bg-black/60 px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-white/80 backdrop-blur-sm">
              ← Drag to look around →
            </span>
          ) : null}
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={x}
          aria-label="Rotate the garden view"
          onChange={(e) => setX(Number(e.target.value))}
          className="mt-5 w-full accent-white"
        />
      </div>
    </section>
  );
}
