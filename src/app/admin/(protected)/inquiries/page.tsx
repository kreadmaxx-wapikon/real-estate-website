"use client";

import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { adminFetch } from "@/lib/adminFetch";
import Skeleton from "@/components/ui/Skeleton";
import {
  adminPanel,
  adminTable,
  adminTableWrap,
  adminTbodyRow,
  adminTd,
  adminTh,
  adminTheadRow,
} from "@/lib/adminUi";

type Inquiry = {
  id: number;
  name: string;
  phone: string;
  message: string;
  createdAt: string;
  property?: { id: number; title: string } | null;
};

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let alive = true;
    async function load() {
      setLoading(true);
      try {
        const res = await adminFetch("/api/inquiries");
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error ?? "Failed to load");
        if (!alive) return;
        setInquiries(data.inquiries ?? []);
      } catch (e) {
        if (!alive) return;
        toast.error(
          e instanceof Error ? e.message : "Could not load inquiries"
        );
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
      <p className="max-w-2xl text-sm leading-relaxed text-slate-600 md:text-base">
        Leads submitted through contact and property inquiry forms.
      </p>

      <div className={adminPanel}>
        {loading ? (
          <div className="space-y-3 p-6 md:p-8">
            <Skeleton className="h-6 w-48" />
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : inquiries.length === 0 ? (
          <div className="p-8 text-sm text-slate-600 md:p-10">
            No inquiries yet.
          </div>
        ) : (
          <div className={adminTableWrap}>
            <table className={`${adminTable} min-w-[980px]`}>
              <thead className={adminTheadRow}>
                <tr>
                  <th className={adminTh}>Name</th>
                  <th className={adminTh}>Phone</th>
                  <th className={adminTh}>Property</th>
                  <th className={adminTh}>Message</th>
                  <th className={adminTh}>Created</th>
                </tr>
              </thead>
              <tbody>
                {inquiries.map((q) => (
                  <tr key={q.id} className={adminTbodyRow}>
                    <td className={`${adminTd} font-semibold text-slate-900`}>
                      {q.name}
                    </td>
                    <td className={adminTd}>
                      <a
                        className="rounded-lg font-semibold text-indigo-600 outline-none hover:text-indigo-700 hover:underline focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
                        href={`tel:${q.phone}`}
                        aria-label={`Call ${q.name} at ${q.phone}`}
                      >
                        {q.phone}
                      </a>
                    </td>
                    <td className={adminTd}>{q.property?.title ?? "General"}</td>
                    <td className={adminTd}>
                      <div className="max-w-[340px] break-words text-slate-600">
                        {q.message}
                      </div>
                    </td>
                    <td className={`${adminTd} whitespace-nowrap text-slate-500`}>
                      {new Date(q.createdAt).toLocaleString()}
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
