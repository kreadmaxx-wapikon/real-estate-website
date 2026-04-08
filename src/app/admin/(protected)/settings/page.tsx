"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { adminFetch } from "@/lib/adminFetch";
import Image from "next/image";
import { BLUR_DATA_URL } from "@/lib/imagePlaceholder";
import Skeleton from "@/components/ui/Skeleton";
import { adminBtnOutline, adminBtnPrimary, adminCard } from "@/lib/adminUi";

type Business = {
  id: number;
  name: string;
  phone: string;
  address: string;
  logoUrl: string | null;
  updatedAt: string | Date;
};

export default function AdminSettingsPage() {
  const [business, setBusiness] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [logoUploading, setLogoUploading] = useState(false);

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch("/api/business");
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load");
        if (!alive) return;
        setBusiness(data.business);
      } catch (e) {
        if (!alive) return;
        toast.error(e instanceof Error ? e.message : "Could not load settings");
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  async function uploadLogo(file: File | null) {
    if (!file) return;
    setLogoUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await adminFetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Logo upload failed");
      const url = Array.isArray(data.urls) ? data.urls[0] : null;
      if (!url) throw new Error("No logo url returned");
      setBusiness((prev) => (prev ? { ...prev, logoUrl: url } : prev));
      toast.success("Logo updated (not saved yet)");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Logo upload failed");
    } finally {
      setLogoUploading(false);
    }
  }

  if (loading || !business) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-6 w-40" />
        <Skeleton className="h-48 w-full max-w-2xl rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      <p className="max-w-xl text-sm leading-relaxed text-slate-600">
        Business name, phone, and address appear on the public site and in
        emails.
      </p>

      <div className={`${adminCard} space-y-8`}>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-sm font-semibold text-slate-900">Logo</div>
            <div className="mt-1 text-xs text-slate-500">
              Upload an image (Cloudinary or local fallback).
            </div>
          </div>

          {business.logoUrl ? (
            <div className="relative h-16 w-16 shrink-0">
              <Image
                src={business.logoUrl}
                alt="Business logo"
                fill
                sizes="64px"
                className="rounded-2xl border border-slate-200/80 object-cover shadow-md"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
            </div>
          ) : (
            <div className="text-xs text-slate-500">No logo</div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="file"
            accept="image/*"
            disabled={logoUploading}
            onChange={(e) => uploadLogo(e.target.files?.[0] ?? null)}
            className="text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-slate-700 hover:file:bg-slate-200"
          />
          {business.logoUrl ? (
            <button
              type="button"
              className={`${adminBtnOutline} h-11 disabled:opacity-60`}
              disabled={logoUploading}
              onClick={() =>
                setBusiness((prev) => (prev ? { ...prev, logoUrl: null } : prev))
              }
            >
              Remove logo
            </button>
          ) : null}
        </div>

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            setSaving(true);
            try {
              const res = await adminFetch("/api/business", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  name: business.name,
                  phone: business.phone,
                  address: business.address,
                  logoUrl: business.logoUrl,
                }),
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data?.error ?? "Save failed");
              toast.success("Settings saved");
            } catch (err) {
              toast.error(
                err instanceof Error ? err.message : "Could not save settings"
              );
            } finally {
              setSaving(false);
            }
          }}
          className="grid gap-5 md:grid-cols-2"
        >
          <label className="block md:col-span-1">
            <div className="mb-2 text-xs font-semibold text-slate-700">
              Business name
            </div>
            <input
              value={business.name}
              onChange={(e) =>
                setBusiness((prev) =>
                  prev ? { ...prev, name: e.target.value } : prev
                )
              }
              className="luxury-input"
            />
          </label>

          <label className="block md:col-span-1">
            <div className="mb-2 text-xs font-semibold text-slate-700">Phone</div>
            <input
              value={business.phone}
              onChange={(e) =>
                setBusiness((prev) =>
                  prev ? { ...prev, phone: e.target.value } : prev
                )
              }
              className="luxury-input"
            />
          </label>

          <label className="block md:col-span-2">
            <div className="mb-2 text-xs font-semibold text-slate-700">
              Address
            </div>
            <textarea
              value={business.address}
              onChange={(e) =>
                setBusiness((prev) =>
                  prev ? { ...prev, address: e.target.value } : prev
                )
              }
              className="luxury-textarea"
            />
          </label>

          <button
            disabled={saving}
            className={`${adminBtnPrimary} h-11 w-full md:col-span-2`}
            type="submit"
          >
            {saving ? "Saving…" : "Save settings"}
          </button>
        </form>
      </div>
    </div>
  );
}
