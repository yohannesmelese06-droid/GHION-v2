const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html?bbox=38.7500%2C9.0000%2C38.7720%2C9.0180&layer=mapnik&marker=9.0093%2C38.7610";

const NEARBY = [
  { name: "Jubilee Palace", note: "Across the road · 3 min walk" },
  { name: "African Jazz Village", note: "On the Ghion grounds" },
  { name: "Meskel Square", note: "≈ 5 min by car" },
  { name: "National Museum (Lucy)", note: "≈ 8 min by car" },
  { name: "City centre / Piassa", note: "≈ 10 min by car" },
  { name: "Bole Int. Airport", note: "≈ 20 min by car" },
];

/** Local-area guide: the hotel as a starting point for the city. */
export function AreaMap() {
  return (
    <section
      aria-labelledby="area-heading"
      className="bg-parch-deep px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-terra">
            The area
          </p>
          <h2
            id="area-heading"
            className="mt-5 font-serif text-4xl leading-[1.1] text-basalt md:text-5xl"
          >
            In the middle of Addis, and apart from it
          </h2>
          <p className="mt-6 max-w-md text-pretty leading-relaxed text-basalt/65">
            Ras Desta Damtew Street. Step through the gate and the traffic
            disappears behind seventy-five years of garden — with the city's
            landmarks minutes away.
          </p>
          <ul className="mt-9 divide-y divide-basalt/10 border-y border-basalt/10">
            {NEARBY.map((l) => (
              <li
                key={l.name}
                className="flex items-baseline justify-between gap-6 py-4"
              >
                <span className="font-serif text-lg text-basalt">{l.name}</span>
                <span className="text-[10px] uppercase tracking-[0.24em] text-basalt/50">
                  {l.note}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="https://www.openstreetmap.org/?mlat=9.0093&mlon=38.7610#map=16/9.0093/38.7610"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-8 inline-block text-[10px] uppercase tracking-[0.26em] text-terra"
          >
            Open in maps →
          </a>
        </div>

        <div className="overflow-hidden border border-basalt/12 bg-parch">
          <iframe
            title="Map showing the location of Ghion Hotel, Addis Ababa"
            src={MAP_SRC}
            loading="lazy"
            className="h-[420px] w-full"
          />
        </div>
      </div>
    </section>
  );
}
