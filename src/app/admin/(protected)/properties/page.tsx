"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Skeleton from "@/components/ui/Skeleton";
import Link from "next/link";
import { adminFetch } from "@/lib/adminFetch";
import {
  adminBtnDanger,
  adminBtnOutline,
  adminBtnPrimary,
  adminPanel,
  adminTable,
  adminTableWrap,
  adminTbodyRow,
  adminTd,
  adminTh,
  adminTheadRow,
} from "@/lib/adminUi";

type PropertyRow = {
  id: number;
  title: string;
  location: string;
  type: string;
  price: string;
  images: Array<{ url: string }>;
  createdAt?: string;
};

export default function AdminPropertiesPage() {
  const [items, setItems] = useState<PropertyRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      try {
        const res = await fetch(
          "/api/properties?pageSize=50&page=1&sort=latest"
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load");
        if (!alive) return;
        setItems(data.items ?? []);
      } catch (e) {
        if (!alive) return;
        toast.error(e instanceof Error ? e.message : "Could not load properties");
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="space-y-6 md:space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-xl text-sm leading-relaxed text-slate-600">
          Add, edit, and remove listings. Changes appear on the public site
          immediately.
        </p>
        <Link href="/admin/properties/new" className={`${adminBtnPrimary} h-11 shrink-0`}>
          Add property
        </Link>
      </div>

      <div className={adminPanel}>
        {loading ? (
          <div className="p-6 md:p-8">
            <Skeleton className="h-8 w-44" />
            <div className="mt-4 space-y-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton key={i} className="h-16 w-full" />
              ))}
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="p-8 text-sm text-slate-600 md:p-10">
            No properties yet. Click &quot;Add property&quot; to create your first
            listing.
          </div>
        ) : (
          <div className={adminTableWrap}>
            <table className={`${adminTable} min-w-[860px]`}>
              <thead className={adminTheadRow}>
                <tr>
                  <th className={adminTh}>Preview</th>
                  <th className={adminTh}>Title</th>
                  <th className={adminTh}>Location</th>
                  <th className={adminTh}>Type</th>
                  <th className={adminTh}>Price</th>
                  <th className={`${adminTh} text-right`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id} className={adminTbodyRow}>
                    <td className={adminTd}>
                      <div className="relative h-16 w-20 overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50 shadow-sm">
                        {p.images?.[0]?.url ? (
                          <img
                            src={p.images[0].url}
                            alt={p.title}
                            className="h-full w-full object-cover"
                            loading="lazy"
                          />
                        ) : null}
                      </div>
                    </td>
                    <td className={`${adminTd} font-semibold text-slate-900`}>
                      {p.title}
                    </td>
                    <td className={adminTd}>{p.location}</td>
                    <td className={adminTd}>{p.type}</td>
                    <td className={`${adminTd} font-bold text-indigo-600`}>
                      {p.price}
                    </td>
                    <td className={`${adminTd} text-right`}>
                      <div className="flex flex-wrap justify-end gap-2">
                        <Link
                          href={`/admin/properties/${p.id}/edit`}
                          className={`${adminBtnOutline} h-9 px-3 py-1.5 text-xs`}
                          aria-label={`Edit ${p.title}`}
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          className={`${adminBtnDanger} h-9 px-3 py-1.5 text-xs`}
                          aria-label={`Delete ${p.title}`}
                          onClick={async () => {
                            const ok = window.confirm(
                              `Delete "${p.title}"? This cannot be undone.`
                            );
                            if (!ok) return;
                            try {
                              const res = await adminFetch(`/api/properties/${p.id}`, {
                                method: "DELETE",
                              });
                              const data = await res.json();
                              if (!res.ok) {
                                throw new Error(
                                  data?.error ?? "Failed to delete"
                                );
                              }
                              toast.success("Property deleted");
                              setItems((prev) =>
                                prev.filter((x) => x.id !== p.id)
                              );
                            } catch (e) {
                              toast.error(
                                e instanceof Error ? e.message : "Delete failed"
                              );
                            }
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
