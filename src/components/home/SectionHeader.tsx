"use client";

/**
 * Standard block: uppercase label, large heading, description, optional trailing actions.
 */
export default function SectionHeader({
  label,
  title,
  description,
  titleId,
  labelTone = "slate",
  children,
}: {
  label: string;
  title: string;
  description: string;
  titleId?: string;
  labelTone?: "slate" | "indigo" | "violet";
  children?: React.ReactNode;
}) {
  const labelToneClass =
    labelTone === "indigo"
      ? "text-indigo-600"
      : labelTone === "violet"
        ? "text-violet-600"
        : "text-slate-500";

  return (
    <div className="flex min-w-0 flex-col gap-6 md:gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <div className="max-w-3xl min-w-0 space-y-4 md:space-y-5">
        <p
          className={`text-[11px] font-semibold uppercase tracking-widest ${labelToneClass}`}
        >
          {label}
        </p>
        <h2
          id={titleId}
          className="font-display text-balance text-2xl font-bold tracking-tight text-luxury-secondary sm:text-3xl md:text-4xl lg:text-[2.5rem] lg:leading-[1.1]"
        >
          {title}
        </h2>
        <p className="max-w-2xl text-sm font-normal leading-[1.75] text-slate-600 sm:text-base md:text-lg md:leading-[1.7]">
          {description}
        </p>
      </div>
      {children ? (
        <div className="flex min-w-0 shrink-0 flex-wrap items-center gap-3 lg:justify-end">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/** Gradient line with center accent — use between header and content or under section */
export function SectionHeaderRule({ accentClassName }: { accentClassName?: string }) {
  return (
    <div
      className="mb-8 mt-8 flex items-center gap-4 sm:mb-10 sm:mt-10 md:mb-14 md:mt-12"
      aria-hidden
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-300/80 to-slate-300/40" />
      <span
        className={
          accentClassName ??
          "h-2 w-2 shrink-0 rotate-45 rounded-[2px] bg-gradient-to-br from-indigo-500 to-violet-500 shadow-sm shadow-indigo-500/40"
        }
      />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-slate-300/80 to-slate-300/40" />
    </div>
  );
}
