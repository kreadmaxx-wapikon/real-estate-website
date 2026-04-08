export default function Skeleton({
  className = "",
  shimmer = true,
}: {
  className?: string;
  /** Premium sweep; falls back to pulse when false */
  shimmer?: boolean;
}) {
  return (
    <div
      className={[
        "relative overflow-hidden rounded-xl",
        shimmer ? "skeleton-shimmer" : "animate-pulse bg-slate-200/75",
        className,
      ].join(" ")}
      aria-hidden
    />
  );
}
