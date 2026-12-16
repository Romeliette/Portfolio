"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin top bar that trails the scroll position with spring lag. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 80, damping: 22, mass: 0.6 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-foreground"
    />
  );
}
