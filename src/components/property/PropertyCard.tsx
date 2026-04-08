"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { EASE_PREMIUM, springSoft } from "@/lib/motion";

const MotionLink = motion.create(Link);

function countAmenities(amenities: unknown): number {
  if (!amenities) return 0;
  if (Array.isArray(amenities)) return amenities.length;
  if (typeof amenities === "string") {
    return amenities
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean).length;
  }
  if (typeof amenities === "object") {
    return Object.keys(amenities as Record<string, unknown>).length;
  }
  return 0;
}

function inferListingStatus(
  title: string,
  type: string,
  explicit?: "sale" | "rent"
): "sale" | "rent" {
  if (explicit) return explicit;
  const t = `${title} ${type}`.toLowerCase();
  if (t.includes("rent") || t.includes("lease")) return "rent";
  return "sale";
}

function MapPinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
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

function LayoutGridIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect width="7" height="7" x="3" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="3" rx="1" />
      <rect width="7" height="7" x="14" y="14" rx="1" />
      <rect width="7" height="7" x="3" y="14" rx="1" />
    </svg>
  );
}

function SparklesIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
    </svg>
  );
}

export default function PropertyCard({
  id,
  title,
  location,
  type,
  price,
  imageUrl,
  amenities,
  listingStatus,
}: {
  id: number;
  title: string;
  location: string;
  type: string;
  price: string | number;
  imageUrl?: string | null;
  amenities?: unknown;
  listingStatus?: "sale" | "rent";
}) {
  const reduceMotion = useReducedMotion();
  const status = inferListingStatus(title, type, listingStatus);
  const amenityN = countAmenities(amenities);

  const frameClass =
    "block rounded-2xl bg-gradient-to-br from-slate-200/85 via-slate-200/65 to-slate-300/75 p-px transition-all duration-300 ease-out outline-none " +
    "hover:-translate-y-1 " +
    "hover:bg-gradient-to-br hover:from-indigo-500 hover:via-violet-500 hover:to-fuchsia-600 " +
    "focus-visible:ring-2 focus-visible:ring-luxury-primary/45 focus-visible:ring-offset-2";

  const surfaceClass =
    "group/card relative block h-full overflow-hidden rounded-[calc(1rem-1px)] border border-white/50 bg-white/80 shadow-xl shadow-slate-900/[0.08] backdrop-blur-xl " +
    "transition-all duration-300 ease-out " +
    "hover:border-indigo-200/70 hover:shadow-2xl hover:shadow-indigo-900/18";

  if (reduceMotion) {
    return (
      <Link
        href={`/properties/${id}`}
        className={`${frameClass} hover:-translate-y-0.5`}
        aria-label={`View property: ${title}, ${location}`}
      >
        <span className={surfaceClass}>
          <CardInner
            title={title}
            type={type}
            location={location}
            price={price}
            imageUrl={imageUrl}
            status={status}
            amenityN={amenityN}
            showDetailsOverlay={false}
            imageZoomClass="transition-transform duration-700 ease-out group-hover/card:scale-105"
          />
        </span>
      </Link>
    );
  }

  return (
    <div className="h-full [perspective:960px]">
      <MotionLink
        href={`/properties/${id}`}
        className={`${frameClass} block`}
        style={{ transformStyle: "preserve-3d" }}
        aria-label={`View property: ${title}, ${location}`}
        whileHover={{
          rotateX: -3.5,
          rotateY: 4,
          y: -8,
          scale: 1.012,
          boxShadow:
            "0 28px 56px -14px rgba(15, 23, 42, 0.3), 0 0 0 1px rgba(165, 180, 252, 0.45), 0 0 40px -8px rgba(139, 92, 246, 0.2)",
          transition: { duration: 0.45, ease: EASE_PREMIUM },
        }}
        whileTap={{ scale: 0.988, rotateX: 0, rotateY: 0 }}
        transition={springSoft}
      >
        <span className={surfaceClass}>
          <CardInner
            title={title}
            type={type}
            location={location}
            price={price}
            imageUrl={imageUrl}
            status={status}
            amenityN={amenityN}
            showDetailsOverlay
            imageZoomClass="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/card:scale-[1.09]"
          />
        </span>
      </MotionLink>
    </div>
  );
}

function CardInner({
  title,
  type,
  location,
  price,
  imageUrl,
  status,
  amenityN,
  showDetailsOverlay,
  imageZoomClass,
}: {
  title: string;
  type: string;
  location: string;
  price: string | number;
  imageUrl?: string | null;
  status: "sale" | "rent";
  amenityN: number;
  showDetailsOverlay: boolean;
  imageZoomClass: string;
}) {
  return (
    <>
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            className={`h-full w-full object-cover will-change-transform ${imageZoomClass}`}
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">
            No image
          </div>
        )}

        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-900/25 to-transparent transition-opacity duration-500 ease-out ${
            showDetailsOverlay
              ? "opacity-0 group-hover/card:opacity-100"
              : "opacity-0"
          }`}
          aria-hidden
        />

        {showDetailsOverlay ? (
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-500 ease-out group-hover/card:opacity-100"
            aria-hidden
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/95 px-5 py-2.5 text-sm font-bold tracking-tight text-indigo-900 shadow-xl shadow-indigo-900/15 ring-1 ring-indigo-500/10 backdrop-blur-sm">
              View details
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.25"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </span>
          </div>
        ) : null}

        <div className="absolute left-3 top-3 z-10">
          <span
            className={[
              "inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider shadow-md backdrop-blur-md",
              status === "sale"
                ? "border border-emerald-200/60 bg-emerald-500/90 text-white"
                : "border border-sky-200/60 bg-sky-600/90 text-white",
            ].join(" ")}
          >
            {status === "sale" ? "For Sale" : "For Rent"}
          </span>
        </div>
      </div>

      <div className="space-y-3 p-5">
        <div className="font-display line-clamp-2 min-h-[2.5rem] text-base font-bold leading-snug tracking-tight text-luxury-secondary">
          {title}
        </div>

        <div className="flex flex-col gap-2.5 text-sm font-normal text-slate-600">
          <div className="flex items-start gap-2">
            <MapPinIcon className="mt-0.5 shrink-0 text-luxury-primary/80" />
            <span className="line-clamp-2 leading-relaxed">{location}</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            <span className="inline-flex items-center gap-2">
              <LayoutGridIcon className="shrink-0 text-luxury-primary/80" />
              <span className="font-medium text-slate-700">{type}</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <SparklesIcon className="shrink-0 text-luxury-primary/80" />
              <span>
                {amenityN > 0
                  ? `${amenityN} amenit${amenityN === 1 ? "y" : "ies"}`
                  : "Amenities inside"}
              </span>
            </span>
          </div>
        </div>

        <div className="flex items-end justify-between border-t border-slate-100 pt-3">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
            Price
          </span>
          <span className="text-right text-lg font-extrabold tabular-nums tracking-tight text-luxury-primary">
            {price}
          </span>
        </div>
      </div>
    </>
  );
}
