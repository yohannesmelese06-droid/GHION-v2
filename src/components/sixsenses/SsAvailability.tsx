"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ROOMS } from "@/lib/rooms";

function isoPlus(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

/** White, column-divided availability panel that overlaps the hero. */
export function SsAvailability() {
  const router = useRouter();
  const [arrive, setArrive] = useState(() => isoPlus(1));
  const [depart, setDepart] = useState(() => isoPlus(3));
  const [guests, setGuests] = useState(2);
  const [room, setRoom] = useState(ROOMS[0].slug);

  const label = "block text-[9px] uppercase tracking-[0.32em] text-ink/45";
  const field =
    "mt-2 w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink/35";

  return (
    <section
      aria-label="Check availability"
      className="relative z-20 -mt-14 px-6 lg:px-12"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(
            `/booking?arrive=${encodeURIComponent(arrive)}&depart=${encodeURIComponent(depart)}&guests=${guests}&room=${encodeURIComponent(room)}`,
          );
        }}
        className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-8 gap-y-6 bg-paper p-7 shadow-[0_40px_90px_-50px_rgba(23,16,41,0.55)] lg:grid-cols-[1fr_1fr_0.7fr_1.3fr_auto] lg:items-end lg:gap-0 lg:divide-x lg:divide-ink/10 lg:p-0"
      >
        <div className="lg:px-8 lg:py-7">
          <label className={label} htmlFor="av-in">
            Check in
          </label>
          <input
            id="av-in"
            type="date"
            value={arrive}
            min={isoPlus(0)}
            onChange={(e) => setArrive(e.target.value)}
            className={field}
          />
        </div>
        <div className="lg:px-8 lg:py-7">
          <label className={label} htmlFor="av-out">
            Check out
          </label>
          <input
            id="av-out"
            type="date"
            value={depart}
            min={arrive}
            onChange={(e) => setDepart(e.target.value)}
            className={field}
          />
        </div>
        <div className="lg:px-8 lg:py-7">
          <label className={label} htmlFor="av-guests">
            Guests
          </label>
          <input
            id="av-guests"
            type="number"
            min={1}
            max={8}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className={field}
          />
        </div>
        <div className="col-span-2 lg:col-span-1 lg:px-8 lg:py-7">
          <label className={label} htmlFor="av-room">
            Accommodation
          </label>
          <select
            id="av-room"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
            className={field}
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
          className="col-span-2 min-h-[56px] bg-terra px-10 text-[11px] uppercase tracking-[0.3em] text-paper transition-colors hover:bg-shola lg:col-span-1 lg:h-full lg:self-stretch"
        >
          Check availability
        </button>
      </form>
    </section>
  );
}
