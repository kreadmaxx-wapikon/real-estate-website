"use client";

import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SectionHeader, { SectionHeaderRule } from "@/components/home/SectionHeader";
import { EASE_OUT_SOFT, EASE_PREMIUM } from "@/lib/motion";

function IconPremium() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function IconFast() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  );
}

function IconVerified() {
  return (
    <svg
      className="h-7 w-7"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

const FEATURES = [
  {
    title: "Premium Listings",
    desc: "Only quality properties with clear descriptions, professional photography, and multiple images for every listing.",
    icon: IconPremium,
    iconWrap:
      "bg-gradient-to-br from-violet-500/15 to-indigo-500/10 text-indigo-600",
  },
  {
    title: "Fast Inquiries",
    desc: "Submit a request in seconds. Our team responds quickly so you never miss the right opportunity.",
    icon: IconFast,
    iconWrap:
      "bg-gradient-to-br from-amber-500/15 to-orange-500/10 text-amber-600",
  },
  {
    title: "Verified Details",
    desc: "Location, amenities, and pricing are organized for clarity—so you can compare and decide with confidence.",
    icon: IconVerified,
    iconWrap:
      "bg-gradient-to-br from-emerald-500/15 to-teal-500/10 text-emerald-600",
  },
] as const;

export default function FeaturesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-hidden bg-slate-100 py-14 sm:py-16 md:py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-300/70 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-[5%] top-1/3 h-56 w-56 rounded-full bg-indigo-200/25 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl min-w-0 px-3 sm:px-4 md:px-6">
        <FadeIn y={16} scaleIn>
          <SectionHeader
            label="Why ProXpert"
            title="Built for a premium experience"
            description="Everything you need to discover properties with confidence—from curated listings and transparent details to responsive support when you are ready to move."
            labelTone="indigo"
          />
          <SectionHeaderRule />
        </FadeIn>

        <ScrollReveal delay={0.06}>
        <div className="grid grid-cols-1 gap-5 min-w-0 md:grid-cols-3 md:gap-8">
          {FEATURES.map((item, i) => {
            const Icon = item.icon;
            const card = (
              <div className="rounded-2xl bg-gradient-to-br from-slate-200/75 via-slate-200/55 to-slate-300/70 p-px transition-[background,box-shadow] duration-500 ease-out group-hover:from-indigo-500/90 group-hover:via-violet-500/85 group-hover:to-fuchsia-500/80">
                <div className="flex h-full flex-col rounded-[15px] border border-white/70 bg-white/92 p-8 shadow-lg shadow-slate-900/[0.06] backdrop-blur-xl ring-1 ring-slate-900/[0.03] transition-[border-color,box-shadow] duration-500 ease-out md:p-9 lg:p-10 group-hover:border-indigo-200/60 group-hover:shadow-2xl group-hover:shadow-indigo-500/15 group-hover:ring-indigo-300/12">
                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ring-1 ring-inset ring-white/60 shadow-sm ${item.iconWrap}`}
                >
                  <Icon />
                </div>
                <h3 className="font-display mt-6 text-lg font-bold tracking-tight text-luxury-secondary md:text-xl">
                  {item.title}
                </h3>
                <p className="mt-4 flex-1 text-sm font-normal leading-[1.75] text-slate-600 md:text-base md:leading-[1.7]">
                  {item.desc}
                </p>
                </div>
              </div>
            );

            if (reduceMotion) {
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl transition-transform hover:-translate-y-1"
                >
                  {card}
                </div>
              );
            }

            return (
              <div key={item.title} className="h-full [perspective:920px]">
                <motion.div
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    delay: i * 0.08,
                    duration: 0.48,
                    ease: EASE_OUT_SOFT,
                  }}
                  whileHover={{
                    y: -10,
                    scale: 1.02,
                    rotateX: -2.5,
                    rotateY: 2.5,
                    transition: { duration: 0.42, ease: EASE_PREMIUM },
                  }}
                  style={{ transformStyle: "preserve-3d" }}
                  className="group h-full"
                >
                  {card}
                </motion.div>
              </div>
            );
          })}
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
