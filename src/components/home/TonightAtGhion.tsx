"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

/**
 * Brand note: "Tonight at Ghion" keeps the archive breathing — the hotel is a
 * place with a programme this evening, not only a place with a past.
 */
type Slot = { time: string; hour: number; title: string; where: string };

const PROGRAMME: Record<"weekday" | "weekend", Slot[]> = {
  weekday: [
    {
      time: "5:00 PM",
      hour: 17,
      title: "Coffee ceremony — Abol, Tona, Baraka",
      where: "Garden terrace",
    },
    {
      time: "7:00 PM",
      hour: 19,
      title: "Dinner service",
      where: "Ghion Restaurant",
    },
    {
      time: "8:30 PM",
      hour: 20.5,
      title: "Live Ethio-jazz set",
      where: "African Jazz Village",
    },
  ],
  weekend: [
    {
      time: "4:00 PM",
      hour: 16,
      title: "Coffee ceremony — Abol, Tona, Baraka",
      where: "Garden terrace",
    },
    {
      time: "6:30 PM",
      hour: 18.5,
      title: "Sunset hour",
      where: "Swimming Bar",
    },
    {
      time: "9:00 PM",
      hour: 21,
      title: "Late Ethio-jazz session",
      where: "African Jazz Village",
    },
  ],
};

export function TonightAtGhion() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(id);
  }, []);

  const day = now?.getDay() ?? 3;
  const slots = day === 5 || day === 6 ? PROGRAMME.weekend : PROGRAMME.weekday;
  // Addis Ababa is UTC+3 — show the hotel's own clock, not the visitor's.
  const addisHour = now
    ? ((now.getUTCHours() + 3) % 24) + now.getUTCMinutes() / 60
    : null;
  const nextIndex =
    addisHour === null ? -1 : slots.findIndex((s) => s.hour > addisHour);

  return (
    <section
      aria-labelledby="tonight-heading"
      className="bg-black px-5 py-16 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3">
          <span className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-white/50">
            <span
              aria-hidden
              className="h-1.5 w-1.5 animate-pulse rounded-full bg-white"
            />
            Live now
          </span>
          <h2
            id="tonight-heading"
            className="mt-4 font-serif text-3xl md:text-4xl"
          >
            Tonight at Ghion
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-white/40">
            Addis Ababa · local time
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-px overflow-hidden border border-white/12 bg-white/12 sm:grid-cols-3 lg:col-span-7">
          {slots.map((s, i) => (
            <li
              key={s.title}
              className={`p-6 transition-colors ${i === nextIndex ? "bg-white text-black" : "bg-black"}`}
            >
              <p
                className={`font-serif text-2xl ${i === nextIndex ? "text-black" : "text-white"}`}
              >
                {s.time}
              </p>
              <p
                className={`mt-3 text-sm leading-snug ${i === nextIndex ? "text-black/80" : "text-white/80"}`}
              >
                {s.title}
              </p>
              <p
                className={`mt-2 text-[10px] uppercase tracking-[0.24em] ${i === nextIndex ? "text-black/55" : "text-white/45"}`}
              >
                {s.where}
              </p>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-2 lg:text-right">
          <Link
            href="/events"
            className="inline-flex min-h-[48px] items-center border border-white/35 px-7 text-[11px] font-medium uppercase tracking-[0.28em] transition-colors hover:border-white hover:bg-white hover:text-black"
          >
            Full programme
          </Link>
        </div>
      </div>
    </section>
  );
}
