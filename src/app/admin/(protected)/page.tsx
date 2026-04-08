"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { motion, useReducedMotion } from "framer-motion";
import Skeleton from "@/components/ui/Skeleton";
import { adminFetch } from "@/lib/adminFetch";
import { adminBtnOutline, adminBtnPrimary } from "@/lib/adminUi";
import FadeIn from "@/components/motion/FadeIn";
import { springSnappy, springSoft, EASE_OUT_SOFT } from "@/lib/motion";

const MotionLink = motion.create(Link);

function IconHome({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  );
}

function IconMessage({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function AdminDashboardPage() {
  const [totalProperties, setTotalProperties] = useState<number | null>(null);
  const [totalInquiries, setTotalInquiries] = useState<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const res = await adminFetch("/api/admin/stats");
        const data = await res.json();

        if (!alive) return;

        if (!res.ok) {
          toast.error(
            typeof data?.error === "string"
              ? data.error
              : "Could not load dashboard stats"
          );
          return;
        }
        setTotalProperties(data.totalProperties ?? 0);
        setTotalInquiries(data.totalInquiries ?? 0);
      } catch {
        if (!alive) return;
        toast.error("Could not load dashboard stats");
      }
    }

    load();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="space-y-8 md:space-y-10">
      <FadeIn>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
          Overview of your listings and leads. Use the sidebar to jump between
          sections.
        </p>
      </FadeIn>

      <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
        {reduceMotion ? (
        <div className="relative overflow-hidden rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 text-white shadow-xl shadow-indigo-900/25 md:p-8">
          <div
            className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full bg-white/10 blur-2xl"
            aria-hidden
          />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-indigo-100/90">
                Total properties
              </p>
              <div className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                {totalProperties === null ? (
                  <Skeleton className="h-12 w-24 bg-white/20" />
                ) : (
                  totalProperties
                )}
              </div>
              <p className="mt-3 max-w-[220px] text-sm text-indigo-100/85">
                Active listings on your site.
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <IconHome className="h-6 w-6 text-white" />
            </span>
          </div>
        </div>
        ) : (
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-indigo-400/20 bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-6 text-white shadow-xl shadow-indigo-900/25 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_SOFT, delay: 0.05 }}
          whileHover={{ y: -6, scale: 1.01, transition: springSoft }}
        >
          <div
            className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full bg-white/10 blur-2xl"
            aria-hidden
          />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-indigo-100/90">
                Total properties
              </p>
              <div className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                {totalProperties === null ? (
                  <Skeleton className="h-12 w-24 bg-white/20" />
                ) : (
                  totalProperties
                )}
              </div>
              <p className="mt-3 max-w-[220px] text-sm text-indigo-100/85">
                Active listings on your site.
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <IconHome className="h-6 w-6 text-white" />
            </span>
          </div>
        </motion.div>
        )}

        {reduceMotion ? (
        <div className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-xl shadow-emerald-900/25 md:p-8">
          <div
            className="pointer-events-none absolute -right-8 bottom-0 h-32 w-32 rounded-full bg-white/10 blur-2xl"
            aria-hidden
          />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-emerald-100/90">
                Total inquiries
              </p>
              <div className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                {totalInquiries === null ? (
                  <Skeleton className="h-12 w-24 bg-white/20" />
                ) : (
                  totalInquiries
                )}
              </div>
              <p className="mt-3 max-w-[220px] text-sm text-emerald-100/85">
                Leads from contact and property forms.
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <IconMessage className="h-6 w-6 text-white" />
            </span>
          </div>
        </div>
        ) : (
        <motion.div
          className="relative overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-700 p-6 text-white shadow-xl shadow-emerald-900/25 md:p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE_OUT_SOFT, delay: 0.12 }}
          whileHover={{ y: -6, scale: 1.01, transition: springSoft }}
        >
          <div
            className="pointer-events-none absolute -right-8 bottom-0 h-32 w-32 rounded-full bg-white/10 blur-2xl"
            aria-hidden
          />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-emerald-100/90">
                Total inquiries
              </p>
              <div className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                {totalInquiries === null ? (
                  <Skeleton className="h-12 w-24 bg-white/20" />
                ) : (
                  totalInquiries
                )}
              </div>
              <p className="mt-3 max-w-[220px] text-sm text-emerald-100/85">
                Leads from contact and property forms.
              </p>
            </div>
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/20">
              <IconMessage className="h-6 w-6 text-white" />
            </span>
          </div>
        </motion.div>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
        {reduceMotion ? (
        <Link
          href="/admin/properties"
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 outline-none transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-900/10 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 md:p-8"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 to-transparent opacity-0 transition group-hover:opacity-100" />
          <div className="relative">
            <div className="text-base font-semibold text-slate-900">
              Manage properties
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Add listings, upload galleries, and edit pricing.
            </div>
            <div className="mt-4 inline-flex text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              Open properties →
            </div>
          </div>
        </Link>
        ) : (
        <MotionLink
          href="/admin/properties"
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 outline-none transition hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-900/10 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 md:p-8"
          whileHover={{ y: -6, transition: springSoft }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/80 to-transparent opacity-0 transition group-hover:opacity-100" />
          <div className="relative">
            <div className="text-base font-semibold text-slate-900">
              Manage properties
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Add listings, upload galleries, and edit pricing.
            </div>
            <div className="mt-4 inline-flex text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              Open properties →
            </div>
          </div>
        </MotionLink>
        )}

        {reduceMotion ? (
        <Link
          href="/admin/inquiries"
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 outline-none transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-900/10 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 md:p-8"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-50/80 to-transparent opacity-0 transition group-hover:opacity-100" />
          <div className="relative">
            <div className="text-base font-semibold text-slate-900">
              Manage inquiries
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Review messages and follow up with prospects.
            </div>
            <div className="mt-4 inline-flex text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              Open inquiries →
            </div>
          </div>
        </Link>
        ) : (
        <MotionLink
          href="/admin/inquiries"
          className="group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm shadow-slate-900/5 outline-none transition hover:border-indigo-200 hover:shadow-lg hover:shadow-indigo-900/10 focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 md:p-8"
          whileHover={{ y: -6, transition: springSoft }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-violet-50/80 to-transparent opacity-0 transition group-hover:opacity-100" />
          <div className="relative">
            <div className="text-base font-semibold text-slate-900">
              Manage inquiries
            </div>
            <div className="mt-2 text-sm text-slate-600">
              Review messages and follow up with prospects.
            </div>
            <div className="mt-4 inline-flex text-sm font-semibold text-indigo-600 group-hover:text-indigo-700">
              Open inquiries →
            </div>
          </div>
        </MotionLink>
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        {reduceMotion ? (
          <>
        <Link href="/admin/properties/new" className={`${adminBtnPrimary} h-11`}>
          Add property
        </Link>
        <Link href="/admin/settings" className={`${adminBtnOutline} h-11 border-dashed`}>
          Business settings
        </Link>
          </>
        ) : (
          <>
        <MotionLink
          href="/admin/properties/new"
          className={`${adminBtnPrimary} h-11`}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={springSnappy}
        >
          Add property
        </MotionLink>
        <MotionLink
          href="/admin/settings"
          className={`${adminBtnOutline} h-11 border-dashed`}
          whileHover={{ scale: 1.03, y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={springSnappy}
        >
          Business settings
        </MotionLink>
          </>
        )}
      </div>
    </div>
  );
}
