"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useMemo, useRef } from "react";

/**
 * Brand note: a reservation at Ghion is an entry in the hotel's ledger — the
 * confirmation is stamped into the archive rather than "submitted to a form".
 */
export type ArchiveCardData = {
  name: string;
  email: string;
  arrive: string;
  depart: string;
  nights: number;
  guests: number;
  roomName: string;
  roomSlug: string;
  estimate: number;
};

function chapterCode(slug: string, arrive: string) {
  const initials = slug
    .split("-")
    .map((p) => p[0])
    .join("")
    .toUpperCase();
  const year = arrive.slice(0, 4) || new Date().getFullYear();
  const seq = String((Math.abs(hash(slug + arrive)) % 900) + 100);
  return `GH·${year}·${initials}${seq}`;
}

function hash(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}

export function ReserveYourChapter({ data }: { data: ArchiveCardData }) {
  const reduce = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const code = useMemo(
    () => chapterCode(data.roomSlug, data.arrive),
    [data.roomSlug, data.arrive],
  );
  const first = data.name.split(" ")[0] || "traveller";

  return (
    <div className="text-center">
      <motion.p
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-[10px] uppercase tracking-[0.4em] text-basalt/50"
      >
        Recorded in the ledger
      </motion.p>

      <motion.div
        ref={cardRef}
        initial={reduce ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.19, 1, 0.22, 1] }}
        className="relative mx-auto mt-8 max-w-md border border-basalt/20 bg-parch p-8 text-left shadow-[0_30px_60px_-40px_rgba(0,0,0,0.6)] print:shadow-none"
      >
        <span className="paper-grain pointer-events-none absolute inset-0 opacity-60" />

        {/* the stamp */}
        <motion.span
          aria-hidden
          initial={reduce ? false : { scale: 2.4, opacity: 0, rotate: -22 }}
          animate={{ scale: 1, opacity: 0.85, rotate: -14 }}
          transition={{ delay: 0.5, duration: 0.45, ease: [0.3, 1.4, 0.5, 1] }}
          className="absolute -right-2 top-6 rotate-[-14deg] border-[3px] border-basalt/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-basalt/70"
        >
          Recorded
        </motion.span>

        <p className="relative text-[10px] uppercase tracking-[0.32em] text-basalt/45">
          Ghion Hotel · Addis Ababa · est. 1951
        </p>
        <h2 className="relative mt-5 font-serif text-3xl leading-tight text-basalt">
          Your stay has been recorded, {first}.
        </h2>
        <p className="relative mt-3 font-mono text-sm tracking-[0.2em] text-basalt/70">
          Chapter {code}
        </p>

        <dl className="relative mt-7 space-y-2 border-t border-basalt/15 pt-6 text-sm text-basalt/75">
          <div className="flex justify-between">
            <dt>Category</dt>
            <dd>{data.roomName}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Arrive</dt>
            <dd>{data.arrive}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Depart</dt>
            <dd>{data.depart}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Nights</dt>
            <dd>{data.nights}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Guests</dt>
            <dd>{data.guests}</dd>
          </div>
          <div className="flex justify-between border-t border-basalt/15 pt-3 font-serif text-lg text-basalt">
            <dt>Estimate</dt>
            <dd>${data.estimate}</dd>
          </div>
        </dl>

        <p className="relative mt-6 text-[11px] leading-relaxed text-basalt/50">
          Reservations will write to {data.email} to confirm availability and
          the final rate. Keep this card — it's your page in the Ghion ledger.
        </p>
      </motion.div>

      <div className="mt-8 flex flex-wrap justify-center gap-3 print:hidden">
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex min-h-[46px] items-center border border-basalt/25 px-7 text-[11px] uppercase tracking-[0.26em] text-basalt transition-colors hover:border-basalt"
        >
          Print / save archive card
        </button>
        <a
          href={`data:text/plain;charset=utf-8,${encodeURIComponent(
            `GHION HOTEL — ADDIS ABABA — EST. 1951\nChapter ${code}\n\nGuest: ${data.name}\nCategory: ${data.roomName}\nArrive: ${data.arrive}\nDepart: ${data.depart}\nNights: ${data.nights}\nGuests: ${data.guests}\nEstimate: $${data.estimate}\n`,
          )}`}
          download={`ghion-${code.replace(/·/g, "-")}.txt`}
          className="inline-flex min-h-[46px] items-center bg-basalt px-7 text-[11px] uppercase tracking-[0.26em] text-parch transition-opacity hover:opacity-85"
        >
          Download
        </a>
      </div>
    </div>
  );
}
