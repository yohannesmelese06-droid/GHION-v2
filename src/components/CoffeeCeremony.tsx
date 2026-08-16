"use client";

import { motion } from "framer-motion";
import coffeeImg from "@/assets/coffee.jpg";
const coffee = coffeeImg.src;

/**
 * The Coffee Ceremony — hospitality before food.
 * A quiet, sensory chapter: rising steam, glowing embers, slow rotation of beans.
 */
export function CoffeeCeremony() {
  return (
    <section className="relative overflow-hidden bg-mahogany text-paper py-32 px-6 lg:px-10">
      {/* firelight glow */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at 25% 70%, rgba(197,160,89,0.25), transparent 55%), radial-gradient(ellipse at 80% 30%, rgba(232,150,80,0.15), transparent 60%)",
        }}
      />

      {/* drifting embers */}
      <div aria-hidden className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute block h-1 w-1 rounded-full bg-gold-soft"
            style={{
              left: `${(i * 83) % 100}%`,
              bottom: "-10px",
            }}
            animate={{
              y: [0, -600],
              opacity: [0, 0.7, 0],
              x: [0, i % 2 ? 30 : -30],
            }}
            transition={{
              duration: 10 + (i % 5),
              repeat: Infinity,
              delay: i * 1.2,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      <div className="relative mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Ritual object — the jebena */}
        <div className="lg:col-span-5 relative h-[520px] flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.4, ease: [0.19, 1, 0.22, 1] }}
            className="relative"
          >
            {/* rising steam */}
            {Array.from({ length: 3 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute left-1/2 -translate-x-1/2 -top-24 h-40 w-16 rounded-full bg-gradient-to-t from-paper/0 via-paper/20 to-paper/0 blur-2xl"
                animate={{
                  y: [-10, -60, -10],
                  opacity: [0, 0.6, 0],
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: i * 1.5,
                  ease: "easeInOut",
                }}
                style={{ left: `${45 + i * 5}%` }}
              />
            ))}

            {/* framed image with gold ring */}
            <div className="relative h-[380px] w-[380px] rounded-full overflow-hidden ring-1 ring-gold/40 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.6)]">
              <img
                src={coffee}
                alt="Ethiopian coffee ceremony"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-mahogany/60 via-transparent to-transparent" />
            </div>

            {/* slowly rotating beans ring */}
            <motion.div
              aria-hidden
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            >
              {Array.from({ length: 8 }).map((_, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const r = 210;
                return (
                  <span
                    key={i}
                    className="absolute h-2 w-3 rounded-full bg-gold-deep/70"
                    style={{
                      left: `calc(50% + ${Math.cos(angle) * r}px)`,
                      top: `calc(50% + ${Math.sin(angle) * r}px)`,
                      transform: `translate(-50%, -50%) rotate(${(angle * 180) / Math.PI}deg)`,
                    }}
                  />
                );
              })}
            </motion.div>
          </motion.div>
        </div>

        {/* Manuscript */}
        <div className="lg:col-span-7 space-y-8">
          <span className="text-gold text-[11px] font-medium tracking-[0.4em] uppercase">
            Buna · The Coffee Ceremony
          </span>
          <h2 className="font-serif text-4xl md:text-6xl leading-[1.05] text-paper">
            Hospitality, poured{" "}
            <em className="font-normal text-gold-soft">three times.</em>
          </h2>
          <div className="gold-rule w-24 opacity-60" />
          <p className="text-lg leading-relaxed text-paper/75 text-pretty max-w-[55ch]">
            Before there is food, there is fire. Before there is fire, there is
            welcome. On the terrace at dusk, green beans blush over glowing
            embers, frankincense drifts through the garden, and the jebena is
            lifted three times — <em>Abol, Tona, Baraka</em> — a blessing
            offered to every guest who sits with us.
          </p>

          <ol className="mt-10 grid grid-cols-3 gap-6 text-sm">
            {[
              { name: "Abol", meaning: "The first pour — the awakening." },
              {
                name: "Tona",
                meaning: "The second — the conversation deepens.",
              },
              {
                name: "Baraka",
                meaning: "The third — the blessing takes hold.",
              },
            ].map((step, i) => (
              <li key={step.name} className="border-t border-gold/20 pt-4">
                <div className="text-[10px] uppercase tracking-[0.35em] text-gold/70 mb-2">
                  Pour {String(i + 1).padStart(2, "0")}
                </div>
                <div className="font-serif text-xl text-paper mb-1">
                  {step.name}
                </div>
                <div className="text-paper/60 text-sm leading-relaxed">
                  {step.meaning}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
