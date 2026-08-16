import { photos } from "@/lib/photos";
import { Polaroid } from "@/components/Polaroid";

const venues = [
  {
    name: "Restaurant",
    img: photos.lobby,
    body: "Ethiopian and international dishes, served in the heart of the hotel.",
  },
  {
    name: "Tikule Bar",
    img: photos.gardenPath,
    body: "A garden-facing bar, named for the traditional tikul huts.",
  },
  {
    name: "Unity Bar",
    img: photos.bungalow1,
    body: "Set within a traditional round-house structure in the grounds.",
  },
  {
    name: "Swimming Bar",
    img: photos.indoorPool,
    body: "Poolside service beside the water.",
  },
  {
    name: "Massage & Sauna",
    img: photos.bungalow2,
    body: "Quiet rooms for rest, tucked into the gardens.",
  },
];

const rounds = [
  {
    name: "Abol",
    body: "The first round — the strongest pour, and the formal welcome.",
  },
  {
    name: "Tona",
    body: "The second round, poured as conversation settles and lengthens.",
  },
  {
    name: "Baraka",
    body: "The third round: the blessing, and the unhurried farewell.",
  },
];

function Restaurant() {
  return (
    <>
      <section className="pt-40 pb-16 px-6 lg:px-10 relative">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <div className="animate-fade-up">
            <span className="text-gold text-[11px] uppercase tracking-[0.4em]">
              Dining & Ceremony
            </span>
            <h1 className="font-serif text-5xl md:text-7xl leading-[1.05] text-mahogany mt-6">
              A cup passed from <em className="font-normal">hand to hand.</em>
            </h1>
            <p className="mt-8 text-lg text-ink/75 leading-relaxed max-w-[48ch]">
              Coffee was born in the highlands of Ethiopia, and the ceremony is
              not a performance — it is an act of welcome. Beans roasted over
              charcoal, incense in the air, and three unhurried rounds.
            </p>
          </div>
          <div className="relative aspect-[4/5]">
            <img
              src={photos.lobby}
              loading="lazy"
              alt="The lobby at Ghion Hotel"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <Polaroid
              src={photos.gardenPath}
              caption="The Gardens"
              rotate={-6}
              filter="none"
              className="absolute -bottom-10 -left-6 z-20"
              size="sm"
            />
          </div>
        </div>
      </section>

      {/* The three rounds */}
      <section className="py-24 px-6 lg:px-10 bg-paper-warm paper-grain">
        <div className="mx-auto max-w-4xl">
          <div className="text-center mb-16">
            <span className="text-gold text-[11px] uppercase tracking-[0.4em]">
              The Coffee Ceremony
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-mahogany mt-4">
              Three Rounds
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {rounds.map((r, i) => (
              <article
                key={r.name}
                className="border-t border-mahogany/20 pt-6"
              >
                <span className="font-hand text-2xl text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-serif text-2xl text-mahogany mt-3 mb-3">
                  {r.name}
                </h3>
                <p className="text-ink/75 leading-relaxed">{r.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Venues */}
      <section className="py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <span className="text-gold text-[11px] uppercase tracking-[0.4em]">
              On the Property
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-mahogany mt-4">
              Bars, Table & Wellness
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {venues.map((v) => (
              <article key={v.name} className="group">
                <div className="overflow-hidden aspect-[4/3] mb-5">
                  <img
                    src={v.img}
                    loading="lazy"
                    alt={v.name}
                    className="h-full w-full object-cover transition-transform duration-[1.5s] group-hover:scale-105"
                  />
                </div>
                <h3 className="font-serif text-2xl text-mahogany mb-2">
                  {v.name}
                </h3>
                <p className="text-ink/70 leading-relaxed">{v.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* African Jazz Village */}
      <section className="relative py-28 px-6 lg:px-10 bg-ink text-paper overflow-hidden">
        <img
          src={photos.jazzPerformance}
          loading="lazy"
          alt="Live performance at African Jazz Village"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
        <div className="relative mx-auto max-w-3xl">
          <span className="text-gold text-[11px] uppercase tracking-[0.4em]">
            Nightlife
          </span>
          <h2 className="font-serif text-4xl md:text-5xl mt-4 mb-6">
            African Jazz Village
          </h2>
          <p className="text-lg text-paper/75 leading-relaxed">
            Associated with Dr. Mulatu Astatke — the father of Ethio-jazz and
            the first African student admitted to Berklee College of Music in
            1963 — the club launched at Ghion on 15 November 2013 and was
            renovated by BGI Ethiopia and handed back on 3 July 2021.
          </p>
        </div>
      </section>
    </>
  );
}

export default Restaurant;
