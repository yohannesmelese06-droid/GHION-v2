"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Brand note: a stage light sweeping a dark room — the cursor becomes the
 * follow-spot, revealing the jazz village the way the venue reveals itself.
 * Pointer-fine only; no-ops on touch and with reduced motion.
 */
export function SpotlightArea({
  children,
  className = "",
  radius = 320,
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(fine && !still);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        setPos({ x: e.clientX - r.left, y: e.clientY - r.top });
      });
    };
    const onLeave = () => setPos(null);
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  const mask = pos
    ? `radial-gradient(${radius}px circle at ${pos.x}px ${pos.y}px, rgba(0,0,0,0) 0%, rgba(0,0,0,0.35) 55%, rgba(0,0,0,0.72) 100%)`
    : "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55))";

  return (
    <div ref={ref} className={`relative isolate ${className}`}>
      {children}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-[1] transition-[background] duration-200"
        style={{ background: mask }}
      />
      {enabled && pos ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[2] mix-blend-soft-light"
          style={{
            background: `radial-gradient(${radius * 0.8}px circle at ${pos.x}px ${pos.y}px, rgba(255,255,255,0.35), rgba(255,255,255,0) 70%)`,
          }}
        />
      ) : null}
    </div>
  );
}
