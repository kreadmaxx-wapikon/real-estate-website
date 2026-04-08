"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { useBusinessInfo } from "@/lib/useBusinessInfo";
import { primaryCtaHover, springSnappy } from "@/lib/motion";

const MotionA = motion.a;
const MotionButton = motion.button;

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavLink({
  href,
  children,
  pathname,
  solidNav,
}: {
  href: string;
  children: React.ReactNode;
  pathname: string | null;
  /** True when bar is solid (light bg + dark text): scrolled or off home hero */
  solidNav: boolean;
}) {
  const active =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname?.startsWith(`${href}/`);

  const borderClass = active
    ? solidNav
      ? "border-indigo-600"
      : "border-white"
    : "border-transparent";

  const labelClass = solidNav
    ? `transition-colors ${active ? "text-slate-900" : "text-slate-700 hover:text-slate-900"}`
    : `transition-colors drop-shadow-[0_1px_1px_rgba(2,6,23,0.55)] ${active ? "text-white" : "text-white/90 hover:text-white"}`;

  const focusRing = solidNav
    ? "focus-visible:ring-luxury-primary/45 focus-visible:ring-offset-2"
    : "focus-visible:ring-white/55 focus-visible:ring-offset-0";

  return (
    <Link
      href={href}
      className={[
        "inline-flex shrink-0 whitespace-nowrap border-b-2 pb-1 text-xs font-semibold outline-none transition-all duration-300 sm:text-sm",
        borderClass,
        focusRing,
        "rounded-t-md focus-visible:ring-2",
      ].join(" ")}
    >
      <span className={labelClass}>{children}</span>
    </Link>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const { business } = useBusinessInfo();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsScrolled(window.scrollY > 50);
  }, [pathname]);

  if (pathname?.startsWith("/admin")) return null;

  const brandName = business.name?.trim() || "ProXpert";
  const callNumber = "8409700152";
  const solidNav = isScrolled;

  const headerSurface = solidNav
    ? "bg-white/95 backdrop-blur-xl shadow-md border-b border-gray-200"
    : "border-b border-transparent bg-transparent shadow-none backdrop-blur-none";

  return (
    <header
      role="banner"
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${headerSurface}`}
    >
      <div className="mx-auto flex max-w-6xl min-w-0 items-center gap-2 px-3 py-3 sm:gap-3 sm:px-4 md:gap-4 md:py-3.5">
        <Link
          href="/"
          className={[
            "flex shrink-0 min-w-0 items-center gap-2 rounded-xl outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-offset-2 sm:gap-3",
            solidNav
              ? "focus-visible:ring-luxury-primary/50"
              : "focus-visible:ring-white/55 focus-visible:ring-offset-0",
          ].join(" ")}
          aria-label={`${brandName}, home`}
        >
          {business.logoUrl ? (
            <span
              className={[
                "relative h-10 w-10 shrink-0 overflow-hidden rounded-full border bg-white shadow-md ring-2 transition-colors duration-300",
                solidNav
                  ? "border-white/60 ring-slate-100/80"
                  : "border-white/55 ring-white/25",
              ].join(" ")}
            >
              <Image
                src={business.logoUrl}
                alt=""
                fill
                className="object-cover"
                sizes="40px"
                priority
              />
            </span>
          ) : (
            <span
              className={[
                "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 via-[#4F46E5] to-purple-600 text-sm font-extrabold text-white shadow-lg shadow-indigo-500/25 ring-2 transition-[box-shadow] duration-300",
                solidNav ? "ring-white/50" : "ring-white/55",
              ].join(" ")}
              aria-hidden
            >
              {brandName.slice(0, 1)}
            </span>
          )}
          <span
            className={`font-display truncate text-lg font-bold tracking-tight transition-colors duration-300 md:text-xl ${
              solidNav
                ? "text-slate-900"
                : "text-white drop-shadow-[0_1px_2px_rgba(2,6,23,0.65)]"
            }`}
          >
            {brandName}
          </span>
        </Link>

        <nav
          className="flex min-w-0 flex-1 items-center justify-center gap-2 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] sm:gap-4 md:gap-6 lg:gap-8 [&::-webkit-scrollbar]:hidden"
          aria-label="Primary navigation"
        >
          <NavLink href="/" pathname={pathname} solidNav={solidNav}>
            Home
          </NavLink>
          <NavLink href="/properties" pathname={pathname} solidNav={solidNav}>
            Properties
          </NavLink>
          <NavLink href="/about" pathname={pathname} solidNav={solidNav}>
            About
          </NavLink>
          <NavLink href="/contact" pathname={pathname} solidNav={solidNav}>
            Contact
          </NavLink>
        </nav>

        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          {reduceMotion ? (
            <a
              href={`tel:${callNumber}`}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-gradient-to-br from-blue-600 via-[#4F46E5] to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/30 outline-none ring-1 ring-indigo-400/25 transition duration-200 hover:scale-[1.02] hover:shadow-2xl hover:shadow-indigo-500/40 focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2 active:scale-[0.99]"
              aria-label={`Call us at ${callNumber}`}
            >
              <PhoneIcon className="shrink-0 text-white" />
              <span>Call us</span>
            </a>
          ) : (
            <MotionA
              href={`tel:${callNumber}`}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-gradient-to-br from-blue-600 via-[#4F46E5] to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/30 outline-none ring-1 ring-indigo-400/25 transition-shadow duration-200 hover:shadow-2xl hover:shadow-indigo-500/40 focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
              aria-label={`Call us at ${callNumber}`}
              whileHover={primaryCtaHover}
              whileTap={{ scale: 0.97 }}
              transition={springSnappy}
            >
              <PhoneIcon className="shrink-0 text-white" />
              <span>Call us</span>
            </MotionA>
          )}
          {reduceMotion ? (
            <button
              type="button"
              className={[
                "inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-2xl border shadow-lg outline-none ring-1 transition-all duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-offset-2",
                solidNav
                  ? "border-slate-200/90 bg-white/90 text-slate-900 shadow-slate-900/10 ring-slate-900/[0.06] backdrop-blur-md hover:border-luxury-primary/35 hover:bg-white focus-visible:ring-luxury-primary/50"
                  : "border-white/35 bg-white/15 text-white shadow-black/15 ring-white/20 backdrop-blur-sm hover:border-white/50 hover:bg-white/25 focus-visible:ring-white/50 focus-visible:ring-offset-0",
              ].join(" ")}
              aria-label="Browse all properties"
              onClick={() => router.push("/properties")}
            >
              <span className="text-lg font-semibold" aria-hidden>
                ↗
              </span>
            </button>
          ) : (
            <MotionButton
              type="button"
              className={[
                "inline-flex h-11 min-h-[44px] w-11 min-w-[44px] items-center justify-center rounded-2xl border shadow-lg outline-none ring-1 transition-all duration-300 hover:shadow-xl focus-visible:ring-2 focus-visible:ring-offset-2",
                solidNav
                  ? "border-slate-200/90 bg-white/90 text-slate-900 shadow-slate-900/10 ring-slate-900/[0.06] backdrop-blur-md hover:border-luxury-primary/35 hover:bg-white focus-visible:ring-luxury-primary/50"
                  : "border-white/35 bg-white/15 text-white shadow-black/15 ring-white/20 backdrop-blur-sm hover:border-white/50 hover:bg-white/25 focus-visible:ring-white/50 focus-visible:ring-offset-0",
              ].join(" ")}
              aria-label="Browse all properties"
              onClick={() => router.push("/properties")}
              whileHover={{ scale: 1.06, y: -1 }}
              whileTap={{ scale: 0.95 }}
              transition={springSnappy}
            >
              <span className="text-lg font-semibold" aria-hidden>
                ↗
              </span>
            </MotionButton>
          )}
        </div>
      </div>
    </header>
  );
}
