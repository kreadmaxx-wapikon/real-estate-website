"use client";

import { usePathname } from "next/navigation";

export default function SiteMain({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith("/admin") ?? false;
  const pad = isAdmin ? "" : "pt-16 md:pt-[4.25rem]";

  return (
    <main className={`min-w-0 flex-1 overflow-x-hidden ${pad}`}>{children}</main>
  );
}
