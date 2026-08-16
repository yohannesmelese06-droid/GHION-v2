import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { photos } from "@/lib/photos";

const venues = [
  {
    name: "Conference & Meeting Halls",
    capacity: "Multiple halls",
    img: photos.lobby,
    note: "Meeting and banquet spaces within the hotel, arranged for conferences, launches and private dinners.",
  },
  {
    name: "The Gardens",
    capacity: "Open-air",
    img: photos.gardenPath,
    note: "Lawns and garden paths in the grounds — a long-standing setting for Addis Ababa weddings and receptions.",
  },
  {
    name: "African Jazz Village",
    capacity: "Live venue",
    img: photos.jazzExterior,
    note: "The club associated with Dr. Mulatu Astatke, available for evenings of live Ethio-jazz.",
  },
];

function Events() {
  return (
    <>
      <PageIntro
        eyebrow="Occasions"
        title="Halls of Celebration"
        lede="From state dinners to intimate marriages, Ghion has been a setting for the gatherings of Addis Ababa for more than seventy years."
      />

      <section className="pb-32 px-6 lg:px-10 space-y-24">
        {venues.map((v, i) => (
          <article
            key={v.name}
            className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-end"
          >
            <div className={`lg:col-span-8 ${i % 2 ? "lg:order-2" : ""}`}>
              <div className="relative overflow-hidden aspect-[16/9] group">
                <img
                  src={v.img}
                  loading="lazy"
                  alt={v.name}
                  className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-mahogany/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 text-paper">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
                    Venue 0{i + 1}
                  </span>
                  <h2 className="font-serif text-3xl md:text-4xl mt-2">
                    {v.name}
                  </h2>
                </div>
              </div>
            </div>
            <div className={`lg:col-span-4 ${i % 2 ? "lg:order-1" : ""}`}>
              <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
                Capacity
              </span>
              <p className="font-serif text-3xl text-mahogany mt-2 mb-6">
                {v.capacity}
              </p>
              <p className="text-ink/75 leading-relaxed">{v.note}</p>
              <Link
                href="/contact"
                className="mt-6 inline-block text-[11px] uppercase tracking-[0.3em] text-mahogany border-b border-gold pb-1 hover:text-gold transition-colors"
              >
                Enquire Privately
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export default Events;
