"use client";

import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/**
 * Brand note: the concierge is an *archivist*, not a chatbot — the guest is
 * consulting the hotel's memory, and the panel reads like a card catalogue.
 */
const OPENERS = [
  "What happened here in 1951?",
  "Which room should I take?",
  "Tell me about the Jazz Village",
];

export function Archivist() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: "/api/archivist" }),
    onError: (e) =>
      setError(
        /429/.test(e.message)
          ? "The archive is busy. Please try again in a moment."
          : /402/.test(e.message)
            ? "The archive is closed for today."
            : "The archivist could not be reached.",
      ),
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open, status]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, status]);

  const ask = (text: string) => {
    if (!text.trim() || busy) return;
    setError(null);
    setInput("");
    void sendMessage({ text: text.trim() });
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close the Archivist" : "Ask the Archivist"}
        className="fixed bottom-6 right-6 z-[92] flex min-h-[52px] items-center gap-3 border border-white/25 bg-black px-5 text-[10px] uppercase tracking-[0.28em] text-white shadow-2xl transition-colors hover:bg-white hover:text-black"
      >
        <span
          aria-hidden
          className="font-serif text-base normal-case tracking-normal"
        >
          A
        </span>
        {open ? "Close" : "The Archivist"}
      </button>

      <AnimatePresence>
        {open ? (
          <motion.aside
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.19, 1, 0.22, 1] }}
            aria-label="The Archivist"
            className="fixed bottom-[88px] right-6 z-[92] flex max-h-[70vh] w-[min(380px,calc(100vw-3rem))] flex-col border border-white/15 bg-black text-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)]"
          >
            <header className="border-b border-white/12 px-5 py-4">
              <p className="text-[10px] uppercase tracking-[0.34em] text-white/45">
                Ghion archive desk
              </p>
              <p className="mt-1 font-serif text-xl">The Archivist</p>
            </header>

            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-5 py-5 text-sm"
            >
              {messages.length === 0 ? (
                <div className="space-y-4">
                  <p className="leading-relaxed text-white/65">
                    I keep the record of this house — 1951 to tonight. Ask me
                    anything about Ghion, its gardens, its rooms or its music.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {OPENERS.map((o) => (
                      <button
                        key={o}
                        type="button"
                        onClick={() => ask(o)}
                        className="border border-white/20 px-3 py-2 text-left text-xs text-white/70 transition-colors hover:border-white hover:text-white"
                      >
                        {o}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              {messages.map((m) => {
                const text = m.parts
                  .map((p) => (p.type === "text" ? p.text : ""))
                  .join("");
                if (!text) return null;
                return m.role === "user" ? (
                  <p
                    key={m.id}
                    className="ml-auto w-fit max-w-[85%] bg-white px-3 py-2 text-black"
                  >
                    {text}
                  </p>
                ) : (
                  <p
                    key={m.id}
                    className="max-w-[95%] whitespace-pre-wrap leading-relaxed text-white/80"
                  >
                    {text}
                  </p>
                );
              })}

              {status === "submitted" ? (
                <p className="animate-pulse text-white/40">
                  Consulting the archive…
                </p>
              ) : null}
              {error ? <p className="text-white/60">{error}</p> : null}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex items-end gap-2 border-t border-white/12 p-3"
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    ask(input);
                  }
                }}
                placeholder="Ask the archive…"
                className="max-h-28 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2 text-sm text-white outline-none placeholder:text-white/35"
              />
              <button
                type="submit"
                disabled={busy || !input.trim()}
                className="h-11 shrink-0 border border-white/25 px-4 text-[10px] uppercase tracking-[0.24em] transition-colors hover:bg-white hover:text-black disabled:opacity-35"
              >
                Ask
              </button>
            </form>
          </motion.aside>
        ) : null}
      </AnimatePresence>
    </>
  );
}
