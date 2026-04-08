import Link from "next/link";
import type { FeaturedBannerProperty } from "@/lib/getFeaturedBannerPropertyServer";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2400&q=85";

function formatDisplayPrice(price: string) {
  const n = Number(price.replace(/[^\d.]/g, ""));
  if (!Number.isFinite(n) || n <= 0) return price;
  try {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(n);
  } catch {
    return `₹${n.toLocaleString("en-IN")}`;
  }
}

export default function FeaturedPropertyBanner({
  property,
  businessName,
}: {
  property: FeaturedBannerProperty | null;
  businessName: string;
}) {
  const href = property ? `/properties/${property.id}` : "/properties";
  const title = property?.title ?? "Architectural excellence, curated for you";
  const location = property?.location ?? "Signature addresses across prime corridors";
  const type = property?.type ?? "Featured collection";
  const priceLabel = property
    ? formatDisplayPrice(property.price)
    : "View exclusive listings";

  return (
    <section
      className="relative overflow-x-hidden bg-slate-50 py-12 sm:py-14 md:py-20"
      aria-labelledby="featured-spotlight-heading"
    >
      <div
        className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full bg-violet-300/25 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-indigo-300/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-300/60 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl min-w-0 px-3 sm:px-4 md:px-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-violet-600">
          Spotlight
        </p>
        <h2
          id="featured-spotlight-heading"
          className="font-display mt-3 max-w-3xl text-balance text-2xl font-bold tracking-tight text-luxury-secondary sm:text-3xl md:text-4xl"
        >
          This week&apos;s{" "}
          <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
            standout residence
          </span>
        </h2>
        <p className="mt-3 max-w-2xl text-sm font-normal leading-[1.75] text-slate-600 md:text-base md:leading-[1.7]">
          Hand-picked by {businessName} — move-in ready appeal, premium finishes,
          and locations that hold value.
        </p>

        <Link
          href={href}
          className="group relative mt-8 block overflow-hidden rounded-[1.35rem] border border-white/60 bg-white shadow-2xl shadow-indigo-900/[0.12] ring-1 ring-indigo-500/[0.06] outline-none transition hover:shadow-indigo-900/20 focus-visible:ring-2 focus-visible:ring-luxury-primary/50 focus-visible:ring-offset-2 md:mt-10 md:rounded-[2rem]"
          aria-label={property ? `View property: ${title}` : "Browse all properties"}
        >
          <div className="relative aspect-[21/9] min-h-[240px] w-full md:aspect-[2.4/1] md:min-h-[280px]">
            {property?.imageUrl ? (
              <img
                src={property.imageUrl}
                alt={title}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                loading="eager"
              />
            ) : (
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-700 ease-out group-hover:scale-[1.03]"
                style={{ backgroundImage: `url(${FALLBACK_IMAGE})` }}
                aria-hidden
              />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-r from-[#0f172a]/92 via-[#0f172a]/55 to-[#1e1b4b]/25 md:from-[#0f172a]/88 md:via-[#0f172a]/35"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_100%_50%,rgba(129,140,248,0.28),transparent_55%)]"
              aria-hidden
            />

            <div className="absolute inset-0 flex min-w-0 flex-col justify-end p-4 sm:p-6 md:flex-row md:items-end md:justify-between md:p-10 lg:p-12">
              <div className="max-w-xl min-w-0">
                <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white/95 backdrop-blur-md">
                  {type}
                </span>
                <p className="font-display mt-4 break-words text-xl font-bold leading-tight tracking-tight text-white sm:text-2xl md:text-3xl lg:text-4xl">
                  {title}
                </p>
                <p className="mt-2 flex min-w-0 items-center gap-2 text-sm font-medium text-white/85 md:text-base">
                  <svg
                    className="h-4 w-4 shrink-0 text-sky-300"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {location}
                </p>
              </div>
              <div className="mt-6 flex w-full min-w-0 shrink-0 flex-col items-stretch gap-3 sm:w-auto md:mt-0 md:items-end">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/55">
                  {property ? "Asking price" : "Start exploring"}
                </p>
                <p className="text-xl font-extrabold tabular-nums tracking-tight text-white md:text-2xl">
                  {priceLabel}
                </p>
                <span className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-bold text-indigo-950 shadow-lg shadow-black/20 transition group-hover:bg-violet-50 md:min-h-0 md:py-2.5">
                  View details
                  <svg
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    aria-hidden
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14M12 5l7 7-7 7"
                    />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}
