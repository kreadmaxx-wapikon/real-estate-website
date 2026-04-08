"use client";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { useBusinessInfo } from "@/lib/useBusinessInfo";
import FadeIn from "@/components/motion/FadeIn";
import {
  outlineCtaHover,
  primaryCtaHover,
  softCtaHover,
  springSnappy,
} from "@/lib/motion";

const MotionButton = motion.button;
const MotionA = motion.a;

const contactSchema = z.object({
  name: z.string().min(2).max(80),
  phone: z.string().min(8).max(18).regex(/^[0-9+() -]+$/),
  message: z.string().min(10).max(2000),
});

export default function ContactPage() {
  const { business } = useBusinessInfo();
  const reduceMotion = useReducedMotion();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <FadeIn>
        <div className="luxury-glass-elevated p-6 md:p-8">
          <div className="luxury-eyebrow">Contact</div>
          <h1 className="mt-4 luxury-heading-2">
            Send us a message
          </h1>
          <p className="mt-4 max-w-2xl text-sm font-normal leading-[1.75] text-slate-600">
            Tell us what you are looking for and our team will respond quickly.
          </p>

          <form
            onSubmit={handleSubmit(async (values) => {
              try {
                const res = await fetch("/api/inquiries", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({
                    ...values,
                  }),
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data?.error ?? "Submit failed");
                toast.success("Message received! We'll reach out soon.");
                reset();
              } catch (e) {
                toast.error(
                  e instanceof Error ? e.message : "Could not submit contact form"
                );
              }
            })}
            className="mt-6 space-y-4"
          >
            <div>
              <input
                {...register("name")}
                className="luxury-input"
                placeholder="Your Name"
              />
              {errors.name ? (
                <div className="mt-1 text-xs text-red-600">
                  {errors.name.message}
                </div>
              ) : null}
            </div>

            <div>
              <input
                {...register("phone")}
                className="luxury-input"
                placeholder="Phone"
                inputMode="tel"
              />
              {errors.phone ? (
                <div className="mt-1 text-xs text-red-600">
                  {errors.phone.message}
                </div>
              ) : null}
            </div>

            <div>
              <textarea
                {...register("message")}
                className="luxury-textarea"
                placeholder="Message"
              />
              {errors.message ? (
                <div className="mt-1 text-xs text-red-600">
                  {errors.message.message}
                </div>
              ) : null}
            </div>

            {reduceMotion ? (
              <button
                type="submit"
                disabled={isSubmitting}
                className="luxury-btn-primary w-full"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            ) : (
              <MotionButton
                type="submit"
                disabled={isSubmitting}
                className="luxury-btn-primary w-full"
                whileHover={primaryCtaHover}
                whileTap={{ scale: 0.98 }}
                transition={springSnappy}
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </MotionButton>
            )}
          </form>

          <div className="mt-6 flex flex-wrap gap-3">
            {reduceMotion ? (
              <>
                <a
                  href={`tel:${business.phone}`}
                  className="luxury-btn-outline"
                >
                  Call
                </a>
                <a
                  href={`https://wa.me/${business.phone}?text=${encodeURIComponent(
                    `Hi ${business.name}, I want to contact you.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="luxury-btn-soft"
                >
                  WhatsApp
                </a>
              </>
            ) : (
              <>
                <MotionA
                  href={`tel:${business.phone}`}
                  className="luxury-btn-outline"
                  whileHover={outlineCtaHover}
                  whileTap={{ scale: 0.97 }}
                  transition={springSnappy}
                >
                  Call
                </MotionA>
                <MotionA
                  href={`https://wa.me/${business.phone}?text=${encodeURIComponent(
                    `Hi ${business.name}, I want to contact you.`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="luxury-btn-soft"
                  whileHover={softCtaHover}
                  whileTap={{ scale: 0.97 }}
                  transition={springSnappy}
                >
                  WhatsApp
                </MotionA>
              </>
            )}
          </div>
        </div>
        </FadeIn>

        <FadeIn delay={0.1} className="min-h-0">
        <div className="overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-50 shadow-xl shadow-slate-900/10">
          <iframe
            title="Contact map"
            className="h-full min-h-[420px] w-full"
            src={`https://www.google.com/maps?q=${encodeURIComponent(
              business.address
            )}&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        </FadeIn>
      </div>
    </div>
  );
}

