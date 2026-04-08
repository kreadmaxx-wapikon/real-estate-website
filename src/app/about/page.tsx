import { getBusinessInfoServer } from "@/lib/getBusinessInfoServer";
import FadeIn from "@/components/motion/FadeIn";
import AboutActions from "@/components/about/AboutActions";

export const revalidate = 60;

export default async function AboutPage() {
  const business = await getBusinessInfoServer();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="luxury-glass-elevated p-6 md:p-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <FadeIn className="max-w-2xl">
            <div className="luxury-eyebrow">About</div>
            <h1 className="mt-5 luxury-heading-2">
              Premium real estate support, built for you
            </h1>
            <p className="luxury-prose mt-5">
              ProXpert helps you discover premium property listings with clear
              details, fast inquiry handling, and a smooth browsing experience.
              Whether you’re looking for a home, investment property, or land,
              we focus on quality listings and quick responses.
            </p>

            <div className="mt-8 max-w-2xl space-y-3 text-sm font-normal leading-relaxed text-slate-600">
              <div>
                <span className="font-bold text-luxury-secondary">Address:</span>{" "}
                {business.address}
              </div>
              <div>
                <span className="font-bold text-luxury-secondary">Phone:</span>{" "}
                {business.phone}
              </div>
            </div>

            <AboutActions business={business} />
          </FadeIn>

          <FadeIn className="w-full md:max-w-[420px]" delay={0.12}>
            <div className="overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-50 shadow-xl shadow-slate-900/10">
              <iframe
                title="ProXpert location"
                className="h-[320px] w-full"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  business.address
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
