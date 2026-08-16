import Link from "next/link";
import { photos } from "@/lib/photos";

/** African Jazz Village + the grounds. */
export function GroundsJazz() {
  return (
    <section
      aria-labelledby="jazz-heading"
      className="bg-parch px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-terra">
              On the grounds
            </p>
            <h2
              id="jazz-heading"
              className="mt-5 font-serif text-4xl leading-[1.1] text-basalt md:text-5xl"
            >
              The African Jazz Village, a few steps from your door
            </h2>
            <p className="mt-7 max-w-[52ch] text-pretty leading-relaxed text-basalt/70">
              The African Jazz Village sits on the Ghion grounds — the Addis
              Ababa venue long associated with Mulatu Astatke, the father of
              Ethio-jazz. Live music carries across the gardens most evenings,
              and guests walk from the pool to the stage.
            </p>

            <Link
              href="/events"
              className="mt-9 inline-flex min-h-[48px] items-center border border-basalt/25 px-8 text-[11px] font-medium uppercase tracking-[0.28em] text-basalt transition-colors hover:border-terra hover:text-terra"
            >
              What's on the grounds
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-6 lg:col-start-7">
            <img
              src={photos.jazzPerformance}
              alt="Live Ethio-jazz performance at the African Jazz Village"
              loading="lazy"
              decoding="async"
              className="col-span-2 aspect-[16/10] w-full object-cover"
            />
            <img
              src={photos.jazzExterior}
              alt="Exterior of the African Jazz Village on the Ghion Hotel grounds"
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
            <img
              src={photos.jazzSign}
              alt="The African Jazz Village sign at Ghion Hotel"
              loading="lazy"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
