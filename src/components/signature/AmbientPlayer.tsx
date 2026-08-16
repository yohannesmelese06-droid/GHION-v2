"use client";

import { useEffect, useRef, useState } from "react";
import { startAmbientJazz, type AmbientHandle } from "@/lib/ambient-audio";

/**
 * Brand note: Ghion's grounds have carried live Ethio-jazz for decades — this
 * lets the room follow you through the site. Strictly opt-in, never autoplay.
 */
export function AmbientPlayer() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const handle = useRef<AmbientHandle | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => handle.current?.stop();
  }, []);

  const toggle = () => {
    if (playing) {
      handle.current?.stop();
      handle.current = null;
      setPlaying(false);
      return;
    }
    handle.current = startAmbientJazz(volume);
    setPlaying(Boolean(handle.current));
    setOpen(true);
  };

  if (!mounted) return null;

  return (
    <div className="fixed bottom-5 left-5 z-[80] flex items-center gap-2 print:hidden">
      <button
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={
          playing ? "Pause Ethio-jazz ambience" : "Play Ethio-jazz ambience"
        }
        className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-black/85 text-white backdrop-blur-sm transition-colors hover:border-white/70"
      >
        <span
          aria-hidden
          className={`flex h-6 w-6 items-center justify-center rounded-full border border-white/40 text-[9px] ${
            playing ? "animate-[spin_3s_linear_infinite]" : ""
          }`}
        >
          {playing ? "❚❚" : "▶"}
        </span>
      </button>

      <div
        className={`flex items-center gap-3 overflow-hidden rounded-full border border-white/20 bg-black/85 py-2 text-white backdrop-blur-sm transition-all duration-500 ${
          open
            ? "max-w-[220px] px-4 opacity-100"
            : "max-w-0 border-transparent px-0 opacity-0"
        }`}
      >
        <span className="whitespace-nowrap text-[9px] uppercase tracking-[0.28em] text-white/60">
          Ethio-jazz
        </span>
        <input
          type="range"
          min={0}
          max={100}
          value={volume * 100}
          aria-label="Ambience volume"
          onChange={(e) => {
            const v = Number(e.target.value) / 100;
            setVolume(v);
            handle.current?.setVolume(v);
          }}
          className="w-20 accent-white"
        />
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Hide volume control"
          className="text-white/50 transition-colors hover:text-white"
        >
          ×
        </button>
      </div>
    </div>
  );
}
