"use client";

import { motion, useReducedMotion } from "framer-motion";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import { EASE_OUT_SOFT, EASE_PREMIUM } from "@/lib/motion";

const STATS = [
  {
    value: "500+",
    label: "Properties",
    hint: "Verified inventory",
  },
  {
    value: "100+",
    label: "Happy Clients",
    hint: "Closed with care",
  },
  {
    value: "24/7",
    label: "Support",
    hint: "Always within reach",
  },
] as const;

export default function StatsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="relative overflow-x-hidden border-y border-white/10 bg-slate-900 py-11 text-white sm:py-14 md:py-16"
      aria-label="Company highlights"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 opacity-90"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_120%,rgba(88,28,135,0.35),transparent_45%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-20 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-indigo-400/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 top-0 h-80 w-80 rounded-full bg-violet-500/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-px w-[min(90%,720px)] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl min-w-0 px-3 sm:px-4 md:px-6">
        <FadeIn y={12}>
          <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-white/80">
            Proof in the numbers
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-center text-sm font-normal leading-[1.75] text-white/65 md:text-base md:leading-[1.7]">
            A track record built on transparency, premium stock, and people who
            stay with us for the long run.
          </p>
        </FadeIn>

        <ScrollReveal delay={0.08} className="mt-10 md:mt-12">
          <div className="grid gap-6 sm:grid-cols-3 sm:gap-5">
            {STATS.map((s, i) => {
              const cell = (
                <div className="relative">
                  <div
                    className="pointer-events-none absolute -inset-1 rounded-[1.35rem] bg-gradient-to-br from-indigo-400/35 via-purple-500/20 to-fuchsia-600/25 opacity-70 blur-xl"
                    aria-hidden
                  />
                  <div
                    className="pointer-events-none absolute inset-x-4 -bottom-2 h-12 rounded-full bg-indigo-500/15 blur-2xl"
                    aria-hidden
                  />
                  <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-white/10 p-7 shadow-2xl shadow-black/30 backdrop-blur-xl ring-1 ring-white/10 md:p-8">
                    <div
                      className="pointer-events-none absolute -right-6 -top-6 h-32 w-32 rounded-full bg-gradient-to-br from-violet-400/30 to-indigo-600/10 blur-2xl"
                      aria-hidden
                    />
                    <p className="text-4xl font-black tabular-nums tracking-tight md:text-5xl">
                      <span className="bg-gradient-to-br from-white via-indigo-100 to-violet-200 bg-clip-text text-transparent">
                        {s.value}
                      </span>
                    </p>
                  <p className="font-display mt-2 text-base font-bold tracking-tight text-white md:text-lg">
                    {s.label}
                  </p>
                  <p className="mt-1.5 text-xs font-normal text-white/55 md:text-sm">
                      {s.hint}
                    </p>
                  </div>
                </div>
              );

              if (reduceMotion) {
                return <div key={s.label}>{cell}</div>;
              }

              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-48px" }}
                  transition={{
                    delay: i * 0.1,
                    duration: 0.5,
                    ease: EASE_OUT_SOFT,
                  }}
                  whileHover={{
                    y: -5,
                    transition: { duration: 0.35, ease: EASE_PREMIUM },
                  }}
                >
                  {cell}
                </motion.div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
