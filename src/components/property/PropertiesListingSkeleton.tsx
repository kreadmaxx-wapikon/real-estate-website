import Skeleton from "@/components/ui/Skeleton";
import PropertyCardSkeleton from "@/components/property/PropertyCardSkeleton";

/** Shared shell: route `loading.tsx` + `Suspense` fallback for /properties. */
export default function PropertiesListingSkeleton() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-slate-100/80">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_100%_0%,rgba(99,102,241,0.06),transparent_50%)]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-6xl px-4 py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-3">
          <Skeleton className="h-6 w-28 rounded-full" shimmer />
          <Skeleton className="h-10 max-w-md" shimmer />
          <Skeleton className="h-4 max-w-xl" shimmer />
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 9 }).map((_, i) => (
            <PropertyCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
