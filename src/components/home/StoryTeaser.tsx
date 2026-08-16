import Link from "next/link";
import haileSelassie1953Img from "@/assets/haile-selassie-1953.jpg";
const haileSelassie1953 = haileSelassie1953Img.src;
import { photos } from "@/lib/photos";

const FACTS = [
  { k: "1951", v: "Opened to guests" },
  { k: "Jubilee Palace", v: "Across the road" },
  { k: "7 ha", v: "Of imperial garden" },
];

/**
 * Story teaser. The 1953 portrait sits in a 3:4 frame that matches the file's
 * native ratio (693×923) with `object-contain`, so the Emperor's face is never
 * cropped at any breakpoint.
 */
export function StoryTeaser() {
  return (
    <section
      aria-labelledby="story-heading"
      className="bg-parch px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-sm">
            <figure className="border border-basalt/10 bg-parch-deep p-4 shadow-[0_30px_60px_-40px_rgba(25,21,18,0.7)]">
              <div className="aspect-[3/4] w-full overflow-hidden bg-parch-deep">
                <img
                  src={haileSelassie1953}
                  alt="Emperor Haile Selassie I photographed in 1953"
                  width={693}
                  height={923}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-contain object-center"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between text-[10px] uppercase tracking-[0.28em] text-basalt/50">
                <span>Haile Selassie I</span>
                <span>1953</span>
              </figcaption>
            </figure>
            <img
              src={photos.imperialPostcard}
              alt="Vintage Ghion Imperial postcard from the hotel archive"
              loading="lazy"
              decoding="async"
              className="absolute -bottom-10 -right-4 hidden w-40 border border-basalt/10 shadow-xl sm:block lg:-right-10 lg:w-48"
            />
          </div>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-terra">
            The imperial chapter
          </p>
          <h2
            id="story-heading"
            className="mt-5 font-serif text-4xl leading-[1.1] text-basalt md:text-5xl"
          >
            A residence built for a prince, opened to the world
          </h2>
          <p className="mt-7 max-w-[52ch] text-pretty text-lg leading-relaxed text-basalt/70">
            Emperor Haile Selassie I commissioned the house for Prince Sahle
            Selassie beside the Jubilee Palace. In 1951 its doors opened to
            guests, and the low, palatial architecture set among gardens earned
            Ghion a name it still carries: the Garden Palace Hotel of East
            Africa.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-y border-basalt/10 py-6">
            {FACTS.map((f) => (
              <div key={f.k}>
                <dt className="font-serif text-xl text-basalt">{f.k}</dt>
                <dd className="mt-1 text-[10px] uppercase tracking-[0.2em] text-basalt/50">
                  {f.v}
                </dd>
              </div>
            ))}
          </dl>
          <Link
            href="/rooms"
            className="mt-9 inline-flex min-h-[48px] items-center bg-shola px-8 text-[11px] font-medium uppercase tracking-[0.28em] text-parch transition-colors hover:bg-shola-soft"
          >
            View Rooms
          </Link>
        </div>
      </div>
    </section>
  );
}
