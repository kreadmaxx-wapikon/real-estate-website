"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { motion, useReducedMotion } from "framer-motion";
import PropertyCard from "@/components/property/PropertyCard";
import PropertyCardSkeleton from "@/components/property/PropertyCardSkeleton";
import Skeleton from "@/components/ui/Skeleton";
import FadeIn from "@/components/motion/FadeIn";
import { EASE_OUT_SOFT, springSnappy } from "@/lib/motion";

const MotionButton = motion.button;

const resultsListVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const resultsItemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: EASE_OUT_SOFT },
  },
};

type PropertyItem = {
  id: number;
  title: string;
  location: string;
  type: string;
  price: string;
  images: Array<{ url: string }>;
  amenities?: unknown;
};

export default function PropertiesClient() {
  const router = useRouter();
  const sp = useSearchParams();
  const reduceMotion = useReducedMotion();

  const [items, setItems] = useState<PropertyItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);

  const [location, setLocation] = useState("");
  const [type, setType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState<"latest" | "price_asc" | "price_desc">(
    "latest"
  );

  const page = Number(sp.get("page") ?? "1");
  const pageSize = 12;

  useEffect(() => {
    // Sync UI inputs from URL query.
    setLocation(sp.get("location") ?? "");
    setType(sp.get("type") ?? "");
    setMinPrice(sp.get("minPrice") ?? "");
    setMaxPrice(sp.get("maxPrice") ?? "");
    const sortQ = sp.get("sort") ?? "";
    if (
      sortQ === "latest" ||
      sortQ === "price_asc" ||
      sortQ === "price_desc"
    ) {
      setSort(sortQ);
    } else {
      setSort("latest");
    }
  }, [sp]);

  const queryString = useMemo(() => {
    const params = new URLSearchParams();
    if (location.trim()) params.set("location", location.trim());
    if (type) params.set("type", type);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    params.set("sort", sort);
    params.set("page", String(page || 1));
    params.set("pageSize", String(pageSize));
    return params.toString();
  }, [location, type, minPrice, maxPrice, sort, page]);

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/properties?${queryString}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load");
        if (!alive) return;
        setItems(data.items ?? []);
        setTotal(data.total ?? 0);
      } catch (e) {
        if (!alive) return;
        toast.error(
          e instanceof Error ? e.message : "Could not load properties"
        );
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, [queryString]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="relative overflow-x-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/80">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_100%_0%,rgba(99,102,241,0.06),transparent_50%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl min-w-0 px-3 py-10 sm:px-4 md:px-6 md:py-16">
        <FadeIn className="mb-8">
        <div className="luxury-eyebrow">Browse</div>
        {loading ? (
          <>
            <Skeleton className="mt-3 h-10 max-w-md" shimmer />
            <div className="mt-3 space-y-2">
              <Skeleton className="h-4 max-w-2xl" shimmer />
              <Skeleton className="h-4 max-w-xl" shimmer />
            </div>
          </>
        ) : (
          <>
            <h1 className="mt-3 luxury-heading-2">Property listings</h1>
            <p className="mt-3 max-w-2xl text-sm font-normal leading-[1.75] text-slate-600">
              Filter by location, type, and budget. Every listing is presented with
              clarity and premium detail.
            </p>
          </>
        )}
      </FadeIn>
      <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-start">
        <FadeIn className="w-full min-w-0 lg:w-[320px]" delay={0.06} y={14}>
        <aside
          className="w-full min-w-0"
          aria-labelledby="property-filters-heading"
        >
          <div className="luxury-glass-elevated p-4 sm:p-6">
            <div id="property-filters-heading" className="text-sm font-bold text-luxury-secondary">
              Filters
            </div>

            <div className="mt-4 space-y-4">
              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-700">
                  Location
                </div>
                <input
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="luxury-input"
                  placeholder="e.g. Bhagalpur"
                  aria-label="Filter by location"
                />
              </label>

              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-700">
                  Type
                </div>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="luxury-input px-3"
                  aria-label="Filter by property type"
                >
                  <option value="">Any</option>
                  {["Apartment", "Villa", "Plot", "Commercial"].map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <div className="mb-2 text-xs font-semibold text-slate-700">
                    Min Price
                  </div>
                  <input
                    value={minPrice}
                    onChange={(e) =>
                      setMinPrice(e.target.value.replace(/[^\d]/g, ""))
                    }
                    inputMode="numeric"
                    className="luxury-input"
                    placeholder="₹ min"
                    aria-label="Minimum price"
                  />
                </label>
                <label className="block">
                  <div className="mb-2 text-xs font-semibold text-slate-700">
                    Max Price
                  </div>
                  <input
                    value={maxPrice}
                    onChange={(e) =>
                      setMaxPrice(e.target.value.replace(/[^\d]/g, ""))
                    }
                    inputMode="numeric"
                    className="luxury-input"
                    placeholder="₹ max"
                    aria-label="Maximum price"
                  />
                </label>
              </div>

              <label className="block">
                <div className="mb-2 text-xs font-semibold text-slate-700">
                  Sorting
                </div>
                <select
                  value={sort}
                  onChange={(e) =>
                    setSort(
                      e.target.value as
                        | "latest"
                        | "price_asc"
                        | "price_desc"
                    )
                  }
                  className="luxury-input px-3"
                  aria-label="Sort listings"
                >
                  <option value="latest">Latest</option>
                  <option value="price_asc">Price Low-High</option>
                  <option value="price_desc">Price High-Low</option>
                </select>
              </label>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                {reduceMotion ? (
                  <>
                    <button
                      type="button"
                      className="luxury-btn-primary w-full"
                      aria-label="Apply filters and search"
                      onClick={() => {
                        const params = new URLSearchParams();
                        if (location.trim()) params.set("location", location.trim());
                        if (type) params.set("type", type);
                        if (minPrice) params.set("minPrice", minPrice);
                        if (maxPrice) params.set("maxPrice", maxPrice);
                        params.set("sort", sort);
                        params.set("page", "1");
                        router.push(`/properties?${params.toString()}`);
                      }}
                    >
                      Apply
                    </button>
                    <button
                      type="button"
                      className="luxury-btn-outline w-full"
                      aria-label="Clear all filters"
                      onClick={() => {
                        setLocation("");
                        setType("");
                        setMinPrice("");
                        setMaxPrice("");
                        setSort("latest");
                        router.push("/properties");
                      }}
                    >
                      Clear
                    </button>
                  </>
                ) : (
                  <>
                    <MotionButton
                      type="button"
                      className="luxury-btn-primary w-full"
                      aria-label="Apply filters and search"
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={springSnappy}
                      onClick={() => {
                        const params = new URLSearchParams();
                        if (location.trim()) params.set("location", location.trim());
                        if (type) params.set("type", type);
                        if (minPrice) params.set("minPrice", minPrice);
                        if (maxPrice) params.set("maxPrice", maxPrice);
                        params.set("sort", sort);
                        params.set("page", "1");
                        router.push(`/properties?${params.toString()}`);
                      }}
                    >
                      Apply
                    </MotionButton>
                    <MotionButton
                      type="button"
                      className="luxury-btn-outline w-full"
                      aria-label="Clear all filters"
                      whileHover={{ scale: 1.02, y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      transition={springSnappy}
                      onClick={() => {
                        setLocation("");
                        setType("");
                        setMinPrice("");
                        setMaxPrice("");
                        setSort("latest");
                        router.push("/properties");
                      }}
                    >
                      Clear
                    </MotionButton>
                  </>
                )}
              </div>
            </div>
          </div>
        </aside>
        </FadeIn>

        <section className="min-w-0 flex-1" aria-live="polite">
          <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="min-h-[3rem]">
              {loading ? (
                <>
                  <Skeleton className="h-4 w-24" shimmer />
                  <Skeleton className="mt-2 h-4 w-40" shimmer />
                </>
              ) : (
                <>
                  <div className="text-sm font-bold text-luxury-secondary">
                    Results
                  </div>
                  <div className="mt-1 text-sm text-slate-600">
                    {total} properties
                  </div>
                </>
              )}
            </div>
          </div>

          {loading || reduceMotion ? (
          <div
            className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
            role={loading ? "status" : "list"}
            aria-busy={loading}
            aria-label={loading ? "Loading property listings" : "Property listings"}
          >
            {loading
              ? Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} aria-hidden>
                    <PropertyCardSkeleton />
                  </div>
                ))
              : items.length === 0 ? (
                  <div className="sm:col-span-2 xl:col-span-3 luxury-glass p-6 text-center text-sm text-slate-600 sm:p-10">
                    No properties found for the selected filters.
                  </div>
                ) : (
                  items.map((p) => (
                    <div key={p.id} role="listitem">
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
                  ))
                )}
          </div>
          ) : (
          <motion.div
            className="mt-5 grid min-w-0 gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3"
            variants={resultsListVariants}
            initial="hidden"
            animate="show"
            key={`${queryString}-page-${page}`}
            role="list"
            aria-label="Property listings"
          >
            {items.length === 0 ? (
              <div className="sm:col-span-2 xl:col-span-3 luxury-glass p-6 text-center text-sm text-slate-600 sm:p-10">
                No properties found for the selected filters.
              </div>
            ) : (
              items.map((p) => (
                <motion.div key={p.id} variants={resultsItemVariants} role="listitem">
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

          <div className="mt-8 flex min-w-0 flex-wrap items-center justify-between gap-3">
            {reduceMotion ? (
              <>
            <button
              type="button"
              className="luxury-btn-outline px-6 disabled:pointer-events-none disabled:opacity-50"
              disabled={page <= 1 || loading}
              aria-label="Go to previous page of results"
              onClick={() => {
                const params = new URLSearchParams(queryString);
                params.set("page", String(Math.max(1, page - 1)));
                router.push(`/properties?${params.toString()}`);
              }}
            >
              Previous
            </button>

            <div className="text-sm font-bold text-slate-600">
              Page {page} of {totalPages}
            </div>

            <button
              type="button"
              className="luxury-btn-primary px-6 disabled:pointer-events-none disabled:opacity-50"
              disabled={page >= totalPages || loading}
              aria-label="Go to next page of results"
              onClick={() => {
                const params = new URLSearchParams(queryString);
                params.set("page", String(page + 1));
                router.push(`/properties?${params.toString()}`);
              }}
            >
              Next
            </button>
              </>
            ) : (
              <>
            <MotionButton
              type="button"
              className="luxury-btn-outline px-6 disabled:pointer-events-none disabled:opacity-50"
              disabled={page <= 1 || loading}
              aria-label="Go to previous page of results"
              whileHover={page > 1 && !loading ? { scale: 1.03, y: -1 } : undefined}
              whileTap={page > 1 && !loading ? { scale: 0.97 } : undefined}
              transition={springSnappy}
              onClick={() => {
                const params = new URLSearchParams(queryString);
                params.set("page", String(Math.max(1, page - 1)));
                router.push(`/properties?${params.toString()}`);
              }}
            >
              Previous
            </MotionButton>

            <div className="text-sm font-bold text-slate-600">
              Page {page} of {totalPages}
            </div>

            <MotionButton
              type="button"
              className="luxury-btn-primary px-6 disabled:pointer-events-none disabled:opacity-50"
              disabled={page >= totalPages || loading}
              aria-label="Go to next page of results"
              whileHover={page < totalPages && !loading ? { scale: 1.03, y: -1 } : undefined}
              whileTap={page < totalPages && !loading ? { scale: 0.97 } : undefined}
              transition={springSnappy}
              onClick={() => {
                const params = new URLSearchParams(queryString);
                params.set("page", String(page + 1));
                router.push(`/properties?${params.toString()}`);
              }}
            >
              Next
            </MotionButton>
              </>
            )}
          </div>
        </section>
      </div>
      </div>
    </div>
  );
}

