import Link from "next/link";
import { ROOMS } from "@/lib/rooms";

export function RoomsShowcase() {
  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="bg-parch-deep px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-5 border-b border-basalt/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-terra">
              Stay
            </p>
            <h2
              id="rooms-heading"
              className="mt-4 font-serif text-4xl text-basalt md:text-5xl"
            >
              Five ways to live on the estate
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-basalt/60">
            Rates shown are indicative starting rates per night, including
            breakfast and all garden facilities. Final rates confirm at
            availability check.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {ROOMS.map((room) => (
            <li key={room.slug} className="group flex flex-col">
              <div className="relative mb-5 aspect-[4/3] overflow-hidden bg-parch">
                <img
                  src={room.img}
                  alt={`${room.name} at Ghion Hotel`}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-0 left-0 bg-parch px-4 py-2 font-serif text-lg text-basalt">
                  From ${room.from}
                  <span className="text-[10px] uppercase tracking-[0.2em] text-basalt/50">
                    {" "}
                    /night
                  </span>
                </span>
              </div>
              <h3 className="font-serif text-2xl text-basalt">{room.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-basalt/60">
                {room.note}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.2em] text-basalt/55">
                <li>{room.capacity}</li>
                <li>· {room.bed}</li>
              </ul>
              <ul className="mt-3 flex flex-wrap gap-2">
                {room.amenities.map((a) => (
                  <li
                    key={a}
                    className="border border-basalt/15 px-3 py-1 text-[10px] tracking-wide text-basalt/60"
                  >
                    {a}
                  </li>
                ))}
              </ul>
              <Link
                href={`/booking?room=${encodeURIComponent(room.slug)}`}
                className="mt-6 inline-flex min-h-[46px] w-full items-center justify-center border border-shola text-[11px] font-medium uppercase tracking-[0.28em] text-shola transition-colors hover:bg-shola hover:text-parch"
              >
                Check Availability
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
