import FeaturedProperties from "@/components/home/FeaturedProperties";
import FeaturedPropertyBanner from "@/components/home/FeaturedPropertyBanner";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ConversionCTASection from "@/components/home/ConversionCTASection";
import StatsSection from "@/components/home/StatsSection";
import { getBusinessInfoServer } from "@/lib/getBusinessInfoServer";
import { getFeaturedBannerPropertyServer } from "@/lib/getFeaturedBannerPropertyServer";

export const revalidate = 60;

export default async function Home() {
  const [business, bannerProperty] = await Promise.all([
    getBusinessInfoServer(),
    getFeaturedBannerPropertyServer(),
  ]);
  return (
    <div>
      <HeroSection business={business} />

      <div id="discover-more">
        <StatsSection />
      </div>

      <FeaturedPropertyBanner
        property={bannerProperty}
        businessName={business.name}
      />

      <FeaturedProperties />

      <FeaturesSection />

      <TestimonialsSection />

      <ConversionCTASection business={business} />
    </div>
  );
}
