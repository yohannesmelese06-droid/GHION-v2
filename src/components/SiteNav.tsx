"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { to: "/about", label: "The Story" },
  { to: "/rooms", label: "Accommodation" },
  { to: "/restaurant", label: "Dining & Ceremony" },
  { to: "/events", label: "Wellness & Events" },
  { to: "/gallery", label: "Archive" },
  { to: "/contact", label: "Contact" },
] as const;

/** Six Senses–style chrome: menu left, centred wordmark, booking pill right. */
export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const light = !scrolled && !open;
  const tone = light ? "text-parch" : "text-ink";

  return (
    <>
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-500 ${
          scrolled && !open
            ? "border-b border-ink/10 bg-paper/90 py-3 backdrop-blur-xl"
            : "py-6"
        }`}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-6 lg:px-12">
          <button
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className={`flex min-h-11 w-11 items-center gap-3 ${tone}`}
          >
            <svg
              width="24"
              height="12"
              viewBox="0 0 24 12"
              fill="none"
              aria-hidden
            >
              {open ? (
                <path
                  d="M2 1l20 10M22 1L2 11"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              ) : (
                <path
                  d="M0 1h24M0 11h16"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
              )}
            </svg>
          </button>

          <Link
            href="/"
            onClick={() => setOpen(false)}
            className={`justify-self-center text-center font-serif text-xl uppercase leading-none tracking-[0.4em] transition-colors sm:text-2xl ${tone}`}
          >
            Ghion
            <span className="mt-1 block text-[8px] tracking-[0.35em] opacity-70">
              Addis Ababa
            </span>
          </Link>

          <div className="justify-self-end">
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className={`inline-flex min-h-11 items-center rounded-full border px-6 text-[10px] uppercase tracking-[0.28em] transition-colors ${
                light
                  ? "border-parch/70 text-parch hover:bg-parch hover:text-ink"
                  : "border-ink/25 text-ink hover:bg-terra hover:border-terra hover:text-paper"
              }`}
            >
              Book now
            </Link>
          </div>
        </div>
      </nav>

      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center overflow-y-auto bg-ink/50 backdrop-blur-sm px-4 py-8 sm:px-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto bg-paper px-6 py-10 sm:px-10 sm:py-12 shadow-2xl">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-terra sm:right-5 sm:top-5"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden
              >
                <path
                  d="M1 1l16 16M17 1L1 17"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
              </svg>
            </button>

            <p className="text-[10px] uppercase tracking-[0.42em] text-terra">
              Explore Ghion
            </p>
            <ul className="mt-8 space-y-1">
              {links.map((l) => (
                <li key={l.to}>
                  <Link
                    href={l.to}
                    onClick={() => setOpen(false)}
                    className="block border-b border-ink/10 py-4 font-serif text-2xl font-light text-ink transition-colors hover:text-terra sm:text-3xl"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs leading-relaxed text-ink/60 sm:text-sm">
              Ras Desta Damtew Street, Addis Ababa · +251 11 551 3222 ·
              info@ghionhotel.com.et
            </p>
          </div>
        </div>
      )}
    </>
  );
}
