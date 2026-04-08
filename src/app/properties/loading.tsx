import PropertiesListingSkeleton from "@/components/property/PropertiesListingSkeleton";

/** Instant shell when navigating to /properties (before client / Suspense). */
export default function PropertiesLoading() {
  return <PropertiesListingSkeleton />;
}
