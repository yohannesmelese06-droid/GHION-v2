"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

/**
 * Brand note: the guestbook is the hotel's oldest ritual, digitised — index
 * cards pinned to a wall, each one a stranger's line in the same ledger.
 */
type Entry = {
  id: string;
  name: string;
  from: string;
  note: string;
  date: string;
};

const KEY = "ghion-guestbook-v1";

const SEED: Entry[] = [
  {
    id: "s1",
    name: "Selam T.",
    from: "Addis Ababa",
    note: "My parents' wedding photographs were taken under these trees in 1988. We came back for coffee.",
    date: "1988 · revisited",
  },
  {
    id: "s2",
    name: "Marcus L.",
    from: "Berlin",
    note: "Heard a saxophone across the lawn at 9pm and followed it. Best detour of the trip.",
    date: "Jazz Village",
  },
  {
    id: "s3",
    name: "Ayaan H.",
    from: "Nairobi",
    note: "Swam in the old pool at sunrise with nobody else there. The city felt very far away.",
    date: "The Olympic pool",
  },
];

const ROTATIONS = [-2.5, 1.8, -1.2, 2.6, -3, 1.1];

function load(): Entry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Entry[]) : [];
  } catch {
    return [];
  }
}

export function GuestbookWall() {
  const [mine, setMine] = useState<Entry[]>([]);
  const [form, setForm] = useState({ name: "", from: "", note: "" });
  const [writing, setWriting] = useState(false);

  useEffect(() => setMine(load()), []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.note.trim()) return;
    const entry: Entry = {
      id: crypto.randomUUID(),
      name: form.name.trim(),
      from: form.from.trim() || "A traveller",
      note: form.note.trim().slice(0, 240),
      date: new Date().toLocaleDateString(undefined, {
        year: "numeric",
        month: "long",
      }),
    };
    const next = [entry, ...mine].slice(0, 24);
    setMine(next);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* private browsing — the card still shows for this session */
    }
    setForm({ name: "", from: "", note: "" });
    setWriting(false);
  };

  const cards = [...mine, ...SEED];
  const field =
    "w-full min-h-[44px] border border-white/20 bg-transparent px-3 py-2 text-sm text-white outline-none placeholder:text-white/30 focus:border-white";

  return (
    <section
      aria-labelledby="guestbook-heading"
      className="bg-black px-5 py-24 text-white sm:px-8 lg:px-12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.42em] text-white/45">
              The guestbook wall
            </p>
            <h2
              id="guestbook-heading"
              className="mt-4 max-w-[18ch] font-serif text-4xl leading-tight md:text-5xl"
            >
              Leave a line in the ledger
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setWriting((v) => !v)}
            className="min-h-[48px] border border-white/35 px-7 text-[11px] uppercase tracking-[0.28em] transition-colors hover:bg-white hover:text-black"
          >
            {writing ? "Never mind" : "Write a card"}
          </button>
        </div>

        <AnimatePresence initial={false}>
          {writing ? (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={submit}
              className="mt-10 overflow-hidden"
            >
              <div className="grid grid-cols-1 gap-4 border border-white/15 p-6 sm:grid-cols-2">
                <input
                  className={field}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
                <input
                  className={field}
                  placeholder="Where you travelled from"
                  value={form.from}
                  onChange={(e) => setForm({ ...form, from: e.target.value })}
                />
                <textarea
                  className={`${field} resize-none sm:col-span-2`}
                  rows={3}
                  maxLength={240}
                  placeholder="What will you remember about Ghion?"
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  required
                />
                <button
                  type="submit"
                  className="min-h-[48px] bg-white px-7 text-[11px] uppercase tracking-[0.28em] text-black transition-opacity hover:opacity-85 sm:col-span-2"
                >
                  Pin it to the wall
                </button>
              </div>
              <p className="mt-3 text-[11px] text-white/40">
                Cards are kept in this browser only — your note stays with you.
              </p>
            </motion.form>
          ) : null}
        </AnimatePresence>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence initial={false}>
            {cards.map((c, i) => (
              <motion.article
                key={c.id}
                layout
                initial={{ opacity: 0, y: 20, rotate: 0 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  rotate: ROTATIONS[i % ROTATIONS.length],
                }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                className="relative bg-[#f1ece1] p-6 text-black shadow-[0_20px_40px_-24px_rgba(0,0,0,0.9)]"
              >
                <span
                  aria-hidden
                  className="paper-grain pointer-events-none absolute inset-0 opacity-70"
                />
                <span
                  aria-hidden
                  className="absolute -top-3 left-1/2 h-6 w-16 -translate-x-1/2 rotate-[-3deg] bg-white/60 mix-blend-multiply"
                />
                <p className="relative font-hand text-xl leading-snug text-black/80">
                  {c.note}
                </p>
                <div className="relative mt-6 flex items-baseline justify-between border-t border-black/15 pt-3 text-[10px] uppercase tracking-[0.22em] text-black/50">
                  <span>
                    {c.name} · {c.from}
                  </span>
                  <span>{c.date}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
