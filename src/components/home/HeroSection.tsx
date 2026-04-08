"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import type { BusinessInfo } from "@/lib/businessDefaults";
import PropertySearchBar from "@/components/home/PropertySearchBar";
import HeroCTAs from "@/components/home/HeroCTAs";
import { DURATION, EASE_OUT_SOFT, EASE_PREMIUM } from "@/lib/motion";

const HERO_BG =
  "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=2000&q=85";

function ScrollCue({ staticMotion }: { staticMotion?: boolean }) {
  const dot = (
    <circle cx="12" cy="11" r="1.75" fill="currentColor" />
  );
  return (
    <svg
      className="h-9 w-5 text-white/55"
      viewBox="0 0 24 40"
      fill="none"
      aria-hidden
    >
      <rect
        x="5"
        y="4"
        width="14"
        height="22"
        rx="7"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      {staticMotion ? (
        <g>{dot}</g>
      ) : (
        <motion.g
          animate={{ y: [0, 7, 0] }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {dot}
        </motion.g>
      )}
      <path
        d="M8 32l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function HeroSection({
  business,
}: {
  business: Pick<BusinessInfo, "name" | "phone">;
}) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 140]
  );

  function scrollToNext() {
    document.getElementById("discover-more")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.09,
        delayChildren: reduceMotion ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : DURATION.section,
        ease: EASE_PREMIUM,
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative -mt-16 min-h-[min(100dvh,560px)] overflow-hidden pt-16 sm:min-h-[580px] md:-mt-[4.25rem] md:min-h-[620px] md:pt-[4.25rem]"
      aria-label="Introduction"
    >
      <motion.div
        className="absolute inset-0 scale-[1.12] bg-cover bg-center will-change-transform"
        style={{
          y: parallaxY,
          backgroundImage: `url(${HERO_BG})`,
        }}
        aria-hidden
      />

      <div
        className="absolute inset-0 bg-gradient-to-br from-[#020617]/95 via-[#0F172A]/88 to-[#1e1b4b]/75"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/20 to-transparent"
        aria-hidden
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(99,102,241,0.22),transparent)]"
        aria-hidden
      />

      {!reduceMotion ? (
        <div
          className="hero-anim-gradient pointer-events-none absolute inset-0 opacity-80 mix-blend-soft-light"
          aria-hidden
        />
      ) : (
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(99,102,241,0.12),transparent_45%,rgba(167,139,250,0.1),transparent_70%)]"
          aria-hidden
        />
      )}

      <motion.div
        className="pointer-events-none absolute -left-32 top-1/4 h-[min(55vw,420px)] w-[min(55vw,420px)] rounded-full bg-violet-500/25 blur-3xl"
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { y: [0, -14, 0], x: [0, 8, 0], scale: [1, 1.04, 1] }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="pointer-events-none absolute -right-24 top-[12%] h-[min(48vw,380px)] w-[min(48vw,380px)] rounded-full bg-indigo-400/20 blur-3xl"
        aria-hidden
        animate={
          reduceMotion
            ? undefined
            : { y: [0, 16, 0], x: [0, -10, 0], scale: [1, 1.06, 1] }
        }
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-[10%] left-[18%] h-56 w-56 rounded-full bg-cyan-400/12 blur-3xl md:h-72 md:w-72"
        aria-hidden
        animate={
          reduceMotion ? undefined : { y: [0, -20, 0], opacity: [0.55, 0.85, 0.55] }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.8,
        }}
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 right-[8%] h-48 w-48 rounded-full bg-fuchsia-500/15 blur-3xl md:h-64 md:w-64"
        aria-hidden
        animate={
          reduceMotion ? undefined : { y: [0, 12, 0], scale: [1, 1.08, 1] }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_85%_75%,rgba(52,211,153,0.08),transparent)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(15,23,42,0)_40%,rgba(99,102,241,0.06)_50%,rgba(15,23,42,0)_60%)]"
        aria-hidden
      />

      <motion.div
        className="relative mx-auto max-w-6xl min-w-0 px-3 py-20 sm:px-4 md:py-24"
        initial={reduceMotion ? undefined : { opacity: 0, y: 12 }}
        animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={reduceMotion ? undefined : { duration: 0.55, ease: EASE_OUT_SOFT }}
      >
        <motion.div
          className="flex min-w-0 flex-col gap-6"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={containerVariants}
        >
          <div className="min-w-0 max-w-3xl text-left">
            <motion.div
              variants={itemVariants}
              className="inline-flex max-w-full items-center rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-white/95 shadow-xl shadow-black/25 backdrop-blur-xl ring-1 ring-white/15 sm:px-4 sm:text-[11px]"
            >
              Premium Real Estate
            </motion.div>

            <motion.h1
              className="font-display mt-5 max-w-full text-[1.85rem] font-bold leading-[1.08] tracking-tight text-balance sm:mt-7 sm:text-5xl sm:leading-[1.05] md:text-6xl lg:text-7xl"
              variants={itemVariants}
            >
              <span className="block text-white">
                <span className="bg-gradient-to-r from-white via-cyan-100/95 to-white bg-clip-text text-transparent">
                  Find
                </span>{" "}
                your{" "}
                <span className="bg-gradient-to-r from-cyan-200 via-white to-violet-200 bg-clip-text text-transparent">
                  next
                </span>
              </span>
              <span className="mt-1 block bg-gradient-to-r from-sky-200 via-indigo-100 to-fuchsia-200 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(129,140,248,0.25)]">
                dream property
              </span>
              <span className="font-display mt-2 block text-[1.35rem] font-bold leading-snug sm:text-3xl md:text-4xl lg:text-5xl">
                <span className="text-white/90">with </span>
                <span className="break-words bg-gradient-to-r from-amber-200 via-white to-emerald-200 bg-clip-text text-transparent">
                  {business.name}
                </span>
              </span>
            </motion.h1>

            <motion.p
              className="mt-5 max-w-2xl text-[0.9375rem] font-normal leading-[1.7] text-white/85 sm:mt-6 sm:text-base md:text-lg md:leading-[1.7]"
              variants={itemVariants}
            >
              <span className="bg-gradient-to-r from-emerald-200/95 via-white to-cyan-200/90 bg-clip-text font-medium text-transparent">
                Curated
              </span>{" "}
              listings,{" "}
              <span className="bg-gradient-to-r from-sky-200 to-indigo-200 bg-clip-text font-medium text-transparent">
                verified
              </span>{" "}
              details, and fast inquiries. Explore properties across your
              preferred locations—
              <span className="bg-gradient-to-r from-violet-200 via-fuchsia-200 to-white bg-clip-text font-medium text-transparent">
                effortlessly
              </span>
              .
            </motion.p>

            <motion.div
              className="mt-6 flex flex-col gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3"
              variants={itemVariants}
            >
              <span className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white/95 shadow-lg shadow-black/20 backdrop-blur-xl ring-1 ring-white/10 sm:w-auto sm:justify-start">
                <svg
                  className="h-4 w-4 shrink-0 text-emerald-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                Verified Listings
              </span>
              <span className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white/95 shadow-lg shadow-black/20 backdrop-blur-xl ring-1 ring-white/10 sm:w-auto sm:justify-start">
                <svg
                  className="h-4 w-4 shrink-0 text-sky-300"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                Trusted by 100+ clients
              </span>
            </motion.div>
          </div>

          <motion.div className="w-full min-w-0" variants={itemVariants}>
            <PropertySearchBar />
          </motion.div>

          <motion.div variants={itemVariants} className="max-w-3xl text-left">
            <HeroCTAs business={business} />
          </motion.div>

          <motion.div
            className="mt-10 flex flex-col items-center gap-2"
            variants={itemVariants}
          >
            {reduceMotion ? (
              <button
                type="button"
                onClick={scrollToNext}
                className="group flex flex-col items-center gap-2 rounded-xl px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 outline-none transition hover:text-white/80 focus-visible:ring-2 focus-visible:ring-white/40"
                aria-label="Scroll to next section"
              >
                <span>Discover</span>
                <ScrollCue staticMotion />
              </button>
            ) : (
              <motion.button
                type="button"
                onClick={scrollToNext}
                className="group flex flex-col items-center gap-2 rounded-xl px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/50 outline-none transition hover:text-white/85 focus-visible:ring-2 focus-visible:ring-white/40"
                aria-label="Scroll to next section"
                animate={{ y: [0, 4, 0] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: EASE_OUT_SOFT,
                }}
              >
                <span>Discover</span>
                <ScrollCue />
              </motion.button>
            )}
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
