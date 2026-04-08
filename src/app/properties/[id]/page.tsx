import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import PropertyDetailsClient from "./PropertyDetailsClient";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id: idParam } = await params;
  const id = Number(idParam);
  if (!Number.isFinite(id)) {
    return {
      title: "Property Details",
      description: "Explore property details, amenities, and inquiry options.",
      alternates: { canonical: "/properties" },
    };
  }

  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: { take: 1, orderBy: { id: "asc" } } },
  });

  if (!property) {
    return {
      title: "Property Not Found",
      description: "The requested property listing is not available.",
      alternates: { canonical: "/properties" },
    };
  }

  const image = property.images?.[0]?.url;
  const description = property.description.slice(0, 160);

  return {
    title: property.title,
    description,
    alternates: {
      canonical: `/properties/${property.id}`,
    },
    openGraph: {
      type: "article",
      url: `/properties/${property.id}`,
      title: property.title,
      description,
      images: image
        ? [
            {
              url: image,
              alt: property.title,
            },
          ]
        : undefined,
    },
  };
}

export default async function PropertyDetailsPage({ params }: PageProps) {
  const { id } = await params;
  return <PropertyDetailsClient id={id} />;
}

