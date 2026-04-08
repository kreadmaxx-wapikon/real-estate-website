"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { BusinessInfo } from "@/lib/businessDefaults";
import { DEFAULT_BUSINESS } from "@/lib/businessDefaults";

type BusinessContextValue = {
  business: BusinessInfo;
  setBusiness: (b: BusinessInfo) => void;
};

const BusinessInfoContext = createContext<BusinessContextValue | null>(null);

export default function BusinessInfoProvider({
  initialBusiness,
  children,
}: {
  initialBusiness?: BusinessInfo | null;
  children: React.ReactNode;
}) {
  const [business, setBusiness] = useState<BusinessInfo>(
    initialBusiness ?? DEFAULT_BUSINESS
  );

  const value = useMemo(
    () => ({ business, setBusiness }),
    [business]
  );

  return (
    <BusinessInfoContext.Provider value={value}>
      {children}
    </BusinessInfoContext.Provider>
  );
}

export function useBusinessContext() {
  const ctx = useContext(BusinessInfoContext);
  if (!ctx) {
    return {
      business: DEFAULT_BUSINESS,
      setBusiness: () => {},
    } satisfies BusinessContextValue;
  }
  return ctx;
}

