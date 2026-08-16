"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import haileSelassie1953Img from "@/assets/haile-selassie-1953.jpg";
const haileSelassie1953 = haileSelassie1953Img.src;
import { photos } from "@/lib/photos";

type Slide = {
  image: string;
  chapter: string;
  title: string;
  caption: string;
};

const SLIDES: Slide[] = [
  {
    image: photos.imperialPostcard,
    chapter: "Chapter I",
    title: "The Birth of Ghion",
    caption:
      "1951 · An imperial residence beside the Jubilee Palace opens as a hotel.",
  },
  {
    image: haileSelassie1953,
    chapter: "Chapter II",
    title: "The Golden Era",
    caption:
      "1953 · Heads of state, diplomats and travellers in a city of diplomacy.",
  },
  {
    image: photos.jazzExterior,
    chapter: "Chapter III",
    title: "An Icon of Addis",
    caption: "2013 · The African Jazz Village opens on the hotel grounds.",
  },
  {
    image: photos.gardenPool,
    chapter: "Today",
    title: "History Becomes Home",
    caption: "The Garden Palace Hotel of East Africa. Step inside.",
  },
];

type OpeningExperienceProps = {
  onComplete: () => void;
};

export function OpeningExperience({ onComplete }: OpeningExperienceProps) {
  const [phase, setPhase] = useState<"loading" | "slides" | "door" | "done">(
    "loading",
  );
  const [slide, setSlide] = useState(0);
  const [soundOn, setSoundOn] = useState(false);
  const audioRef = useRef<{
    ctx: AudioContext;
    stop: () => void;
  } | null>(null);
  const wheelLock = useRef(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const transitionTimer = window.setTimeout(() => setPhase("slides"), 5200);
    return () => {
      window.clearTimeout(transitionTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const finish = useCallback(() => {
    onComplete();
    setPhase("done");
    document.body.style.overflow = "";
    audioRef.current?.stop();
    audioRef.current = null;
  }, [onComplete]);

  const next = useCallback(() => {
    setSlide((s) => Math.min(SLIDES.length - 1, s + 1));
  }, []);
  const prev = useCallback(() => {
    setSlide((s) => Math.max(0, s - 1));
  }, []);

  // Scroll / keyboard / touch lock while slides are active
  useEffect(() => {
    if (phase !== "loading" && phase !== "slides") return;

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (phase !== "slides") return;
      if (wheelLock.current) return;
      wheelLock.current = true;
      window.setTimeout(() => (wheelLock.current = false), 650);
      if (e.deltaY > 0 || e.deltaX > 0) next();
      else if (e.deltaY < 0 || e.deltaX < 0) prev();
    };
    const onKey = (e: KeyboardEvent) => {
      if (phase !== "slides") {
        if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", " "].includes(e.key))
          e.preventDefault();
        return;
      }
      if (
        e.key === "ArrowRight" ||
        e.key === "ArrowDown" ||
        e.key === " " ||
        e.key === "Enter"
      ) {
        e.preventDefault();
        next();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        prev();
      }
    };
    const onTouchStart = (e: TouchEvent) => {
      touchStartX.current = e.touches[0]?.clientX ?? null;
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (phase !== "slides" || touchStartX.current == null) return;
      const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
      touchStartX.current = null;
      if (Math.abs(dx) < 40) return;
      if (dx < 0) next();
      else prev();
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [phase, next, prev]);

  // Ambient audio: vinyl crackle + soft pentatonic tone (requires gesture)
  const enableSound = useCallback(() => {
    if (audioRef.current || typeof window === "undefined") return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = new Ctx();

      // Crackle: filtered noise
      const bufferSize = 2 * ctx.sampleRate;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        // sparse crackle
        const r = Math.random();
        data[i] =
          r < 0.002
            ? (Math.random() * 2 - 1) * 0.9
            : (Math.random() * 2 - 1) * 0.04;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuffer;
      noise.loop = true;
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = "highpass";
      noiseFilter.frequency.value = 1800;
      const noiseGain = ctx.createGain();
      noiseGain.gain.value = 0.08;
      noise.connect(noiseFilter).connect(noiseGain).connect(ctx.destination);
      noise.start();

      // Soft pentatonic drone (A minor pentatonic: A3, C4, D4, E4)
      const freqs = [220, 261.63, 293.66, 329.63];
      const toneGain = ctx.createGain();
      toneGain.gain.value = 0.0;
      toneGain.gain.linearRampToValueAtTime(0.045, ctx.currentTime + 2.2);
      toneGain.connect(ctx.destination);
      const oscs = freqs.map((f, i) => {
        const o = ctx.createOscillator();
        o.type = i === 0 ? "sine" : "triangle";
        o.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.25;
        o.connect(g).connect(toneGain);
        o.start();
        return o;
      });

      audioRef.current = {
        ctx,
        stop: () => {
          try {
            noise.stop();
            oscs.forEach((o) => o.stop());
            ctx.close();
          } catch {
            /* noop */
          }
        },
      };
      setSoundOn(true);
    } catch {
      /* audio unavailable */
    }
  }, []);

  const beginDoorReveal = useCallback(() => {
    setPhase("door");
    window.setTimeout(finish, 1400);
  }, [finish]);

  const isColor = slide === SLIDES.length - 1;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="opening"
          className="fixed inset-0 z-[100] bg-black text-paper overflow-hidden"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          {/* ============ PHASE: LOADING ============ */}
          {phase === "loading" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {/* Gramophone / vinyl */}
              <motion.div
                className="relative"
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              >
                <motion.svg
                  width="220"
                  height="220"
                  viewBox="0 0 220 220"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                >
                  <defs>
                    <radialGradient id="vinyl" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#1a1512" />
                      <stop offset="60%" stopColor="#0a0806" />
                      <stop offset="100%" stopColor="#000" />
                    </radialGradient>
                  </defs>
                  <circle
                    cx="110"
                    cy="110"
                    r="108"
                    fill="url(#vinyl)"
                    stroke="#2a1f18"
                    strokeWidth="1"
                  />
                  {Array.from({ length: 14 }).map((_, i) => (
                    <circle
                      key={i}
                      cx="110"
                      cy="110"
                      r={30 + i * 5.5}
                      fill="none"
                      stroke="rgba(197,160,89,0.06)"
                      strokeWidth="0.6"
                    />
                  ))}
                  <circle cx="110" cy="110" r="28" fill="#c5a059" />
                  <circle cx="110" cy="110" r="26" fill="#8a6d34" />
                  <text
                    x="110"
                    y="106"
                    textAnchor="middle"
                    fill="#f9f6f1"
                    fontFamily="Gilda Display, serif"
                    fontSize="10"
                    letterSpacing="2"
                  >
                    GHION
                  </text>
                  <text
                    x="110"
                    y="120"
                    textAnchor="middle"
                    fill="#f9f6f1"
                    fontFamily="Inter, sans-serif"
                    fontSize="6"
                    letterSpacing="3"
                  >
                    1951
                  </text>
                  <circle cx="110" cy="110" r="3" fill="#1a1512" />
                </motion.svg>
              </motion.div>

              <motion.div
                className="mt-14 flex flex-col items-center"
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
              >
                <div className="h-px w-40 bg-gradient-to-r from-transparent via-gold to-transparent" />
                <h1 className="mt-6 font-serif text-4xl md:text-5xl tracking-[0.35em] text-gold">
                  GHION HOTEL
                </h1>
                <p className="mt-6 font-hand text-xl text-gold-soft/80 tracking-wider">
                  Every legend has a beginning…
                </p>
              </motion.div>

              <button
                onClick={enableSound}
                className="absolute bottom-8 left-8 text-[10px] uppercase tracking-[0.4em] text-paper/50 hover:text-gold transition-colors"
                aria-label="Enable sound"
              >
                {soundOn ? "♪ Sound on" : "♪ Enable sound"}
              </button>
              <button
                onClick={() => setPhase("slides")}
                className="absolute bottom-8 right-8 text-[10px] uppercase tracking-[0.4em] text-paper/50 hover:text-gold transition-colors"
              >
                Skip →
              </button>
            </div>
          )}

          {/* ============ PHASE: SLIDES ============ */}
          {phase === "slides" && (
            <div className="absolute inset-0">
              {/* Slide stack */}
              <div className="relative h-full w-full">
                {SLIDES.map((s, i) => {
                  const active = i === slide;
                  const colorReveal = i === SLIDES.length - 1 && active;
                  return (
                    <motion.div
                      key={i}
                      className="absolute inset-0"
                      initial={false}
                      animate={{ opacity: active ? 1 : 0 }}
                      transition={{ duration: 1.1, ease: [0.19, 1, 0.22, 1] }}
                      style={{ pointerEvents: active ? "auto" : "none" }}
                    >
                      <motion.img
                        src={s.image}
                        alt={s.title}
                        className="h-full w-full object-cover"
                        initial={{
                          scale: 1.08,
                          filter:
                            "grayscale(1) contrast(1.05) brightness(0.75)",
                        }}
                        animate={
                          colorReveal
                            ? {
                                scale: 1,
                                filter:
                                  "grayscale(0) contrast(1.02) brightness(1)",
                              }
                            : {
                                scale: active ? 1 : 1.08,
                                filter:
                                  "grayscale(1) contrast(1.05) brightness(0.75)",
                              }
                        }
                        transition={{
                          duration: colorReveal ? 3.4 : 1.6,
                          ease: "easeOut",
                        }}
                      />
                      {/* Vignette */}
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.75)_100%)]" />
                      {/* Golden sunrise sweep on final slide */}
                      {colorReveal && (
                        <motion.div
                          className="absolute inset-0 pointer-events-none"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 0.6, 0] }}
                          transition={{ duration: 3.2, ease: "easeInOut" }}
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(197,160,89,0) 0%, rgba(217,189,122,0.35) 40%, rgba(197,160,89,0.55) 60%, rgba(58,36,27,0) 100%)",
                          }}
                        />
                      )}
                      {/* Film grain */}
                      <div
                        className="absolute inset-0 opacity-[0.18] mix-blend-overlay pointer-events-none"
                        style={{
                          backgroundImage:
                            "radial-gradient(rgba(255,240,200,0.4) 1px, transparent 1px)",
                          backgroundSize: "3px 3px",
                        }}
                      />
                    </motion.div>
                  );
                })}
              </div>

              {/* Caption block */}
              <div className="absolute inset-x-0 bottom-0 top-auto z-10 pb-24 pt-20 px-8 bg-gradient-to-t from-black/80 to-transparent">
                <div className="mx-auto max-w-3xl text-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                      <p className="text-[10px] uppercase tracking-[0.5em] text-gold/80">
                        {SLIDES[slide].chapter}
                      </p>
                      <h2 className="mt-4 font-serif text-4xl md:text-6xl text-paper leading-tight">
                        {SLIDES[slide].title}
                      </h2>
                      <div className="mx-auto mt-6 h-px w-24 bg-gold" />
                      <p className="mt-6 font-hand text-2xl text-gold-soft/90">
                        {SLIDES[slide].caption}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Top overlay: wordmark + progress */}
              <div className="absolute inset-x-0 top-0 z-10 px-8 pt-8 flex items-center justify-between">
                <p className="font-serif text-sm tracking-[0.35em] text-gold">
                  GHION
                </p>
                <div className="flex items-center gap-3">
                  {SLIDES.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setSlide(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-px transition-all duration-500 ${
                        i === slide
                          ? "w-10 bg-gold"
                          : "w-6 bg-paper/30 hover:bg-paper/60"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[10px] uppercase tracking-[0.4em] text-paper/60">
                  {String(slide + 1).padStart(2, "0")} /{" "}
                  {String(SLIDES.length).padStart(2, "0")}
                </p>
              </div>

              {/* Arrows */}
              <button
                onClick={prev}
                disabled={slide === 0}
                aria-label="Previous chapter"
                className="group absolute left-4 md:left-10 top-1/2 -translate-y-1/2 z-20 p-4 text-paper/70 hover:text-gold disabled:opacity-20 disabled:pointer-events-none transition-colors"
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path
                    d="M30 8 L14 24 L30 40"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                onClick={isColor ? beginDoorReveal : next}
                aria-label={isColor ? "Enter Ghion" : "Next chapter"}
                className="group absolute right-4 md:right-10 top-1/2 -translate-y-1/2 z-20 p-4 text-paper/70 hover:text-gold transition-colors"
              >
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                  <path
                    d="M18 8 L34 24 L18 40"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {/* Bottom controls: enter CTA (only on final) + sound + skip */}
              <div className="absolute inset-x-0 bottom-6 z-20 flex items-center justify-between px-8">
                <button
                  onClick={enableSound}
                  className="text-[10px] uppercase tracking-[0.4em] text-paper/50 hover:text-gold transition-colors"
                >
                  {soundOn ? "♪ Sound on" : "♪ Enable sound"}
                </button>

                {isColor ? (
                  <motion.button
                    onClick={beginDoorReveal}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.6, duration: 1 }}
                    className="group inline-flex items-center gap-4 border border-gold/60 px-8 py-3 text-[11px] uppercase tracking-[0.4em] text-gold hover:bg-gold hover:text-mahogany transition-all"
                  >
                    Enter Ghion
                    <span className="inline-block h-px w-8 bg-current transition-all group-hover:w-12" />
                  </motion.button>
                ) : (
                  <p className="hidden md:block text-[10px] uppercase tracking-[0.4em] text-paper/40">
                    Use ← → or scroll to journey through time
                  </p>
                )}

                <button
                  onClick={finish}
                  className="text-[10px] uppercase tracking-[0.4em] text-paper/50 hover:text-gold transition-colors"
                >
                  Skip intro →
                </button>
              </div>
            </div>
          )}

          {/* ============ PHASE: DOOR REVEAL ============ */}
          {phase === "door" && (
            <div className="absolute inset-0 overflow-hidden">
              {/* The final color image behind the doors */}
              <img
                src={SLIDES[SLIDES.length - 1].image}
                alt=""
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />

              {/* Left door */}
              <motion.div
                className="absolute inset-y-0 left-0 w-1/2 origin-left"
                initial={{ rotateY: 0 }}
                animate={{ rotateY: -95 }}
                transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
                style={{
                  transformStyle: "preserve-3d",
                  perspective: 1600,
                  background:
                    "linear-gradient(90deg, #1a1108 0%, #2a1a10 60%, #3a241b 100%)",
                  boxShadow: "inset -20px 0 60px rgba(0,0,0,0.6)",
                }}
              >
                <div className="absolute inset-6 border border-gold/40" />
                <div className="absolute inset-12 border border-gold/20" />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 h-8 w-2 rounded bg-gold shadow" />
              </motion.div>
              {/* Right door */}
              <motion.div
                className="absolute inset-y-0 right-0 w-1/2 origin-right"
                initial={{ rotateY: 0 }}
                animate={{ rotateY: 95 }}
                transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
                style={{
                  transformStyle: "preserve-3d",
                  perspective: 1600,
                  background:
                    "linear-gradient(270deg, #1a1108 0%, #2a1a10 60%, #3a241b 100%)",
                  boxShadow: "inset 20px 0 60px rgba(0,0,0,0.6)",
                }}
              >
                <div className="absolute inset-6 border border-gold/40" />
                <div className="absolute inset-12 border border-gold/20" />
                <div className="absolute left-4 top-1/2 -translate-y-1/2 h-8 w-2 rounded bg-gold shadow" />
              </motion.div>

              {/* Warm sunrise flare */}
              <motion.div
                className="absolute inset-0 pointer-events-none"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.7, 0] }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
                style={{
                  background:
                    "radial-gradient(circle at center, rgba(217,189,122,0.65), rgba(197,160,89,0.15) 40%, transparent 70%)",
                }}
              />
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
