"use client";

import { useEffect, useRef, useState } from "react";
import type { BusinessInfo } from "@/lib/businessDefaults";
import { DEFAULT_BUSINESS } from "@/lib/businessDefaults";
import { useBusinessContext } from "@/components/business/BusinessInfoProvider";

type State = {
  business: BusinessInfo;
  loading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
};

let cached: { value: BusinessInfo; fetchedAt: number } | null = null;
const TTL_MS = 60_000;

function normalizeBusiness(input: unknown): BusinessInfo {
  const b = (input ?? {}) as Record<string, unknown>;
  return {
    id: Number(b.id ?? 1) || 1,
    name:
      typeof b.name === "string" && b.name.trim()
        ? b.name.trim()
        : DEFAULT_BUSINESS.name,
    phone:
      typeof b.phone === "string" && b.phone.trim()
        ? b.phone.trim()
        : DEFAULT_BUSINESS.phone,
    address:
      typeof b.address === "string" && b.address.trim()
        ? b.address.trim()
        : DEFAULT_BUSINESS.address,
    logoUrl:
      typeof b.logoUrl === "string" && b.logoUrl.trim()
        ? b.logoUrl.trim()
        : null,
    updatedAt:
      typeof b.updatedAt === "string" || b.updatedAt instanceof Date
        ? b.updatedAt
        : undefined,
  };
}

export function useBusinessInfo(): State {
  const { business: ctxBusiness, setBusiness: setCtxBusiness } =
    useBusinessContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(true);

  async function refresh() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/business", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error ?? "Failed to load business info");

      const next = normalizeBusiness(data?.business);
      cached = { value: next, fetchedAt: Date.now() };
      if (!mounted.current) return;
      setCtxBusiness(next);
    } catch (e) {
      if (!mounted.current) return;
      setError(e instanceof Error ? e.message : "Failed to load business info");
    } finally {
      if (mounted.current) setLoading(false);
    }
  }

  useEffect(() => {
    mounted.current = true;
    const now = Date.now();
    const isFresh = cached && now - cached.fetchedAt < TTL_MS;

    if (isFresh) {
      setCtxBusiness(cached!.value);
      // Still refresh in background so admin updates reflect quickly.
      void refresh();
    } else {
      // If we already have context business (from server), show it immediately and refresh.
      void refresh();
    }

    return () => {
      mounted.current = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return {
    business: ctxBusiness ?? (cached?.value ?? DEFAULT_BUSINESS),
    loading,
    error,
    refresh,
  };
}

