"use client";

import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.19, 1, 0.22, 1] as const;

/**
 * Cinematic cross-fade between routes: the outgoing page dips away while a
 * gilded wipe sweeps across, then the incoming page rises into frame.
 * NB: no transform/filter is left on the wrapper after the animation, so
 * `position: fixed` children (lightbox, nav) keep the viewport as containing block.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={pathname} className="pointer-events-none">
          <motion.span
            aria-hidden
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            exit={{ scaleX: 1 }}
            transition={{ duration: 0.85, ease: EASE }}
            style={{ transformOrigin: "right" }}
            className="pointer-events-none fixed inset-0 z-[95] bg-gradient-to-r from-mahogany via-black to-mahogany"
          />
          <motion.span
            aria-hidden
            initial={{ opacity: 0.9 }}
            animate={{ opacity: 0 }}
            exit={{ opacity: 0.9 }}
            transition={{ duration: 1, ease: EASE }}
            className="pointer-events-none fixed inset-x-0 top-0 z-[96] h-px bg-gold"
          />
        </motion.div>
      </AnimatePresence>
    </>
  );
}
