"use client";

import { useEffect, useRef, useState } from "react";
import {
  playPostcard,
  type AmbientHandle,
  type PostcardSound,
} from "@/lib/ambient-audio";
import { photos } from "@/lib/photos";

/**
 * Brand note: sound postcards let the archive speak — a photograph of the
 * garden is a document; birds over the garden is a memory.
 */
const CARDS: {
  src: string;
  title: string;
  sound: PostcardSound;
  caption: string;
}[] = [
  {
    src: photos.gardenPath,
    title: "The gardens",
    sound: "garden",
    caption: "Birdsong under the old trees",
  },
  {
    src: photos.gardenPool,
    title: "The pool",
    sound: "fountain",
    caption: "Water on stone",
  },
  {
    src: photos.jazzSign,
    title: "African Jazz Village",
    sound: "saxophone",
    caption: "A horn warming up",
  },
  {
    src: photos.lobby,
    title: "The lobby",
    sound: "lobby",
    caption: "Evening murmur",
  },
];

export function SoundPostcards() {
  const [active, setActive] = useState<number | null>(null);
  const handle = useRef<AmbientHandle | null>(null);

  useEffect(() => () => handle.current?.stop(), []);

  const toggle = (i: number, sound: PostcardSound) => {
    handle.current?.stop();
    if (active === i) {
      handle.current = null;
      setActive(null);
      return;
    }
    handle.current = playPostcard(sound);
    setActive(i);
    window.setTimeout(
      () => setActive((cur) => (cur === i ? null : cur)),
      11_000,
    );
  };

  return (
    <section
      aria-labelledby="postcards-heading"
      className="bg-black px-6 py-24 text-white lg:px-10"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-baseline gap-4">
          <h2 id="postcards-heading" className="font-serif text-3xl">
            III. Sound Postcards
          </h2>
          <div className="h-px flex-1 bg-white/15" />
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/45">
            Tap to listen
          </span>
        </div>
        <p className="mb-10 max-w-[60ch] text-sm leading-relaxed text-white/60">
          Four corners of Ghion, recorded as short ambiences. Press a card and
          the archive plays for a few seconds.
        </p>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {CARDS.map((c, i) => (
            <button
              key={c.title}
              type="button"
              onClick={() => toggle(i, c.sound)}
              aria-pressed={active === i}
              className="group relative aspect-[4/5] overflow-hidden border border-white/15 text-left"
            >
              <img
                src={c.src}
                alt={c.title}
                loading="lazy"
                decoding="async"
                className={`h-full w-full object-cover grayscale transition-all duration-700 ${
                  active === i
                    ? "scale-105 grayscale-0 brightness-110"
                    : "group-hover:scale-105"
                }`}
              />
              <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
              <span className="pointer-events-none absolute inset-x-3 bottom-3">
                <span className="block font-serif text-lg">{c.title}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-[0.24em] text-white/55">
                  {active === i ? "Playing…" : c.caption}
                </span>
              </span>
              <span
                aria-hidden
                className={`pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/50 text-[10px] ${
                  active === i ? "bg-white text-black" : "bg-black/50"
                }`}
              >
                {active === i ? "❚❚" : "♪"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
