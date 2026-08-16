import { PageIntro } from "@/components/PageIntro";
import { Polaroid } from "@/components/Polaroid";
import { photos } from "@/lib/photos";
import { TimeMachineSlider } from "@/components/signature/TimeMachineSlider";
import { DecadesTimeline } from "@/components/signature/DecadesTimeline";
import haileSelassie1953Img from "@/assets/haile-selassie-1953.jpg";
const haileSelassie1953 = haileSelassie1953Img.src;

const chapters = [
  {
    year: "Before 1951",
    title: "An Imperial Residence",
    body: "Ghion began as a private residence, commissioned by Emperor Haile Selassie I for Prince Sahle Selassie. It stood beside what was then the Jubilee Palace, the Imperial family's residence in Addis Ababa.",
    img: photos.imperialPostcard,
  },
  {
    year: "1951",
    title: "The Garden Palace Opens",
    body: "The residence opened its doors to guests as a hotel. Its gardens and low-rise, palatial architecture earned it the name it still carries: the Garden Palace Hotel of East Africa.",
    img: photos.gardenPath,
  },
  {
    year: "1960s",
    title: "A City of Diplomacy",
    body: "As Addis Ababa became a centre of African diplomacy, Ghion was among the city's leading hotels of that era — for decades a hotel of choice for visiting heads of state, diplomats and travellers.",
  },
  {
    year: "2013 · 2021",
    title: "African Jazz Village",
    body: "The African Jazz Village, associated with Dr. Mulatu Astatke, launched on the hotel grounds on 15 November 2013. BGI Ethiopia renovated the venue and handed it back to Mulatu Astatke on 3 July 2021.",
    img: photos.jazzExterior,
  },
  {
    year: "Today",
    title: "The Living Archive",
    body: 'The gardens, the bungalows and the pool the city has long called "the Olympic pool" remain — Ghion continues as a welcome from Ethiopia to the world.',
    img: photos.gardenPool,
  },
];

function About() {
  return (
    <>
      <PageIntro
        eyebrow="The Story"
        title="The Garden Palace Hotel of East Africa"
        lede="Ghion's history is inseparable from the modern history of Addis Ababa — a chronicle written in gardens, in imperial architecture, and in the graceful gestures of Ethiopian hospitality."
      />

      {/* Museum-style artifact row */}
      <section className="px-6 lg:px-10 py-16">
        <div className="mx-auto max-w-6xl relative h-[420px]">
          <Polaroid
            src={haileSelassie1953}
            caption="Haile Selassie I · 1953"
            rotate={-8}
            filter="none"
            frame="portrait"
            fit="contain"
            className="absolute top-0 left-[8%]"
          />
          <Polaroid
            src={photos.imperialPostcard}
            caption="Ghion Imperial · postcard"
            rotate={6}
            filter="none"
            className="absolute top-4 left-[36%] z-20"
            size="lg"
          />
          <Polaroid
            src={photos.jazzPerformance}
            caption="African Jazz Village"
            rotate={-4}
            filter="none"
            className="absolute top-10 right-[10%] z-10"
            size="sm"
          />
          <Polaroid
            src={photos.gardenPath}
            caption="The Gardens"
            rotate={10}
            filter="none"
            className="absolute bottom-0 left-[24%] z-30"
          />
        </div>
      </section>

      {/* The Time Machine — 1951 beside today */}
      <section
        aria-labelledby="timemachine-heading"
        className="bg-black px-6 py-24 text-white lg:px-10"
      >
        <div className="mx-auto max-w-5xl">
          <div className="mb-10 flex items-baseline gap-4">
            <h2 id="timemachine-heading" className="font-serif text-3xl">
              The Time Machine
            </h2>
            <div className="h-px flex-1 bg-white/15" />
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/45">
              Drag the handle
            </span>
          </div>
          <TimeMachineSlider
            label="Ghion · then and now"
            before={{
              src: photos.imperialPostcard,
              year: "1951",
              note: "The Ghion Imperial, from the hotel archive",
            }}
            after={{
              src: photos.gardenPool,
              year: "Today",
              note: "The gardens and the pool the city calls Olympic",
            }}
          />
        </div>
      </section>

      <DecadesTimeline />

      {/* Chapters as museum plaques */}
      <section className="py-24 px-6 lg:px-10">
        <div className="mx-auto max-w-5xl space-y-24">
          {chapters.map((c, i) => (
            <article
              key={c.year}
              className="grid grid-cols-1 md:grid-cols-[160px_1fr] gap-10 items-start border-t border-mahogany/10 pt-12"
            >
              <div>
                <span className="block text-gold font-serif text-3xl">
                  {c.year}
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] text-ink/40 mt-2 block">
                  Chapter 0{i + 1}
                </span>
              </div>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl text-mahogany mb-5">
                  {c.title}
                </h2>
                <p className="text-lg text-ink/75 leading-relaxed text-pretty">
                  {c.body}
                </p>
                {c.img && (
                  <img
                    src={c.img}
                    loading="lazy"
                    alt={c.title}
                    className="mt-8 w-full max-w-xl aspect-[16/10] object-cover"
                  />
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative h-[70vh] overflow-hidden">
        <img
          src={photos.gardenPool}
          alt="The gardens and pool at Ghion Hotel"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-mahogany/60" />
        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center text-paper">
          <div className="max-w-2xl">
            <span className="text-gold text-[11px] uppercase tracking-[0.4em]">
              The Continuing Chronicle
            </span>
            <h2 className="font-serif text-4xl md:text-6xl mt-6 leading-tight">
              The next chapter is{" "}
              <em className="font-normal">yours to write.</em>
            </h2>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
