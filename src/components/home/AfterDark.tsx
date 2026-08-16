import Link from "next/link";
import { SpotlightArea } from "@/components/signature/SpotlightArea";
import { photos } from "@/lib/photos";

/**
 * Brand note: "Ghion After Dark" reframes the imperial archive through a
 * stage-light lens — the cursor is the follow-spot on the Jazz Village.
 */
export function AfterDark() {
  return (
    <section
      aria-labelledby="afterdark-heading"
      className="bg-black text-white"
    >
      <SpotlightArea className="relative overflow-hidden" radius={340}>
        <img
          src={photos.jazzPerformance}
          alt="Live Ethio-jazz performance at the African Jazz Village, Ghion Hotel"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover grayscale contrast-125"
        />
        <div
          aria-hidden
          className="absolute inset-0 z-[2] bg-[linear-gradient(120deg,rgba(36,26,20,0.9)_0%,rgba(107,77,31,0.6)_50%,rgba(36,26,20,0.92)_100%)] mix-blend-multiply"
        />

        <div className="relative z-[3] mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
          <p className="text-[10px] uppercase tracking-[0.45em] text-white/60">
            Ghion after dark
          </p>
          <h2
            id="afterdark-heading"
            className="mt-6 max-w-[16ch] font-serif text-5xl leading-[1.05] md:text-7xl"
          >
            The garden turns into a stage
          </h2>
          <p className="mt-8 max-w-[54ch] text-pretty text-lg leading-relaxed text-white/75">
            The African Jazz Village opened on these grounds on 15 November
            2013, associated with Dr. Mulatu Astatke — the father of Ethio-jazz.
            BGI Ethiopia renovated the venue and handed it back to him on 3 July
            2021. Most evenings the horns carry across the lawn, and guests walk
            from the pool to the front row.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/events"
              className="inline-flex min-h-[48px] items-center border border-white/40 px-8 text-[11px] font-medium uppercase tracking-[0.28em] text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              Tonight's programme
            </Link>
            <Link
              href="/booking"
              className="inline-flex min-h-[48px] items-center bg-white px-8 text-[11px] font-medium uppercase tracking-[0.28em] text-black transition-opacity hover:opacity-85"
            >
              Check Availability
            </Link>
          </div>
        </div>
      </SpotlightArea>
    </section>
  );
}
