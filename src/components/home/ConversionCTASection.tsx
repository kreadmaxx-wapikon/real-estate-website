"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { BusinessInfo } from "@/lib/businessDefaults";
import FadeIn from "@/components/motion/FadeIn";
import { glassCtaHover, primaryCtaHover, springSnappy } from "@/lib/motion";

const MotionLink = motion.create(Link);
const MotionA = motion.a;

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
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

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.881 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function waHref(phone: string, businessName: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(
    `Hi ${businessName}, I'm interested in buying or selling. Can we talk?`
  )}`;
}

export default function ConversionCTASection({
  business,
}: {
  business: Pick<BusinessInfo, "phone" | "name">;
}) {
  const reduceMotion = useReducedMotion();
  const tel = `tel:${business.phone.replace(/\s/g, "")}`;
  const wa = waHref(business.phone, business.name);

  const cardClass =
    "relative flex min-h-[5.5rem] flex-1 items-center gap-4 overflow-hidden rounded-2xl border border-white/20 bg-white/10 px-5 py-4 shadow-xl shadow-indigo-950/20 backdrop-blur-xl ring-1 ring-white/10 transition-colors hover:border-white/35 hover:bg-white/15 sm:min-h-0 sm:px-6 sm:py-5";

  const bigBtnClass =
    "inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-[#4F46E5] to-purple-600 px-6 py-4 text-base font-bold text-white shadow-xl shadow-indigo-500/35 outline-none ring-1 ring-indigo-400/30 transition-shadow duration-300 hover:shadow-2xl hover:shadow-indigo-500/45 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent sm:min-h-16 sm:px-10 sm:text-lg md:w-auto md:min-w-[280px] md:py-0";

  return (
    <section
      className="relative overflow-x-hidden bg-slate-900 py-12 text-white sm:py-16 md:py-24"
      aria-labelledby="conversion-cta-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 opacity-95"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_20%_15%,rgba(56,189,248,0.14),transparent_52%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_92%_88%,rgba(244,114,182,0.16),transparent_50%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-0 h-[26rem] w-[26rem] rounded-full bg-indigo-400/20 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-28 bottom-0 h-[28rem] w-[28rem] rounded-full bg-fuchsia-500/18 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-[min(100%,36rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/12 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl min-w-0 px-3 sm:px-4 md:px-6">
        <FadeIn y={20} scaleIn>
          <div className="relative mx-auto max-w-3xl">
            <div
              className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-indigo-500/25 via-purple-500/15 to-fuchsia-500/20 opacity-80 blur-2xl"
              aria-hidden
            />
            <div className="relative rounded-[1.35rem] border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/40 backdrop-blur-2xl ring-1 ring-white/10 sm:rounded-[1.75rem] sm:p-8 md:p-12">
              <div className="text-center">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-white/75">
              Let&apos;s make it happen
            </p>
            <h2
              id="conversion-cta-heading"
              className="font-display mt-4 text-[1.65rem] font-bold leading-[1.12] tracking-tight text-balance sm:text-3xl md:text-4xl lg:text-5xl"
            >
              Looking to{" "}
              <span className="bg-gradient-to-r from-cyan-200 via-white to-violet-200 bg-clip-text text-transparent">
                buy or sell?
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm font-normal leading-[1.75] text-white/70 md:text-base md:leading-[1.7]">
              {business.name} pairs real market insight with a concierge-style
              experience. Tell us your goals—we&apos;ll respond fast with clear
              next steps.
            </p>

            <div className="mt-8 flex justify-center">
              {reduceMotion ? (
                <Link href="/contact" className={`${bigBtnClass} hover:brightness-110`}>
                  Talk to our team
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              ) : (
                <MotionLink
                  href="/contact"
                  className={bigBtnClass}
                  whileHover={primaryCtaHover}
                  whileTap={{ scale: 0.98 }}
                  transition={springSnappy}
                >
                  Talk to our team
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </MotionLink>
              )}
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-white/60">
              Prefer to reach out directly?
            </p>
            <div className="relative mt-4 flex flex-col gap-4 sm:flex-row sm:justify-center">
              {reduceMotion ? (
                <>
                  <a
                    href={tel}
                    className={`${cardClass} justify-center sm:justify-start`}
                    aria-label={`Call ${business.name} at ${business.phone}`}
                  >
                    <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-400/10 via-transparent to-purple-500/10" aria-hidden />
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white ring-1 ring-white/15">
                      <PhoneIcon />
                    </span>
                    <span className="relative text-left">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-white/65">
                        Phone
                      </span>
                      <span className="mt-0.5 block text-lg font-bold tabular-nums text-white">
                        {business.phone}
                      </span>
                    </span>
                  </a>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    className={`${cardClass} justify-center border-emerald-400/30 bg-emerald-500/[0.12] ring-emerald-400/20 hover:border-emerald-400/45 hover:bg-emerald-500/18 sm:justify-start`}
                    aria-label={`Message ${business.name} on WhatsApp`}
                  >
                    <span className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-[85%] -translate-x-1/2 rounded-full bg-emerald-400/20 blur-2xl" aria-hidden />
                    <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/15 via-transparent to-teal-500/10" aria-hidden />
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/30 text-white ring-1 ring-emerald-300/25">
                      <WhatsAppIcon />
                    </span>
                    <span className="relative text-left">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-100/90">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block text-lg font-bold text-white">
                        Message us now
                      </span>
                      <span className="mt-0.5 block text-xs text-white/60">
                        Instant replies during business hours
                      </span>
                    </span>
                  </a>
                </>
              ) : (
                <>
                  <MotionA
                    href={tel}
                    className={`${cardClass} justify-center sm:justify-start`}
                    aria-label={`Call ${business.name} at ${business.phone}`}
                    whileHover={glassCtaHover}
                    whileTap={{ scale: 0.98 }}
                    transition={springSnappy}
                  >
                    <span className="pointer-events-none absolute -bottom-5 left-1/2 h-14 w-[80%] -translate-x-1/2 rounded-full bg-indigo-400/25 blur-2xl" aria-hidden />
                    <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-400/12 via-transparent to-purple-500/10" aria-hidden />
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 text-white ring-1 ring-white/15">
                      <PhoneIcon />
                    </span>
                    <span className="relative text-left">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-white/65">
                        Phone
                      </span>
                      <span className="mt-0.5 block text-lg font-bold tabular-nums text-white">
                        {business.phone}
                      </span>
                    </span>
                  </MotionA>
                  <MotionA
                    href={wa}
                    target="_blank"
                    rel="noreferrer"
                    className={`${cardClass} justify-center border-emerald-400/30 bg-emerald-500/[0.12] ring-emerald-400/20 hover:border-emerald-400/45 hover:bg-emerald-500/18 sm:justify-start`}
                    aria-label={`Message ${business.name} on WhatsApp`}
                    whileHover={{
                      scale: 1.02,
                      y: -2,
                      boxShadow:
                        "0 22px 48px -12px rgba(16, 185, 129, 0.4), 0 0 48px -8px rgba(52, 211, 153, 0.25)",
                    }}
                    whileTap={{ scale: 0.98 }}
                    transition={springSnappy}
                  >
                    <span className="pointer-events-none absolute -bottom-6 left-1/2 h-16 w-[85%] -translate-x-1/2 rounded-full bg-emerald-400/25 blur-2xl" aria-hidden />
                    <span className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400/15 via-transparent to-teal-500/10" aria-hidden />
                    <span className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/30 text-white ring-1 ring-emerald-300/25">
                      <WhatsAppIcon />
                    </span>
                    <span className="relative text-left">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-100/90">
                        WhatsApp
                      </span>
                      <span className="mt-0.5 block text-lg font-bold text-white">
                        Message us now
                      </span>
                      <span className="mt-0.5 block text-xs text-white/60">
                        Instant replies during business hours
                      </span>
                    </span>
                  </MotionA>
                </>
              )}
            </div>
            </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
