"use client";

import { motion, useReducedMotion } from "framer-motion";
import { DURATION, EASE_PREMIUM } from "@/lib/motion";

/**
 * Full-width block reveal on scroll — opacity, lift, and subtle scale.
 */
export default function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 24,
  scaleOrigin = 0.987,
  margin = "-72px",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  /** Initial scale (e.g. 0.987); set 1 to disable */
  scaleOrigin?: number;
  margin?: string;
}) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, scale: scaleOrigin }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin }}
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
