/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { propertyUpdateSchema } from "@/lib/validators";
import { useParams, useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";
import { adminBtnOutline, adminBtnPrimary, adminCard } from "@/lib/adminUi";

type PropertyDetails = {
  id: number;
  title: string;
  description: string;
  price: string;
  location: string;
  type: string;
  amenities: any;
  images: Array<{ url: string }>;
};

export default function AdminEditPropertyPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;

  const [loading, setLoading] = useState(true);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    resolver: zodResolver(propertyUpdateSchema as any),
  });

  useEffect(() => {
    if (!id) return;
    let alive = true;

    async function load() {
      setLoading(true);
      try {
        const res = await fetch(`/api/properties/${id}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load property");
        if (!alive) return;

        const p: PropertyDetails = data.property;
        const amenitiesText = Array.isArray(p.amenities)
          ? p.amenities.join(", ")
          : typeof p.amenities === "string"
          ? p.amenities
          : "";

        setImageUrls((p.images ?? []).map((img) => img.url));

        reset({
          title: p.title,
          description: p.description,
          price: Number(p.price) as any,
          location: p.location,
          type: p.type,
          amenities: amenitiesText as any,
        });
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Could not load property");
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();

    return () => {
      alive = false;
    };
  }, [id, reset]);

  async function uploadSelectedFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const selected = Array.from(files);
      const uploaded: string[] = [];

      for (const file of selected) {
        const fd = new FormData();
        fd.append("file", file);
        const res = await adminFetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error ?? "Upload failed");
        }
        if (Array.isArray(data.urls)) {
          uploaded.push(...data.urls);
        }
      }

      setImageUrls((prev) => [...prev, ...uploaded]);
      toast.success("Images uploaded");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <p className="max-w-xl text-sm leading-relaxed text-slate-600">
        Update details and gallery. Keep at least one image.
      </p>

      {loading ? (
        <div className={`${adminCard} text-sm text-slate-600`}>Loading…</div>
      ) : (
        <form
          onSubmit={handleSubmit(async (values) => {
            try {
              if (imageUrls.length === 0) {
                toast.error("Please keep at least one image.");
                return;
              }

              const res = await adminFetch(`/api/properties/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...values,
                  imageUrls,
                }),
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data?.error ?? "Update failed");

              toast.success("Property updated");
              router.push("/admin/properties");
            } catch (e) {
              toast.error(
                e instanceof Error ? e.message : "Could not update property"
              );
            }
          })}
          className={`${adminCard} space-y-5`}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <div className="mb-2 text-xs font-semibold text-slate-700">
                Title
              </div>
              <input
                {...register("title")}
                className="luxury-input"
              />
              {errors.title ? (
                <div className="mt-1 text-xs text-red-600">
                  {String((errors.title as any)?.message ?? "")}
                </div>
              ) : null}
            </label>

            <label className="block">
              <div className="mb-2 text-xs font-semibold text-slate-700">
                Price
              </div>
              <input
                {...register("price")}
                inputMode="numeric"
                className="luxury-input"
              />
              {errors.price ? (
                <div className="mt-1 text-xs text-red-600">
                  {String((errors.price as any)?.message ?? "")}
                </div>
              ) : null}
            </label>
          </div>

          <label className="block">
            <div className="mb-2 text-xs font-semibold text-slate-700">
              Description
            </div>
            <textarea
              {...register("description")}
              className="luxury-textarea"
            />
            {errors.description ? (
              <div className="mt-1 text-xs text-red-600">
                {String((errors.description as any)?.message ?? "")}
              </div>
            ) : null}
          </label>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <div className="mb-2 text-xs font-semibold text-slate-700">
                Location
              </div>
              <input
                {...register("location")}
                className="luxury-input"
              />
              {errors.location ? (
                <div className="mt-1 text-xs text-red-600">
                  {String((errors.location as any)?.message ?? "")}
                </div>
              ) : null}
            </label>

            <label className="block">
              <div className="mb-2 text-xs font-semibold text-slate-700">
                Type
              </div>
              <select
                {...register("type")}
                className="luxury-input px-3"
              >
                {["Apartment", "Villa", "Plot", "Commercial"].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.type ? (
                <div className="mt-1 text-xs text-red-600">
                  {String((errors.type as any)?.message ?? "")}
                </div>
              ) : null}
            </label>
          </div>

          <label className="block">
            <div className="mb-2 text-xs font-semibold text-slate-700">
              Amenities (comma-separated)
            </div>
            <input
              {...register("amenities")}
              className="luxury-input"
            />
            {errors.amenities ? (
              <div className="mt-1 text-xs text-red-600">
                {String((errors.amenities as any)?.message ?? "")}
              </div>
            ) : null}
          </label>

          <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 md:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-sm font-bold text-luxury-secondary">
                  Gallery Images
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  Upload new images and remove old ones.
                </div>
              </div>
              <div className="text-xs font-bold text-luxury-primary">
                {imageUrls.length} images
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => uploadSelectedFiles(e.target.files)}
                disabled={uploading}
              />
              <button
                type="button"
                onClick={() => setImageUrls([])}
                disabled={uploading || imageUrls.length === 0}
                className={`${adminBtnOutline} h-11 disabled:opacity-60`}
              >
                Clear All
              </button>
            </div>

            {imageUrls.length ? (
              <div className="mt-4 flex flex-wrap gap-3">
                {imageUrls.map((url, i) => (
                  <div key={url + i} className="relative h-20 w-24">
                    <img
                      src={url}
                      alt={`Image ${i + 1}`}
                      className="h-full w-full rounded-2xl border border-slate-200/60 object-cover shadow-sm"
                      loading="lazy"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setImageUrls((prev) => prev.filter((x) => x !== url))
                      }
                      className="absolute right-1 top-1 rounded-full bg-white/90 px-2 text-xs font-bold text-red-600 shadow"
                      aria-label="Remove image"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`${adminBtnPrimary} h-11 w-full`}
          >
            {isSubmitting ? "Updating..." : "Update Property"}
          </button>
        </form>
      )}
    </div>
  );
}

