import { getServerBaseUrl } from "@/lib/serverBaseUrl";

export type FeaturedBannerProperty = {
  id: number;
  title: string;
  location: string;
  type: string;
  price: string;
  imageUrl: string | null;
};

export async function getFeaturedBannerPropertyServer(): Promise<FeaturedBannerProperty | null> {
  try {
    const base = await getServerBaseUrl();
    const res = await fetch(
      `${base}/api/properties?sort=latest&pageSize=1&page=1`,
      { next: { revalidate: 60 } }
    );
    const data = (await res.json()) as {
      items?: Array<{
        id: number;
        title: string;
        location: string;
        type: string;
        price: string | number;
        images?: Array<{ url: string }>;
      }>;
    };
    const item = data?.items?.[0];
    if (!item) return null;
    return {
      id: item.id,
      title: item.title,
      location: item.location,
      type: item.type,
      price: String(item.price),
      imageUrl: item.images?.[0]?.url?.trim() || null,
    };
  } catch {
    return null;
  }
}
