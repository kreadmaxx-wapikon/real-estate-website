import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import {
  propertiesQuerySchema,
  propertyCreateSchema,
} from "@/lib/validators";
import { requireAdmin } from "@/lib/adminAuth";
import { csrfErrorResponse, requireCsrf } from "@/lib/csrf.server";

function serializeProperty(
  p: Record<string, unknown> & { price: unknown }
) {
  const maybePricelike = p.price as { toString?: () => string } | null | undefined;
  return {
    ...p,
    price: maybePricelike?.toString?.() ?? p.price,
  };
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const query = propertiesQuerySchema.parse({
    location: url.searchParams.get("location") ?? undefined,
    minPrice: url.searchParams.get("minPrice") ?? undefined,
    maxPrice: url.searchParams.get("maxPrice") ?? undefined,
    type: url.searchParams.get("type") ?? undefined,
    sort: url.searchParams.get("sort") ?? undefined,
    page: url.searchParams.get("page") ?? undefined,
    pageSize: url.searchParams.get("pageSize") ?? undefined,
  });

  const where: Prisma.PropertyWhereInput = {};
  if (query.location) {
    where.location = { contains: query.location };
  }
  if (query.type) {
    where.type = { equals: query.type };
  }
  if (query.minPrice || query.maxPrice) {
    where.price = {};
    if (query.minPrice) where.price.gte = new Prisma.Decimal(query.minPrice);
    if (query.maxPrice) where.price.lte = new Prisma.Decimal(query.maxPrice);
  }

  const orderBy =
    query.sort === "latest"
      ? { createdAt: "desc" as const }
      : query.sort === "price_asc"
      ? { price: "asc" as const }
      : { price: "desc" as const };

  const skip = (query.page - 1) * query.pageSize;
  const [totalCount, properties] = await Promise.all([
    prisma.property.count({ where }),
    prisma.property.findMany({
      where,
      take: query.pageSize,
      skip,
      orderBy,
      include: {
        images: {
          take: 1,
          orderBy: { id: "asc" },
        },
      },
    }),
  ]);

  return NextResponse.json({
    items: properties.map(serializeProperty),
    page: query.page,
    pageSize: query.pageSize,
    total: totalCount,
  });
}

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await requireCsrf(req))) return csrfErrorResponse();

  try {
    const body = await req.json();
    const data = propertyCreateSchema.parse(body);

    const created = await prisma.property.create({
      data: {
        title: data.title,
        description: data.description,
        price: new Prisma.Decimal(data.price),
        location: data.location,
        type: data.type,
        amenities: data.amenities,
        images: {
          create: data.imageUrls.map((url) => ({ url })),
        },
      },
      include: {
        images: true,
      },
    });

    return NextResponse.json({ ok: true, property: serializeProperty(created) });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create property" },
      { status: 400 }
    );
  }
}

