"use client";

import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SectionHeader, { SectionHeaderRule } from "@/components/home/SectionHeader";
import { EASE_OUT_SOFT, EASE_PREMIUM } from "@/lib/motion";

function QuoteIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="48"
      height="48"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-1.304.372-2.465 1.127-3.472.71-.96 1.59-1.738 2.632-2.327C7.81 6.461 8.97 6 10.585 6v2.006c-1.672 0-2.839.592-3.473 1.772-.664 1.225-.999 2.572-.999 4.036 0 1.537.305 2.807.913 3.808.614 1.001 1.445 1.502 2.499 1.502V22c-1.188-.103-2.264-.36-3.219-.766zm10 0c-1.03-1.094-1.583-2.322-1.583-4.311 0-1.304.372-2.465 1.127-3.472.709-.96 1.59-1.738 2.631-2.327C17.81 6.461 18.97 6 20.585 6v2.006c-1.672 0-2.839.592-3.473 1.772-.664 1.225-1 2.572-1 4.036 0 1.537.305 2.807.914 3.808.613 1.001 1.444 1.502 2.498 1.502V22c-1.188-.103-2.264-.36-3.218-.766z" />
    </svg>
  );
}

function Stars() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="h-4 w-4 text-amber-400"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

const TESTIMONIALS = [
  {
    quote:
      "The listings were detailed and exactly matched what we needed. The inquiry response was quick.",
    name: "Amit Kumar",
    role: "Home buyer",
  },
  {
    quote:
      "Premium UI, easy filters, and clear property info. We found our place faster than expected.",
    name: "Neha Singh",
    role: "Investor",
  },
  {
    quote:
      "Great experience from browsing to inquiry. ProXpert feels professional and trustworthy.",
    name: "Ravi Prakash",
    role: "First-time buyer",
  },
] as const;

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function TestimonialsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-hidden py-14 sm:py-16 md:py-24">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-100 via-indigo-50/90 to-violet-100/80"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/40 to-violet-100/50"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-20 top-20 h-96 w-96 rounded-full bg-violet-300/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-indigo-200/30 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-indigo-500/0 via-indigo-400/40 to-violet-500/0"
        aria-hidden
      />

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl min-w-0 px-3 sm:px-4 md:px-6">
        <FadeIn y={16} scaleIn>
          <SectionHeader
            label="Client stories"
            title="Loved by buyers & investors"
            description="Real feedback from people who browsed listings, reached out, and moved forward with clarity."
            labelTone="violet"
          />
          <SectionHeaderRule accentClassName="h-2 w-2 shrink-0 rotate-45 rounded-[2px] bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-sm shadow-violet-500/40" />
        </FadeIn>

        <ScrollReveal delay={0.06}>
        <div className="grid min-w-0 grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
          {TESTIMONIALS.map((t, i) => {
            const card = (
              <div className="rounded-2xl bg-gradient-to-br from-slate-200/72 via-slate-100/55 to-violet-200/55 p-px transition-[background,box-shadow] duration-500 ease-out group-hover:from-violet-500/88 group-hover:via-fuchsia-500/72 group-hover:to-indigo-600/75">
                <div className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-[15px] border border-white/55 bg-white/88 p-6 shadow-lg shadow-violet-900/[0.06] backdrop-blur-xl ring-1 ring-violet-500/[0.07] transition-[border-color,box-shadow] duration-500 ease-out md:p-9 lg:p-10 group-hover:border-violet-200/75 group-hover:shadow-2xl group-hover:shadow-violet-500/20 group-hover:ring-violet-300/22">
                <QuoteIcon className="absolute right-6 top-6 text-indigo-100" />
                <div className="relative">
                  <Stars />
                  <p className="mt-5 text-sm font-normal leading-[1.75] text-slate-700 md:text-base md:leading-[1.7]">
                    “{t.quote}”
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-4 border-t border-slate-100/90 pt-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-[#4F46E5] to-purple-600 text-sm font-bold text-white shadow-md shadow-indigo-500/25">
                    {initials(t.name)}
                  </span>
                  <div>
                    <div className="font-display font-bold tracking-tight text-luxury-secondary">
                      {t.name}
                    </div>
                    <div className="text-xs font-medium text-slate-500 md:text-sm">
                      {t.role}
                    </div>
                  </div>
                </div>
                </div>
              </div>
            );

            if (reduceMotion) {
              return (
                <div
                  key={t.name}
                  className="group min-w-0 rounded-2xl transition-transform duration-300 hover:-translate-y-1"
                >
                  {card}
                </div>
              );
            }

            return (
              <div key={t.name} className="h-full min-w-0 [perspective:920px]">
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
                    rotateX: -2,
                    rotateY: 2,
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
