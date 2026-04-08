"use client";

import { useMemo } from "react";
import { usePathname } from "next/navigation";
import { useBusinessInfo } from "@/lib/useBusinessInfo";

export default function WhatsAppFloating({
  message,
}: {
  message?: string;
}) {
  const pathname = usePathname();
  const { business } = useBusinessInfo();
  const href = useMemo(() => {
    const base = `https://wa.me/${business.phone}`;
    if (!message) return base;
    return `${base}?text=${encodeURIComponent(message)}`;
  }, [message, business.phone]);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-600 text-white shadow-xl shadow-emerald-900/25 outline-none transition duration-200 hover:scale-105 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2"
      aria-label="Chat on WhatsApp"
    >
      <span className="text-sm font-bold tracking-wide" aria-hidden>
        WA
      </span>
    </a>
  );
}

