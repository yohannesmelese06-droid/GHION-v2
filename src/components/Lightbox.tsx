"use client";

import { useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type LightboxItem = {
  src: string;
  caption: string;
  meta?: string;
  /** CSS object-position for the thumbnail crop — set for portrait photos
   * (e.g. a face near the top of the frame) so the filmstrip's landscape
   * thumbnail box doesn't center-crop through the subject. */
  focal?: string;
};

type Props = {
  items: LightboxItem[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
};

const EASE = [0.19, 1, 0.22, 1] as const;

export function Lightbox({ items, index, onClose, onIndexChange }: Props) {
  const open = index !== null;

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndexChange((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndexChange],
  );

  // Lazy-preload the neighbouring plates so navigation never stutters.
  useEffect(() => {
    if (index === null) return;
    [1, -1].forEach((d) => {
      const next = items[(index + d + items.length) % items.length];
      if (!next) return;
      const img = new Image();
      img.src = next.src;
    });
  }, [index, items]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, go, onClose]);

  const current = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="fixed inset-0 z-[120] flex flex-col bg-black/95 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.caption}
        >
          {/* film grain */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.10] mix-blend-overlay"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255,240,200,0.5) 1px, transparent 1px)",
              backgroundSize: "3px 3px",
            }}
          />

          <div className="flex items-center justify-between px-6 lg:px-10 py-6 text-[10px] uppercase tracking-[0.35em] text-paper/60">
            <span className="tabular-nums">
              Plate {String(index! + 1).padStart(2, "0")} /{" "}
              {String(items.length).padStart(2, "0")}
            </span>
            <button
              onClick={onClose}
              className="text-gold hover:text-paper transition-colors tracking-[0.35em]"
            >
              Close
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-16 pb-4">
            <button
              aria-label="Previous"
              onClick={() => go(-1)}
              className="group absolute left-2 sm:left-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 hover:border-gold hover:bg-gold/10"
            >
              <span className="block h-px w-6 bg-gold transition-all group-hover:w-8" />
              <span className="absolute left-4 h-2 w-2 -rotate-45 border-b border-l border-gold" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={current.src}
                initial={{ opacity: 0, scale: 0.97, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.02, y: -12 }}
                transition={{ duration: 0.6, ease: EASE }}
                className="max-h-full w-full max-w-4xl"
              >
                <div className="bg-paper/95 p-3 pb-12 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]">
                  <img
                    src={current.src}
                    alt={current.caption}
                    className="mx-auto max-h-[62vh] w-full object-contain bg-black"
                  />
                  <figcaption className="mt-4 flex items-baseline justify-between px-1 text-[10px] uppercase tracking-[0.3em] text-ink/50">
                    <span className="font-hand text-xl normal-case tracking-normal text-ink/70">
                      {current.caption}
                    </span>
                    <span className="tabular-nums">
                      {current.meta ?? "Ghion Archive"}
                    </span>
                  </figcaption>
                </div>
              </motion.figure>
            </AnimatePresence>

            <button
              aria-label="Next"
              onClick={() => go(1)}
              className="group absolute right-2 sm:right-6 z-10 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 text-gold transition-all duration-500 hover:border-gold hover:bg-gold/10"
            >
              <span className="block h-px w-6 bg-gold transition-all group-hover:w-8" />
              <span className="absolute right-4 h-2 w-2 rotate-[135deg] border-b border-l border-gold" />
            </button>
          </div>

          {/* filmstrip */}
          <div className="flex gap-2 overflow-x-auto px-6 lg:px-10 py-5 border-t border-gold/15">
            {items.map((it, i) => (
              <button
                key={it.src + i}
                onClick={() => onIndexChange(i)}
                aria-label={it.caption}
                className={`relative h-14 w-20 shrink-0 overflow-hidden transition-all duration-500 ${
                  i === index
                    ? "ring-1 ring-gold opacity-100"
                    : "opacity-40 hover:opacity-80"
                }`}
              >
                <img
                  src={it.src}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: it.focal ?? "50% 50%" }}
                />
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
