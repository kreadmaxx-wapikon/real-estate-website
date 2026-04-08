/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { propertyCreateSchema } from "@/lib/validators";
import { useRouter } from "next/navigation";
import { adminFetch } from "@/lib/adminFetch";
import { adminBtnOutline, adminBtnPrimary, adminCard } from "@/lib/adminUi";

export default function AdminNewPropertyPage() {
  const router = useRouter();
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [imageUrlInput, setImageUrlInput] = useState("");
  const [uploading, setUploading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    resolver: zodResolver(propertyCreateSchema as any),
    defaultValues: {
      title: "",
      description: "",
      price: undefined as any,
      location: "",
      type: "Apartment",
      amenities: "" as any,
      imageUrls: [],
    },
  });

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

  function addImageUrlFromInput() {
    const next = imageUrlInput.trim();
    if (!next) return;
    try {
      // Validate URL format before adding to payload.
      const parsed = new URL(next);
      const normalized = parsed.toString();
      if (imageUrls.includes(normalized)) {
        toast.error("This image URL is already added.");
        return;
      }
      setImageUrls((prev) => [...prev, normalized]);
      setImageUrlInput("");
      toast.success("Image URL added");
    } catch {
      toast.error("Please enter a valid image URL.");
    }
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <p className="max-w-xl text-sm leading-relaxed text-slate-600">
        Create a new listing with multiple images. At least one image is required.
      </p>

      <form
        onSubmit={handleSubmit(async (values) => {
          try {
            if (imageUrls.length === 0) {
              toast.error("Please upload at least one image.");
              return;
            }

            const res = await adminFetch("/api/properties", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                ...values,
                // amenities is already transformed by Zod into array<string>
                imageUrls,
              }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data?.error ?? "Create failed");

            toast.success("Property created");
            router.push("/admin/properties");
          } catch (e) {
            toast.error(e instanceof Error ? e.message : "Could not create property");
          }
        })}
        className={`${adminCard} space-y-5`}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <div className="mb-2 text-xs font-semibold text-slate-700">Title</div>
            <input
              {...register("title")}
              className="luxury-input"
              placeholder="e.g. 2 BHK Apartment in Bhagalpur"
            />
            {errors.title ? (
              <div className="mt-1 text-xs text-red-600">
                {String((errors.title as any)?.message ?? "")}
              </div>
            ) : null}
          </label>

          <label className="block">
            <div className="mb-2 text-xs font-semibold text-slate-700">Price</div>
            <input
              {...register("price")}
              inputMode="numeric"
              className="luxury-input"
              placeholder="e.g. 3500000"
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
            placeholder="Write a clear, detailed description..."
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
              placeholder="e.g. Bhagalpur, Bihar"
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
            placeholder="e.g. Parking, Balcony, Lift, CCTV"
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
                Upload Images
              </div>
              <div className="mt-1 text-xs text-slate-600">
                Upload multiple images. Minimum 1.
              </div>
            </div>
            <div className="text-xs font-bold text-luxury-primary">
              {imageUrls.length} uploaded
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => uploadSelectedFiles(e.target.files)}
              className="text-sm"
              disabled={uploading}
            />
            <button
              type="button"
              onClick={() => setImageUrls([])}
              disabled={uploading || imageUrls.length === 0}
              className={`${adminBtnOutline} h-11 disabled:opacity-60`}
            >
              Clear Uploaded
            </button>
          </div>

          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center">
            <input
              value={imageUrlInput}
              onChange={(e) => setImageUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addImageUrlFromInput();
                }
              }}
              className="luxury-input"
              placeholder="Paste image URL (https://...)"
              aria-label="Add image URL"
              disabled={uploading}
            />
            <button
              type="button"
              onClick={addImageUrlFromInput}
              disabled={uploading || !imageUrlInput.trim()}
              className={`${adminBtnOutline} h-11 shrink-0 disabled:opacity-60`}
            >
              Add URL
            </button>
          </div>

          {imageUrls.length ? (
            <div className="mt-4 flex flex-wrap gap-3">
              {imageUrls.map((url, i) => (
                <div key={url + i} className="relative h-20 w-24">
                  <img
                    src={url}
                    alt={`Uploaded ${i + 1}`}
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
          {isSubmitting ? "Creating..." : "Create Property"}
        </button>
      </form>
    </div>
  );
}

