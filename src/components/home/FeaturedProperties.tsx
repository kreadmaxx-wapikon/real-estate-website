"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import PropertyCard from "@/components/property/PropertyCard";
import PropertyCardSkeleton from "@/components/property/PropertyCardSkeleton";
import FadeIn from "@/components/motion/FadeIn";
import ScrollReveal from "@/components/motion/ScrollReveal";
import SectionHeader, { SectionHeaderRule } from "@/components/home/SectionHeader";
import { EASE_OUT_SOFT, springSnappy } from "@/lib/motion";

const MotionLink = motion.create(Link);

type PropertyItem = {
  id: number;
  title: string;
  location: string;
  type: string;
  price: string;
  images: Array<{ url: string }>;
  amenities?: unknown;
};

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.06 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: EASE_OUT_SOFT },
  },
};

export default function FeaturedProperties() {
  const [items, setItems] = useState<PropertyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/properties?sort=latest&pageSize=6");
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load");
        if (!alive) return;
        setItems(data.items ?? []);
      } catch (e) {
        if (!alive) return;
        toast.error(
          e instanceof Error ? e.message : "Could not load featured properties"
        );
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  const viewAllClass =
    "rounded-lg text-sm font-bold text-luxury-primary outline-none transition hover:text-purple-700 focus-visible:ring-2 focus-visible:ring-luxury-primary/50 focus-visible:ring-offset-2";

  return (
    <section className="relative overflow-x-hidden bg-white py-14 sm:py-16 md:py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute right-[8%] top-24 h-72 w-72 rounded-full bg-indigo-100/35 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl min-w-0 px-3 sm:px-4 md:px-6">
        <FadeIn y={14} scaleIn>
          <SectionHeader
            label="Featured listings"
            title="Homes worth discovering"
            description="Curated picks with strong locations, clear pricing, and rich media—so you can compare quickly and inquire with confidence."
            titleId="featured-listings-heading"
            labelTone="indigo"
          >
            <div className="hidden sm:block">
              {reduceMotion ? (
                <Link
                  href="/properties"
                  className={viewAllClass}
                  aria-label="View all property listings"
                >
                  View all →
                </Link>
              ) : (
                <MotionLink
                  href="/properties"
                  className={`${viewAllClass} inline-block`}
                  aria-label="View all property listings"
                  whileHover={{ x: 4, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={springSnappy}
                >
                  View all →
                </MotionLink>
              )}
            </div>
            {reduceMotion ? (
              <Link
                href="/properties"
                className={`sm:hidden ${viewAllClass}`}
                aria-label="View all property listings"
              >
                View all →
              </Link>
            ) : (
              <MotionLink
                href="/properties"
                className={`sm:hidden ${viewAllClass} inline-block`}
                aria-label="View all property listings"
                whileHover={{ x: 4, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                transition={springSnappy}
              >
                View all →
              </MotionLink>
            )}
          </SectionHeader>
          <SectionHeaderRule />
        </FadeIn>

        <ScrollReveal delay={0.08}>
        {loading || reduceMotion ? (
          <div
            className="grid grid-cols-1 gap-4 min-w-0 sm:grid-cols-2 lg:grid-cols-3"
            role="list"
            aria-busy={loading}
            aria-labelledby="featured-listings-heading"
          >
            {loading
              ? Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="min-w-0" role="listitem">
                    <PropertyCardSkeleton />
                  </div>
                ))
              : items.length === 0 ? (
                  <div className="min-w-0 sm:col-span-2 lg:col-span-3 luxury-glass p-6 text-center text-sm text-slate-600 sm:p-10">
                    No properties found right now. Please check back shortly.
                  </div>
                ) : items.map((p) => (
                  <div key={p.id} className="min-w-0" role="listitem">
                    <PropertyCard
                      id={p.id}
                      title={p.title}
                      location={p.location}
                      type={p.type}
                      price={p.price}
                      imageUrl={p.images?.[0]?.url}
                      amenities={p.amenities}
                    />
                  </div>
                ))}
          </div>
        ) : (
          <motion.div
            className="grid grid-cols-1 gap-4 min-w-0 sm:grid-cols-2 lg:grid-cols-3"
            variants={listVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            role="list"
            aria-labelledby="featured-listings-heading"
          >
            {items.length === 0 ? (
              <div className="min-w-0 sm:col-span-2 lg:col-span-3 luxury-glass p-6 text-center text-sm text-slate-600 sm:p-10">
                No properties found right now. Please check back shortly.
              </div>
            ) : (
              items.map((p) => (
                <motion.div key={p.id} className="min-w-0" variants={itemVariants} role="listitem">
                  <PropertyCard
                    id={p.id}
                    title={p.title}
                    location={p.location}
                    type={p.type}
                    price={p.price}
                    imageUrl={p.images?.[0]?.url}
                    amenities={p.amenities}
                  />
                </motion.div>
              ))
            )}
          </motion.div>
        )}
        </ScrollReveal>
      </div>
    </section>
  );
}
