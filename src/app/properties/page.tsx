import type { Metadata } from "next";
import { Suspense } from "react";
import PropertiesListingSkeleton from "@/components/property/PropertiesListingSkeleton";
import PropertiesClient from "./PropertiesClient";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Property Listings",
  description:
    "Browse premium real estate listings by location, type, and price with ProXpert.",
  keywords: [
    "real estate listings",
    "property in bhagalpur",
    "buy property",
    "ProXpert",
  ],
  alternates: {
    canonical: "/properties",
  },
  openGraph: {
    type: "website",
    url: "/properties",
    title: "Property Listings | ProXpert",
    description:
      "Browse premium real estate listings by location, type, and price with ProXpert.",
  },
};

export default function PropertiesPage() {
  return (
    <Suspense fallback={<PropertiesListingSkeleton />}>
      <PropertiesClient />
    </Suspense>
  );
}

