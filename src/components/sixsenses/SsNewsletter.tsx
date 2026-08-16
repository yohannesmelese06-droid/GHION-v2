"use client";

import { useState } from "react";
import { photos } from "@/lib/photos";

export function SsNewsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <section className="relative isolate overflow-hidden px-6 py-28 text-parch lg:px-12 lg:py-36">
      <div aria-hidden className="absolute inset-0 -z-10">
        <img
          src={photos.imperialPostcard}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-shola-deep/85" />
      </div>
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-[10px] uppercase tracking-[0.42em] text-brass-soft">
          Keep in touch
        </p>
        <h2 className="mt-6 font-serif text-3xl font-light leading-tight sm:text-[2.5rem]">
          Letters from the garden palace
        </h2>
        <p className="mt-5 text-parch/70">
          Seasonal rates, jazz nights and stories from the Ghion archive — a few
          times a year, never more.
        </p>
        {sent ? (
          <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-brass-soft">
            Thank you — you are on the list.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="mx-auto mt-10 flex max-w-md flex-col gap-4 sm:flex-row"
          >
            <label className="sr-only" htmlFor="nl-email">
              Email address
            </label>
            <input
              id="nl-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="min-h-[52px] flex-1 border-b border-parch/35 bg-transparent px-1 text-sm text-parch outline-none placeholder:text-parch/40 focus:border-brass"
            />
            <button
              type="submit"
              className="min-h-[52px] bg-parch px-8 text-[11px] uppercase tracking-[0.3em] text-ink transition-colors hover:bg-brass-soft"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
