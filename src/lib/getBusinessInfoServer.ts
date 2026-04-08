import { DEFAULT_BUSINESS, type BusinessInfo } from "@/lib/businessDefaults";
import { getServerBaseUrl } from "@/lib/serverBaseUrl";

export async function getBusinessInfoServer(): Promise<BusinessInfo> {
  try {
    const base = await getServerBaseUrl();
    const res = await fetch(`${base}/api/business`, {
      next: { revalidate: 60 },
    });
    const data = await res.json();
    if (!res.ok) return DEFAULT_BUSINESS;
    const b = data?.business ?? {};
    return {
      id: Number(b.id ?? 1) || 1,
      name: typeof b.name === "string" && b.name.trim() ? b.name.trim() : DEFAULT_BUSINESS.name,
      phone:
        typeof b.phone === "string" && b.phone.trim()
          ? b.phone.trim()
          : DEFAULT_BUSINESS.phone,
      address:
        typeof b.address === "string" && b.address.trim()
          ? b.address.trim()
          : DEFAULT_BUSINESS.address,
      logoUrl: typeof b.logoUrl === "string" && b.logoUrl.trim() ? b.logoUrl.trim() : null,
      updatedAt: b.updatedAt,
    };
  } catch {
    return DEFAULT_BUSINESS;
  }
}

