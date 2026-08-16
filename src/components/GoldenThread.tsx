"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/**
 * The Golden Thread — a single unbroken line of gilded silk that grows as the
 * visitor descends through the archive. It is the visual through-line of the
 * entire experience: history, quietly stitching itself together.
 */
export function GoldenThread() {
  const { scrollYProgress } = useScroll();
  const height = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed top-0 left-4 md:left-8 z-40 h-screen w-px"
    >
      {/* faint guide */}
      <div className="absolute inset-0 w-px bg-gradient-to-b from-transparent via-gold/10 to-transparent" />

      {/* the living thread */}
      <motion.div
        style={{ scaleY: height, transformOrigin: "top" }}
        className="absolute inset-0 w-px bg-gradient-to-b from-gold-soft via-gold to-gold-deep shadow-[0_0_12px_rgba(197,160,89,0.55)]"
      />

      {/* seal at the head of the thread */}
      <motion.div
        style={{
          y: useSpring(scrollYProgress, { stiffness: 120, damping: 30 }),
        }}
        className="absolute top-0 left-1/2 -translate-x-1/2"
      >
        <div className="relative -translate-y-1 h-2 w-2 rounded-full bg-gold shadow-[0_0_16px_rgba(197,160,89,0.9)]" />
      </motion.div>
    </div>
  );
}
