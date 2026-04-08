"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { BusinessInfo } from "@/lib/businessDefaults";
import { primaryCtaHover, softCtaHover, springSnappy } from "@/lib/motion";

const MotionA = motion.a;

export default function AboutActions({
  business,
}: {
  business: Pick<BusinessInfo, "name" | "phone">;
}) {
  const reduceMotion = useReducedMotion();
  const wa = `https://wa.me/${business.phone}?text=${encodeURIComponent(
    `Hi ${business.name}, I'd like to know more about your properties.`
  )}`;

  if (reduceMotion) {
    return (
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={`tel:${business.phone}`} className="luxury-btn-primary">
          Call {business.name}
        </a>
        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          className="luxury-btn-soft"
        >
          WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <MotionA
        href={`tel:${business.phone}`}
        className="luxury-btn-primary"
        whileHover={primaryCtaHover}
        whileTap={{ scale: 0.97 }}
        transition={springSnappy}
      >
        Call {business.name}
      </MotionA>
      <MotionA
        href={wa}
        target="_blank"
        rel="noreferrer"
        className="luxury-btn-soft"
        whileHover={softCtaHover}
        whileTap={{ scale: 0.97 }}
        transition={springSnappy}
      >
        WhatsApp
      </MotionA>
    </div>
  );
}
