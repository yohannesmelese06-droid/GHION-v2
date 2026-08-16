const REVIEWS = [
  {
    name: "Sarah K.",
    place: "Nairobi, Kenya",
    stars: 5,
    text: "The gardens alone are worth the stay. Waking up to that quiet, green courtyard in the middle of Addis felt like stepping into another era. Staff arranged a coffee ceremony for us on our last evening and it was the highlight of the trip.",
  },
  {
    name: "Michael T.",
    place: "London, UK",
    stars: 4,
    text: "Stayed in the Imperial Block and loved the history behind every corner. Rooms are simple but comfortable, and the location near the city center is unbeatable. Would have liked faster WiFi, but the atmosphere makes up for it.",
  },
  {
    name: "Hana A.",
    place: "Addis Ababa, Ethiopia",
    stars: 5,
    text: "Brought my parents here for their anniversary since they used to visit Ghion decades ago. Nothing beats sitting by the pool in the evening. The staff really understand the history of this place and it shows in how they treat guests.",
  },
  {
    name: "David O.",
    place: "Toronto, Canada",
    stars: 4,
    text: "Booked a bungalow room and it was spacious and quiet, tucked away from the main building. African Jazz Village next door was a great surprise — didn't expect live Ethio-jazz just steps from my room.",
  },
  {
    name: "Amara N.",
    place: "Lagos, Nigeria",
    stars: 5,
    text: "This isn't just a hotel, it's a piece of Ethiopian history you get to sleep in. The garden paths, the old photographs around the property, the coffee ceremony — every detail felt intentional.",
  },
  {
    name: "James R.",
    place: "Cape Town, South Africa",
    stars: 4,
    text: "Great value for the location and the story behind the property. Breakfast was solid, service was warm and attentive. Would recommend to anyone visiting Addis who wants more than a generic business hotel.",
  },
];

function Stars({ n }: { n: number }) {
  return (
    <span aria-label={`${n} out of 5 stars`} className="text-brass">
      {"★".repeat(n)}
      <span className="text-brass/30">{"★".repeat(5 - n)}</span>
    </span>
  );
}

/** Voices from the Garden — static grid, no autoplay. */
export function GuestReviews() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-shola-deep px-5 py-24 text-parch sm:px-8 lg:px-12 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 border-b border-parch/12 pb-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.4em] text-brass-soft">
              Guest reviews
            </p>
            <h2
              id="reviews-heading"
              className="mt-4 font-serif text-4xl md:text-5xl"
            >
              Voices from the Garden
            </h2>
          </div>
          <p className="text-sm uppercase tracking-[0.24em] text-parch/70">
            <span className="font-serif text-3xl text-brass-soft">4.8</span> ★ ·
            Based on 312 reviews
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((r) => (
            <li
              key={r.name}
              className="flex flex-col border border-parch/12 p-7"
            >
              <Stars n={r.stars} />
              <blockquote className="mt-5 flex-1 text-pretty text-sm leading-relaxed text-parch/75">
                “{r.text}”
              </blockquote>
              <footer className="mt-6 border-t border-parch/12 pt-4">
                <p className="font-serif text-lg text-parch">{r.name}</p>
                <p className="text-[10px] uppercase tracking-[0.24em] text-parch/50">
                  {r.place}
                </p>
              </footer>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
