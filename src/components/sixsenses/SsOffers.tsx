import Link from "next/link";
import { photos } from "@/lib/photos";

const OFFERS = [
  {
    tag: "Stay longer",
    title: "Three nights in the gardens",
    body: "Stay three nights in a Bungalow or Imperial Block room and the third comes with breakfast and a coffee ceremony for two.",
    img: photos.bungalow1,
    room: "bungalow",
  },
  {
    tag: "Family",
    title: "Villa apartment escape",
    body: "Demera and Revera villa apartments with a full kitchen, living room and long-stay rates for families and extended visits.",
    img: photos.bungalow2,
    room: "demera-villa",
  },
  {
    tag: "Jazz weekend",
    title: "A night at the Jazz Village",
    body: "A New Wing room, dinner at the restaurant and reserved seats for the evening set at the African Jazz Village.",
    img: photos.jazzExterior,
    room: "new-wing",
  },
] as const;

export function SsOffers() {
  return (
    <section className="bg-parch-deep px-6 py-24 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1400px]">
        <p className="text-[10px] uppercase tracking-[0.42em] text-terra">
          Offers
        </p>
        <h2 className="mt-4 font-serif text-3xl font-light text-ink sm:text-5xl">
          Reasons to come now
        </h2>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {OFFERS.map((o) => (
            <article key={o.title} className="group">
              <Link
                href={`/booking?room=${encodeURIComponent(o.room)}`}
                className="block"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                  <img
                    src={o.img}
                    alt={o.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                  />
                </div>
                <p className="mt-6 text-[10px] uppercase tracking-[0.32em] text-terra">
                  {o.tag}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-light text-ink">
                  {o.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  {o.body}
                </p>
                <span className="mt-5 inline-block border-b border-ink/30 pb-1 text-[11px] uppercase tracking-[0.3em] text-ink/70 transition-colors group-hover:border-terra group-hover:text-terra">
                  Enquire
                </span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
