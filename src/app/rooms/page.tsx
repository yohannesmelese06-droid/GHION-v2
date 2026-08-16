import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { photos } from "@/lib/photos";

const rooms = [
  {
    name: "Imperial Block",
    img: photos.roomInterior,
    body: "The original wing of the hotel, at the heart of the property.",
    specs: ["Standard Queen Size Bed", "Twin Bed Room", "Junior Suite Room"],
  },
  {
    name: "Bungalow Rooms",
    img: photos.bungalow1,
    body: "Traditional round-house structures set among the gardens.",
    specs: ["Family Suite Room", "Family Standard Room"],
  },
  {
    name: "Demera Villa Apartments",
    img: photos.bungalow2,
    body: "Apartment-style accommodation suited to longer stays.",
    specs: ["Standard Room, Medium Size", "Ground Floor", "First Floor"],
  },
  {
    name: "New Wing",
    img: photos.lobby,
    body: "More recently renovated rooms within the main building.",
    specs: ["Standard Room, King Size Bed", "Twin Room"],
  },
  {
    name: "Revera Villa Apartments",
    img: photos.bungalow1,
    body: "Ground and first-floor family apartments in the grounds.",
    specs: [
      "Rivera Family Apartment (Ground)",
      "Rivera Family Standard (First)",
    ],
  },
];

function Rooms() {
  return (
    <>
      <PageIntro
        eyebrow="Accommodation"
        title="Five Ways to Stay at Ghion"
        lede="From the original Imperial Block to round-house bungalows set among the gardens and villa apartments for longer stays — each category carries its own character."
      />

      <section className="pb-24 px-6 lg:px-10 space-y-32">
        {rooms.map((r, i) => (
          <article
            key={r.name}
            className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          >
            <div className={i % 2 === 1 ? "lg:order-2" : ""}>
              <div className="relative overflow-hidden aspect-[4/5] group">
                <img
                  src={r.img}
                  loading="lazy"
                  alt={r.name}
                  className="h-full w-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                <span className="absolute top-6 left-6 text-[10px] uppercase tracking-[0.3em] bg-paper/90 px-3 py-1.5 text-mahogany">
                  Category 0{i + 1}
                </span>
              </div>
            </div>
            <div className={i % 2 === 1 ? "lg:order-1" : ""}>
              <span className="text-gold text-[11px] uppercase tracking-[0.4em]">
                Contact for rates
              </span>
              <h2 className="font-serif text-4xl md:text-5xl text-mahogany mt-4 mb-6">
                {r.name}
              </h2>
              <p className="text-lg text-ink/75 leading-relaxed max-w-[48ch] mb-8">
                {r.body}
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mb-10">
                {r.specs.map((s) => (
                  <li
                    key={s}
                    className="border-t border-mahogany/20 pt-3 text-xs uppercase tracking-widest text-ink/60"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              <Link
                href="/booking"
                className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-mahogany border-b border-gold pb-2 hover:text-gold transition-colors"
              >
                Enquire About This Category
              </Link>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

export default Rooms;
