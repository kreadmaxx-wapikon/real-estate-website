"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { BusinessInfo } from "@/lib/businessDefaults";
import { glassCtaHover, primaryCtaHover, springSnappy } from "@/lib/motion";

const MotionA = motion.a;

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export default function HeroCTAs({
  business,
}: {
  business: Pick<BusinessInfo, "phone" | "name">;
}) {
  const reduceMotion = useReducedMotion();
  const callNumber = "8409700152";
  const whatsappHref = `https://wa.me/${callNumber}?text=${encodeURIComponent(
    `Hi ${business.name}, I am interested in your properties. Please share available options.`
  )}`;

  const callClass =
    "group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-[#4F46E5] to-purple-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-indigo-500/30 outline-none transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/40 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900/40 sm:w-auto sm:px-7 sm:text-sm sm:font-bold";

  const waClass =
    "group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-black/15 outline-none backdrop-blur-md transition-all duration-300 hover:bg-white/20 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900/50 sm:w-auto sm:px-7 sm:text-sm";

  const arrow = (
    <svg
      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );

  if (reduceMotion) {
    return (
      <div className="mt-6 flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
        <a
          href={`tel:${callNumber}`}
          className={`${callClass} hover:scale-[1.03] active:scale-[0.98]`}
          aria-label={`Call ${business.name} at ${callNumber}`}
        >
          <PhoneIcon className="h-4 w-4 shrink-0" />
          <span>Call Now</span>
          {arrow}
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className={`${waClass} hover:scale-[1.03] active:scale-[0.98]`}
          aria-label={`Message ${business.name} on WhatsApp`}
        >
          <span>WhatsApp Us</span>
          {arrow}
        </a>
      </div>
    );
  }

  return (
    <div className="mt-6 flex w-full min-w-0 flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
      <MotionA
        href={`tel:${callNumber}`}
        className={callClass}
        aria-label={`Call ${business.name} at ${callNumber}`}
        whileHover={primaryCtaHover}
        whileTap={{ scale: 0.97 }}
        transition={springSnappy}
      >
        <PhoneIcon className="h-4 w-4 shrink-0" />
        <span>Call Now</span>
        {arrow}
      </MotionA>
      <MotionA
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className={waClass}
        aria-label={`Message ${business.name} on WhatsApp`}
        whileHover={glassCtaHover}
        whileTap={{ scale: 0.97 }}
        transition={springSnappy}
      >
        <span>WhatsApp Us</span>
        {arrow}
      </MotionA>
    </div>
  );
}
