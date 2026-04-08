"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

export default function FadeIn({
  children,
  className,
  delay = 0,
  y = 20,
  once = true,
  margin = "-56px",
  scaleIn = false,
}: {
  children: React.ReactNode;
  className?: string;
  /** Seconds */
  delay?: number;
  y?: number;
  once?: boolean;
  margin?: string;
  /** Subtle zoom-in with fade */
  scaleIn?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        y,
        scale: scaleIn ? 0.985 : 1,
      }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, margin }}
      transition={{
        duration: DURATION.section,
        delay,
        ease: EASE_PREMIUM,
      }}
    >
      {children}
    </motion.div>
  );
}
