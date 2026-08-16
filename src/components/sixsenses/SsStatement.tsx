"use client";

import { motion } from "framer-motion";

/** Centred brand statement on paper — the calm beat after the hero. */
export function SsStatement() {
  return (
    <section className="bg-paper px-6 py-28 lg:py-40">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.19, 1, 0.22, 1] }}
        className="mx-auto max-w-3xl text-center"
      >
        <p className="text-[10px] uppercase tracking-[0.42em] text-terra">
          Addis Ababa · Since 1951
        </p>
        <h2 className="mt-8 text-balance font-serif text-3xl font-light leading-[1.25] text-ink sm:text-[2.75rem]">
          Commissioned by Emperor Haile Selassie I beside the Jubilee Palace,
          Ghion has hosted heads of state, jazz legends and half a century of
          Ethiopian life.
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-pretty leading-relaxed text-ink/60">
          Old jacaranda, a spring-fed pool, coffee roasted at your table and the
          African Jazz Village after dark — all of it a ten-minute walk from
          Meskel Square.
        </p>
      </motion.div>
    </section>
  );
}
