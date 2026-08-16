"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { photos } from "@/lib/photos";
import { ROOMS } from "@/lib/rooms";

function isoPlus(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

/** Compact availability bar — reused in the hero and pinned on mobile. */
export function BookingBar({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [arrive, setArrive] = useState(() => isoPlus(1));
  const [depart, setDepart] = useState(() => isoPlus(3));
  const [guests, setGuests] = useState(2);
  const [room, setRoom] = useState(ROOMS[0].slug);

  const field =
    "w-full bg-transparent py-2 text-sm text-parch outline-none [color-scheme:dark] placeholder:text-parch/40";
  const label = "block text-[9px] uppercase tracking-[0.3em] text-brass-soft";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(
          `/booking?arrive=${encodeURIComponent(arrive)}&depart=${encodeURIComponent(depart)}&guests=${guests}&room=${encodeURIComponent(room)}`,
        );
      }}
      className={`grid grid-cols-2 gap-x-6 gap-y-4 border border-parch/15 bg-shola-deep/80 p-5 backdrop-blur-md lg:grid-cols-[1fr_1fr_0.7fr_1.2fr_auto] lg:items-end lg:gap-5 ${
        compact ? "" : "shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]"
      }`}
    >
      <div>
        <label className={label} htmlFor="bb-arrive">
          Check in
        </label>
        <input
          id="bb-arrive"
          type="date"
          value={arrive}
          min={isoPlus(0)}
          onChange={(e) => setArrive(e.target.value)}
          className={field}
        />
      </div>
      <div>
        <label className={label} htmlFor="bb-depart">
          Check out
        </label>
        <input
          id="bb-depart"
          type="date"
          value={depart}
          min={arrive}
          onChange={(e) => setDepart(e.target.value)}
          className={field}
        />
      </div>
      <div>
        <label className={label} htmlFor="bb-guests">
          Guests
        </label>
        <input
          id="bb-guests"
          type="number"
          min={1}
          max={8}
          value={guests}
          onChange={(e) => setGuests(Number(e.target.value))}
          className={field}
        />
      </div>
      <div className="col-span-2 lg:col-span-1">
        <label className={label} htmlFor="bb-room">
          Room
        </label>
        <select
          id="bb-room"
          value={room}
          onChange={(e) => setRoom(e.target.value)}
          className={`${field} [&>option]:text-basalt`}
        >
          {ROOMS.map((r) => (
            <option key={r.slug} value={r.slug}>
              {r.name}
            </option>
          ))}
        </select>
      </div>
      <button
        type="submit"
        className="col-span-2 min-h-[52px] bg-brass px-8 text-[11px] font-medium uppercase tracking-[0.28em] text-shola-deep transition-colors duration-300 hover:bg-brass-soft lg:col-span-1"
      >
        Check Availability
      </button>
    </form>
  );
}

/**
 * Hero: the gate. Two brass-edged panels part on load, continuing the intro's
 * "archive unsealing" moment instead of cutting to a new page.
 */
export function HeroGate() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setOpen(true), 120);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <section
      aria-label="Ghion Hotel — welcome"
      className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-shola-deep px-5 pb-10 pt-32 text-parch sm:px-8 lg:px-12"
    >
      <div aria-hidden className="absolute inset-0 -z-20">
        <img
          src={photos.gardenPool}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full animate-slow-zoom object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(36,26,20,0.92)_0%,rgba(42,24,16,0.35)_40%,rgba(36,26,20,0.96)_100%)]" />
      </div>

      {/* Gate panels */}
      <motion.div
        aria-hidden
        initial={{ x: 0 }}
        animate={{ x: open ? "-101%" : 0 }}
        transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-1/2 border-r border-brass/50 bg-basalt"
      />
      <motion.div
        aria-hidden
        initial={{ x: 0 }}
        animate={{ x: open ? "101%" : 0 }}
        transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 border-l border-brass/50 bg-basalt"
      />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 1.1, ease: [0.19, 1, 0.22, 1] }}
        className="mx-auto w-full max-w-7xl"
      >
        <p className="text-[10px] font-medium uppercase tracking-[0.42em] text-brass-soft">
          Addis Ababa · Since 1951
        </p>
        <h1 className="mt-6 max-w-[16ch] text-balance font-serif text-[2.5rem] leading-[1.03] sm:text-6xl xl:text-[5rem]">
          Sleep inside the{" "}
          <span className="italic text-brass-soft">garden palace</span>
        </h1>
        <p className="mt-6 max-w-lg text-pretty text-base leading-relaxed text-parch/75">
          Commissioned by Emperor Haile Selassie I beside the Jubilee Palace and
          opened to guests in 1951 — seven hectares of garden in the middle of
          the capital.
        </p>
        <div className="mt-10">
          <BookingBar />
        </div>
      </motion.div>
    </section>
  );
}
