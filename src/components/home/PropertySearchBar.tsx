"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { primaryCtaHover, springSnappy } from "@/lib/motion";

const MotionButton = motion.button;

const TYPES = ["Apartment", "Villa", "Plot", "Commercial"];

function MapPinIcon({ className }: { className?: string }) {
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
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function HomeTypeIcon({ className }: { className?: string }) {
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
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function RupeeIcon({ className }: { className?: string }) {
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
      <path d="M6 4h10" />
      <path d="M6 8h12" />
      <path d="M6 12h7a4 4 0 0 0 0-8" />
      <path d="M6 12l10 8" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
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
}

export default function PropertySearchBar() {
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [type, setType] = useState<string>("");

  function buildQuery() {
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (type) params.set("type", type);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    return params.toString();
  }

  const fieldClass =
    "flex w-full min-w-0 items-center gap-2.5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white shadow-inner shadow-black/20 backdrop-blur transition-all duration-200 focus-within:border-indigo-300/70 focus-within:ring-2 focus-within:ring-indigo-500/50 focus-within:shadow-[0_0_0_1px_rgba(99,102,241,0.35),0_0_24px_rgba(99,102,241,0.28)]";

  const inputClass =
    "min-w-0 flex-1 rounded-md bg-transparent text-white placeholder:text-white/60 outline-none transition-all duration-200 focus:ring-2 focus:ring-indigo-500/50 focus:shadow-[0_0_18px_rgba(99,102,241,0.3)]";

  return (
    <motion.form
      aria-label="Search properties by location and filters"
      onSubmit={(e) => {
        e.preventDefault();
        const query = buildQuery();
        router.push(`/properties${query ? `?${query}` : ""}`);
      }}
      initial={reduceMotion ? undefined : { opacity: 0, y: 10 }}
      animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={reduceMotion ? undefined : { duration: 0.45, ease: "easeOut" }}
      className="w-full min-w-0"
    >
      <div className="relative mx-auto mt-10 w-full max-w-5xl">
        <div
          className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-2xl"
          aria-hidden
        />
        <div
          className={[
            "relative rounded-2xl border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl md:p-6",
            "shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-16px_32px_rgba(15,23,42,0.15)] transition-all duration-300 hover:scale-[1.01]",
          ].join(" ")}
        >
          <div className="flex flex-col items-center gap-3 md:flex-row">
            <label className={`${fieldClass} md:flex-1`}>
            <MapPinIcon className="shrink-0 text-white/80" />
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location"
              className={inputClass}
              aria-label="Location"
            />
          </label>

            <label className={`${fieldClass} md:max-w-[190px] md:shrink-0`}>
            <HomeTypeIcon className="shrink-0 text-white/80" />
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className={`${inputClass} cursor-pointer appearance-none bg-transparent pr-1`}
              aria-label="Property type"
            >
              <option value="" className="bg-white text-slate-900">
                Type
              </option>
              {TYPES.map((t) => (
                <option key={t} value={t} className="bg-white text-slate-900">
                  {t}
                </option>
              ))}
            </select>
          </label>

            <div className="grid w-full grid-cols-2 gap-3 md:w-auto md:grid-cols-2">
            <label className={`${fieldClass} md:w-[150px]`}>
            <RupeeIcon className="shrink-0 text-white/80" />
            <input
              value={minPrice}
              onChange={(e) =>
                setMinPrice(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="Min"
              inputMode="numeric"
              className={inputClass}
              aria-label="Minimum price"
            />
          </label>

            <label className={`${fieldClass} md:w-[150px]`}>
            <RupeeIcon className="shrink-0 text-white/80" />
            <input
              value={maxPrice}
              onChange={(e) =>
                setMaxPrice(e.target.value.replace(/[^\d]/g, ""))
              }
              placeholder="Max"
              inputMode="numeric"
              className={inputClass}
              aria-label="Maximum price"
            />
          </label>
            </div>
            </div>

          {reduceMotion ? (
            <button
              type="submit"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-lg outline-none transition-all duration-300 hover:scale-105 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900/50 active:scale-[0.98] md:w-auto"
              aria-label="Submit property search"
            >
              <span>Search</span>
              <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          ) : (
            <MotionButton
              type="submit"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-lg outline-none transition-all duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900/50 md:w-auto"
              aria-label="Submit property search"
              whileHover={primaryCtaHover}
              whileTap={{ scale: 0.98 }}
              transition={springSnappy}
            >
              <span>Search</span>
              <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </MotionButton>
          )}
        </div>
      </div>
    </motion.form>
  );
}
