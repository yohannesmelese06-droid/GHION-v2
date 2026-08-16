"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ROOMS, roomBySlug } from "@/lib/rooms";
import { ReserveYourChapter } from "@/components/signature/ReserveYourChapter";

type BookingSearch = {
  arrive?: string;
  depart?: string;
  guests?: number;
  room?: string;
};

function isoPlus(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function Booking() {
  const searchParams = useSearchParams();
  const search = {
    arrive: searchParams.get("arrive") ?? undefined,
    depart: searchParams.get("depart") ?? undefined,
    guests: searchParams.get("guests")
      ? Number(searchParams.get("guests"))
      : undefined,
    room: searchParams.get("room") ?? undefined,
  };
  const [arrive, setArrive] = useState(search.arrive ?? isoPlus(1));
  const [depart, setDepart] = useState(search.depart ?? isoPlus(3));
  const [guests, setGuests] = useState(search.guests ?? 2);
  const [roomSlug, setRoomSlug] = useState(search.room ?? ROOMS[0].slug);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [sent, setSent] = useState(false);

  const room = roomBySlug(roomSlug) ?? ROOMS[0];
  const nights = useMemo(() => {
    const a = new Date(arrive).getTime();
    const d = new Date(depart).getTime();
    return Math.max(0, Math.round((d - a) / 86_400_000));
  }, [arrive, depart]);
  const estimate = nights * room.from;

  const field =
    "w-full min-h-[46px] border border-basalt/20 bg-parch px-3 py-2 text-base text-basalt outline-none focus:border-terra";
  const label =
    "mb-2 block text-[10px] uppercase tracking-[0.28em] text-basalt/55";

  return (
    <div className="bg-parch">
      <section className="bg-shola px-5 pb-16 pt-36 text-parch sm:px-8 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="text-[10px] uppercase tracking-[0.42em] text-brass-soft">
            Reservations
          </p>
          <h1 className="mt-5 font-serif text-4xl md:text-6xl">
            Check availability
          </h1>
          <p className="mt-5 max-w-xl text-pretty leading-relaxed text-parch/70">
            Choose your dates and category. Our reservations desk confirms
            availability and the final rate by email, usually within one working
            day.
          </p>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 lg:grid-cols-5">
          <form
            className="lg:col-span-3"
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
          >
            {sent ? (
              <ReserveYourChapter
                data={{
                  name,
                  email,
                  arrive,
                  depart,
                  nights,
                  guests,
                  roomName: room.name,
                  roomSlug: room.slug,
                  estimate,
                }}
              />
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="arrive">
                    Check in
                  </label>
                  <input
                    id="arrive"
                    type="date"
                    required
                    min={isoPlus(0)}
                    value={arrive}
                    onChange={(e) => setArrive(e.target.value)}
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="depart">
                    Check out
                  </label>
                  <input
                    id="depart"
                    type="date"
                    required
                    min={arrive}
                    value={depart}
                    onChange={(e) => setDepart(e.target.value)}
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="room">
                    Room category
                  </label>
                  <select
                    id="room"
                    value={roomSlug}
                    onChange={(e) => setRoomSlug(e.target.value)}
                    className={field}
                  >
                    {ROOMS.map((r) => (
                      <option key={r.slug} value={r.slug}>
                        {r.name} — from ${r.from}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={label} htmlFor="guests">
                    Guests
                  </label>
                  <input
                    id="guests"
                    type="number"
                    min={1}
                    max={8}
                    required
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="name">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={field}
                  />
                </div>
                <div>
                  <label className={label} htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={field}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={label} htmlFor="phone">
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className={field}
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={label} htmlFor="notes">
                    Anything we should prepare?
                  </label>
                  <textarea
                    id="notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className={`${field} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  disabled={nights < 1}
                  className="mt-2 min-h-[54px] bg-shola px-8 text-[11px] font-medium uppercase tracking-[0.3em] text-parch transition-colors hover:bg-shola-soft disabled:opacity-40 sm:col-span-2"
                >
                  {nights < 1
                    ? "Choose a later check-out date"
                    : "Reserve your chapter"}
                </button>
              </div>
            )}
          </form>

          <aside className="lg:col-span-2">
            <div className="border border-basalt/12 bg-parch-deep">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-parch-deep flex flex-col items-center justify-center gap-3 border-b border-basalt/12">
                <svg
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-basalt/25"
                  aria-hidden
                >
                  <rect
                    x="2.5"
                    y="5.5"
                    width="19"
                    height="14"
                    rx="1.5"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <circle
                    cx="12"
                    cy="12.5"
                    r="3.3"
                    stroke="currentColor"
                    strokeWidth="1.3"
                  />
                  <path
                    d="M8 5.5l1.2-2h5.6l1.2 2"
                    stroke="currentColor"
                    strokeWidth="1.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="text-center px-6">
                  <p className="font-serif text-lg text-basalt/60">
                    Sample Layout
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-terra/70">
                    Photo Pending
                  </p>
                </div>
              </div>
              <div className="p-7">
                <h2 className="font-serif text-2xl text-basalt">{room.name}</h2>
                <p className="mt-2 text-sm text-basalt/60">{room.note}</p>
                <dl className="mt-6 space-y-3 border-t border-basalt/10 pt-6 text-sm text-basalt/70">
                  <div className="flex justify-between">
                    <dt>Sleeps</dt>
                    <dd>{room.capacity}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Bed</dt>
                    <dd>{room.bed}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Nights</dt>
                    <dd>{nights}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>From</dt>
                    <dd>${room.from} / night</dd>
                  </div>
                  <div className="flex justify-between border-t border-basalt/10 pt-3 font-serif text-lg text-basalt">
                    <dt>Estimate</dt>
                    <dd>${estimate}</dd>
                  </div>
                </dl>
                <p className="mt-4 text-[11px] leading-relaxed text-basalt/50">
                  Indicative only. Rates include breakfast and garden
                  facilities; taxes and final availability are confirmed by our
                  reservations desk.
                </p>
                <p className="mt-5 text-[11px] uppercase tracking-[0.24em] text-terra">
                  <a href="tel:+251115513222">Or call +251 11 551 3222</a>
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={null}>
      <Booking />
    </Suspense>
  );
}
