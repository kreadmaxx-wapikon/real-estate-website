import type { Metadata } from "next";
import { Geist_Mono, Inter, Sora } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import SiteMain from "@/components/layout/SiteMain";
import Footer from "@/components/layout/Footer";
import ToasterProvider from "@/components/ui/ToasterProvider";
import WhatsAppFloating from "@/components/marketing/WhatsAppFloating";
import BusinessInfoProvider from "@/components/business/BusinessInfoProvider";
import { getBusinessInfoServer } from "@/lib/getBusinessInfoServer";
import { getSiteUrl } from "@/lib/seo";
import PageTransition from "@/components/motion/PageTransition";
import RouteProgressBar from "@/components/navigation/RouteProgressBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "ProXpert Real Estate",
    template: "%s | ProXpert",
  },
  description:
    "Premium real estate listings with fast inquiries. Explore featured properties and contact ProXpert.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "ProXpert",
    title: "ProXpert Real Estate",
    description:
      "Premium real estate listings with fast inquiries. Explore featured properties and contact ProXpert.",
    images: [
      {
        url: "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "ProXpert Real Estate",
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const business = await getBusinessInfoServer();

  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full overflow-x-hidden flex flex-col bg-luxury-surface font-sans text-slate-700 antialiased">
        <BusinessInfoProvider initialBusiness={business}>
          <RouteProgressBar />
          <Navbar />
          <SiteMain>
            <PageTransition>{children}</PageTransition>
          </SiteMain>
          <Footer />
          <WhatsAppFloating />
          <ToasterProvider />
        </BusinessInfoProvider>
      </body>
    </html>
  );
}
