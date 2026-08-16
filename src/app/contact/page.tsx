"use client";

import { PageIntro } from "@/components/PageIntro";

function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="Correspondence"
        title="The Concierge"
        lede="A private line for guests, hosts and honoured travellers. Written correspondence is answered within the day."
      />

      <section className="pb-32 px-6 lg:px-10">
        <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-10">
            {[
              {
                label: "In Residence",
                body: ["Ras Desta Damtew Street", "Addis Ababa, Ethiopia"],
              },
              {
                label: "By Telephone",
                body: ["+251 11 551 3222", "Daily · 06:00 — 23:00 EAT"],
              },
              {
                label: "By Letter",
                body: ["concierge@ghion.com", "reservations@ghion.com"],
              },
              {
                label: "Private Enquiries",
                body: [
                  "events@ghion.com",
                  "For weddings, receptions and state occasions.",
                ],
              },
            ].map((c) => (
              <div key={c.label} className="border-t border-mahogany/15 pt-6">
                <span className="text-[10px] uppercase tracking-[0.35em] text-gold">
                  {c.label}
                </span>
                <div className="mt-3 space-y-1 font-serif text-2xl text-mahogany">
                  {c.body.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <form
            className="bg-paper-warm p-10 lg:p-14 paper-grain"
            onSubmit={(e) => e.preventDefault()}
          >
            <span className="text-[10px] uppercase tracking-[0.35em] text-gold">
              Compose a Letter
            </span>
            <h2 className="font-serif text-3xl text-mahogany mt-4 mb-8">
              To the Concierge
            </h2>
            <div className="space-y-6">
              {[
                { label: "Your Name", type: "text" },
                { label: "Your Address", type: "email" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[10px] uppercase tracking-[0.3em] text-ink/50 mb-2">
                    {f.label}
                  </label>
                  <input
                    type={f.type}
                    className="w-full bg-transparent border-b border-mahogany/30 py-2 focus:border-gold focus:outline-none text-lg"
                  />
                </div>
              ))}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.3em] text-ink/50 mb-2">
                  Your Message
                </label>
                <textarea
                  rows={5}
                  className="w-full bg-transparent border-b border-mahogany/30 py-2 focus:border-gold focus:outline-none text-lg resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full mt-4 bg-mahogany py-4 text-[11px] font-medium uppercase tracking-[0.35em] text-paper hover:bg-gold hover:text-mahogany transition-colors duration-500"
              >
                Send with the Post
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}

export default Contact;
