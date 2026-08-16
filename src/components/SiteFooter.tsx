import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-basalt py-20 text-parch/55">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-16 grid grid-cols-1 gap-14 md:grid-cols-4">
          <div className="space-y-6 md:col-span-1">
            <span className="font-serif text-3xl uppercase tracking-[0.2em] text-parch">
              Ghion
            </span>
            <p className="max-w-[32ch] text-sm leading-relaxed">
              The Garden Palace of Addis Ababa — an imperial residence turned
              hotel, opened to guests in 1951.
            </p>
            <div className="pt-2 text-[10px] uppercase tracking-[0.3em] text-brass-soft">
              Est. 1951 · Addis Ababa
            </div>
          </div>
          <div className="space-y-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brass-soft">
              The Hotel
            </span>
            <nav aria-label="Hotel" className="flex flex-col gap-2 text-sm">
              <Link
                href="/about"
                className="transition-colors hover:text-parch"
              >
                Imperial History
              </Link>
              <Link
                href="/rooms"
                className="transition-colors hover:text-parch"
              >
                Rooms & Suites
              </Link>
              <Link
                href="/restaurant"
                className="transition-colors hover:text-parch"
              >
                Dining & Ceremonies
              </Link>
              <Link
                href="/events"
                className="transition-colors hover:text-parch"
              >
                Event Halls
              </Link>
              <Link
                href="/gallery"
                className="transition-colors hover:text-parch"
              >
                The Archive
              </Link>
            </nav>
          </div>
          <div className="space-y-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brass-soft">
              Reach Us
            </span>
            <address className="space-y-1 text-sm not-italic">
              <p>Ras Desta Damtew St.</p>
              <p>Addis Ababa, Ethiopia</p>
              <p className="pt-3">
                <a href="tel:+251115513222" className="hover:text-parch">
                  +251 11 551 3222
                </a>
              </p>
              <p>
                <a href="tel:+251942959595" className="hover:text-parch">
                  +251 94 295 9595
                </a>
              </p>
              <p className="text-brass-soft">
                <a
                  href="mailto:info@ghionhotel.com.et"
                  className="hover:text-parch"
                >
                  info@ghionhotel.com.et
                </a>
              </p>
            </address>
          </div>
          <div className="space-y-4">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-brass-soft">
              Find Us
            </span>
            <div className="overflow-hidden border border-parch/12">
              <iframe
                title="Map showing Ghion Hotel, Ras Desta Damtew Street, Addis Ababa"
                src="https://www.openstreetmap.org/export/embed.html?bbox=38.7500%2C9.0000%2C38.7720%2C9.0180&layer=mapnik&marker=9.0093%2C38.7610"
                loading="lazy"
                className="h-40 w-full grayscale-[0.4]"
              />
            </div>
            <ul className="space-y-1 text-xs">
              <li>African Jazz Village · on site</li>
              <li>Meskel Square · ≈ 5 min</li>
              <li>City Centre · ≈ 10 min</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-4 border-t border-parch/10 pt-8 text-[10px] uppercase tracking-[0.28em] md:flex-row">
          <span>Est. 1951 · © 2026 Ghion Hotel</span>
          <div className="flex gap-8">
            <Link href="/contact" className="hover:text-brass-soft">
              Contact
            </Link>
            <Link href="/booking" className="hover:text-brass-soft">
              Check Availability
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
