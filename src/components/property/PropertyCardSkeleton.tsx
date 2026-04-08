import Skeleton from "@/components/ui/Skeleton";

/**
 * Layout mirror of {@link PropertyCard} for loading states.
 */
export default function PropertyCardSkeleton({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div
      className={[
        "rounded-2xl bg-gradient-to-br from-slate-200/85 via-slate-200/65 to-slate-300/75 p-px",
        className,
      ].join(" ")}
    >
      <div className="overflow-hidden rounded-[15px] border border-white/55 bg-white/82 shadow-lg shadow-slate-900/[0.05]">
        <Skeleton
          className="aspect-[4/3] w-full rounded-none rounded-t-[14px]"
          shimmer
        />
        <div className="space-y-3 p-5">
          <Skeleton className="h-5 w-[92%]" shimmer />
          <Skeleton className="h-4 w-[74%]" shimmer />
          <div className="flex flex-wrap gap-3 pt-0.5">
            <Skeleton className="h-3.5 w-[38%]" shimmer />
            <Skeleton className="h-3.5 w-[32%]" shimmer />
          </div>
          <div className="flex items-end justify-between border-t border-slate-100/90 pt-3">
            <Skeleton className="h-3 w-14" shimmer />
            <Skeleton className="h-7 w-28" shimmer />
          </div>
        </div>
      </div>
    </div>
  );
}
