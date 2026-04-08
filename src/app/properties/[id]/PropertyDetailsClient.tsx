"use client";

import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import PropertyGallery from "@/components/property/PropertyGallery";
import Skeleton from "@/components/ui/Skeleton";

const BUSINESS = {
  phone: "8409700152",
};

const inquirySchema = z.object({
  name: z.string().min(2).max(80),
  phone: z
    .string()
    .min(8)
    .max(18)
    .regex(/^[0-9+() -]+$/),
  message: z.string().min(10).max(2000),
});

type PropertyDetails = {
  id: number;
  title: string;
  description: string;
  price: string;
  location: string;
  type: string;
  amenities: unknown;
  images: Array<{ url: string }>;
};

export default function PropertyDetailsClient({ id }: { id: string }) {
  const [property, setProperty] = useState<PropertyDetails | null>(null);
  const [loading, setLoading] = useState(true);

  const amenitiesArray = useMemo(() => {
    if (!property?.amenities) return [];
    if (Array.isArray(property.amenities)) return property.amenities;
    if (typeof property.amenities === "string") {
      return property.amenities
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
    }
    if (typeof property.amenities === "object") {
      return Object.values(property.amenities as Record<string, unknown>).map(
        String
      );
    }
    return [];
  }, [property?.amenities]);

  useEffect(() => {
    if (!id) return;
    let alive = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/properties/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load");
        if (!alive) return;
        setProperty(data.property);
      } catch (e) {
        if (!alive) return;
        toast.error(e instanceof Error ? e.message : "Could not load property");
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, [id]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<z.infer<typeof inquirySchema>>({
    resolver: zodResolver(inquirySchema),
  });

  function formatPrice(p: string) {
    const n = Number(p);
    if (!Number.isFinite(n)) return p;
    return `₹ ${n.toLocaleString("en-IN")}`;
  }

  const whatsappHref = useMemo(() => {
    if (!property) return `https://wa.me/${BUSINESS.phone}`;
    const text = `Hi ProXpert, I'm interested in "${property.title}". Please share full details.`;
    return `https://wa.me/${BUSINESS.phone}?text=${encodeURIComponent(text)}`;
  }, [property]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      {loading || !property ? (
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div>
            <Skeleton className="aspect-[16/10] w-full rounded-2xl" />
            <div className="mt-4 grid gap-3">
              <Skeleton className="h-7 w-2/3" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
          <div className="luxury-glass p-6">
            <Skeleton className="h-6 w-24" />
            <div className="mt-4 space-y-4">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-24 w-full" />
              <Skeleton className="h-11 w-full" />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div>
            <PropertyGallery images={property.images ?? []} />

            <div className="mt-6 luxury-glass-elevated p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="luxury-eyebrow text-[10px]">
                    {property.type}
                  </div>
                  <h1 className="font-display mt-4 max-w-3xl text-3xl font-bold tracking-tight text-luxury-secondary md:text-4xl">
                    {property.title}
                  </h1>
                  <div className="mt-2 text-sm font-normal text-slate-600">
                    {property.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-slate-600">
                    Price
                  </div>
                  <div className="text-2xl font-bold text-luxury-primary md:text-3xl">
                    {formatPrice(property.price)}
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3">
                <div className="text-sm font-bold text-luxury-secondary">
                  Description
                </div>
                <p className="max-w-3xl text-sm font-normal leading-[1.75] text-slate-600">
                  {property.description}
                </p>
              </div>

              {amenitiesArray.length ? (
                <div className="mt-5">
                  <div className="text-sm font-bold text-luxury-secondary">
                    Amenities
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {amenitiesArray.slice(0, 20).map((a) => (
                      <span
                        key={String(a)}
                        className="rounded-full border border-slate-200/80 bg-white/90 px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm"
                      >
                        {String(a)}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-6">
                <div className="text-sm font-bold text-luxury-secondary">
                  Location Map
                </div>
                <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200/60 shadow-lg">
                  <iframe
                    title="Property location"
                    className="h-[320px] w-full"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                      property.location
                    )}&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="luxury-glass p-6">
            <div className="text-sm font-bold text-luxury-secondary">
              Inquiry Form
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Our team will contact you soon with complete details.
            </p>

            <form
              aria-label="Property inquiry form"
              onSubmit={handleSubmit(async (values) => {
                try {
                  const res = await fetch("/api/inquiries", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      ...values,
                      propertyId: Number(property.id),
                    }),
                  });
                  const data = await res.json();
                  if (!res.ok) {
                    throw new Error(data?.error ?? "Failed to submit");
                  }
                  toast.success("Inquiry submitted! We'll reach you soon.");
                  reset();
                } catch (e) {
                  toast.error(
                    e instanceof Error ? e.message : "Could not submit inquiry"
                  );
                }
              })}
              className="mt-5 space-y-4"
            >
              <div>
                <input
                  {...register("name")}
                  className="luxury-input"
                  placeholder="Your Name"
                  aria-label="Your name"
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
                  aria-label="Phone number"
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
                  className="luxury-textarea min-h-[100px]"
                  placeholder="Message"
                  aria-label="Your message"
                />
                {errors.message ? (
                  <div className="mt-1 text-xs text-red-600">
                    {errors.message.message}
                  </div>
                ) : null}
              </div>

              <button
                disabled={isSubmitting}
                className="luxury-btn-primary w-full"
                type="submit"
                aria-label="Submit property inquiry"
              >
                {isSubmitting ? "Submitting..." : "Submit Inquiry"}
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${BUSINESS.phone}`}
                  className="luxury-btn-outline flex-1"
                  aria-label={`Call ProXpert at ${BUSINESS.phone}`}
                >
                  Call
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="luxury-btn-soft flex-1"
                  aria-label="Contact via WhatsApp"
                >
                  WhatsApp
                </a>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

