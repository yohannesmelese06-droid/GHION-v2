import Link from "next/link";
import { photos } from "@/lib/photos";

const ROUNDS = [
  {
    name: "Abol",
    note: "The first round — strongest, poured for the eldest guest.",
  },
  { name: "Tona", note: "The second — softer, the conversation settles." },
  {
    name: "Baraka",
    note: "The third — the blessing. No one leaves before it.",
  },
];

/** Dining + the three-round coffee ceremony. */
export function DiningCeremony() {
  return (
    <section
      aria-labelledby="dining-heading"
      className="relative isolate overflow-hidden bg-shola px-5 py-24 text-parch sm:px-8 lg:px-12 lg:py-32"
    >
      <img
        src={photos.gardenPath}
        alt=""
        aria-hidden
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-20"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-shola/70" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-brass-soft">
            Dining & ceremony
          </p>
          <h2
            id="dining-heading"
            className="mt-5 font-serif text-4xl leading-[1.1] md:text-5xl"
          >
            Coffee is not served here. It is{" "}
            <em className="not-italic text-brass-soft">performed</em>.
          </h2>
          <p className="mt-7 max-w-[52ch] text-pretty leading-relaxed text-parch/70">
            Green beans roasted at your table, frankincense in the air, and
            three rounds poured from the clay jebena. Between ceremonies, the
            kitchens serve Ethiopian and international menus, with bars across
            the grounds — Tikule, Unity and the Swimming Bar.
          </p>
          <Link
            href="/booking"
            className="mt-10 inline-flex min-h-[50px] items-center bg-brass px-8 text-[11px] font-medium uppercase tracking-[0.28em] text-shola-deep transition-colors hover:bg-brass-soft"
          >
            Check Availability
          </Link>
        </div>

        <ol className="divide-y divide-parch/15 border-y border-parch/15">
          {ROUNDS.map((r, i) => (
            <li key={r.name} className="flex gap-6 py-7">
              <span className="font-serif text-sm text-brass-soft tabular-nums">
                0{i + 1}
              </span>
              <div>
                <h3 className="font-serif text-2xl text-parch">{r.name}</h3>
                <p className="mt-2 max-w-[42ch] text-sm leading-relaxed text-parch/65">
                  {r.note}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
