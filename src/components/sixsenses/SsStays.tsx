import Link from "next/link";
import { ROOMS } from "@/lib/rooms";

/** Horizontal, snap-scrolling accommodation rail with starting rates. */
export function SsStays() {
  return (
    <section id="stays" className="bg-parch-deep py-24 lg:py-32">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-end justify-between gap-6 px-6 lg:px-12">
        <div>
          <p className="text-[10px] uppercase tracking-[0.42em] text-terra">
            Accommodation
          </p>
          <h2 className="mt-4 font-serif text-3xl font-light text-ink sm:text-5xl">
            Five ways to stay
          </h2>
        </div>
        <Link
          href="/rooms"
          className="border-b border-ink/30 pb-1 text-[11px] uppercase tracking-[0.3em] text-ink/70 transition-colors hover:border-terra hover:text-terra"
        >
          All accommodation
        </Link>
      </div>

      <div className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-6 lg:px-12 [scrollbar-width:thin]">
        {ROOMS.map((r) => (
          <article
            key={r.slug}
            className="group w-[80vw] shrink-0 snap-start sm:w-[420px]"
          >
            <Link
              href={`/booking?room=${encodeURIComponent(r.slug)}`}
              className="block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-ink/5">
                <img
                  src={r.img}
                  alt={r.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
              </div>
              <div className="pt-6">
                <h3 className="font-serif text-2xl font-light text-ink">
                  {r.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {r.note}
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.28em] text-ink/45">
                  {r.capacity} · {r.bed}
                </p>
                <p className="mt-4 text-[11px] uppercase tracking-[0.3em] text-terra">
                  From ${r.from} / night
                </p>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
