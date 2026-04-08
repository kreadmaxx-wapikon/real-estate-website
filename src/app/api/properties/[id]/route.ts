import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { propertyUpdateSchema } from "@/lib/validators";
import { requireAdmin } from "@/lib/adminAuth";
import { csrfErrorResponse, requireCsrf } from "@/lib/csrf.server";

function serializeProperty(p: Record<string, unknown> & { price: unknown }) {
  const maybePricelike = p.price as { toString?: () => string } | null | undefined;
  return {
    ...p,
    price: maybePricelike?.toString?.() ?? p.price,
  };
}

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id: idParam } = await context.params;
  const id = Number(idParam);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid property id" }, { status: 400 });
  }

  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: { orderBy: { id: "asc" } } },
  });

  if (!property) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ property: serializeProperty(property) });
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await requireCsrf(req))) return csrfErrorResponse();

  const { id: idParam } = await context.params;
  const id = Number(idParam);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid property id" }, { status: 400 });
  }

  try {
    const body = await req.json();
    const data = propertyUpdateSchema.parse(body);

    const exists = await prisma.property.findUnique({ where: { id } });
    if (!exists) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }

    await prisma.$transaction(async (tx) => {
      if (data.imageUrls !== undefined) {
        await tx.propertyImage.deleteMany({ where: { propertyId: id } });
        await tx.propertyImage.createMany({
          data: data.imageUrls.map((url) => ({ url, propertyId: id })),
        });
      }

      await tx.property.update({
        where: { id },
        data: {
          ...(data.title !== undefined ? { title: data.title } : {}),
          ...(data.description !== undefined
            ? { description: data.description }
            : {}),
          ...(data.price !== undefined ? { price: new Prisma.Decimal(data.price) } : {}),
          ...(data.location !== undefined ? { location: data.location } : {}),
          ...(data.type !== undefined ? { type: data.type } : {}),
          ...(data.amenities !== undefined ? { amenities: data.amenities } : {}),
        },
      });
    });

    const updated = await prisma.property.findUnique({
      where: { id },
      include: { images: { orderBy: { id: "asc" } } },
    });

    return NextResponse.json({
      ok: true,
      property: updated ? serializeProperty(updated) : null,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update" },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await requireCsrf(req))) return csrfErrorResponse();

  const { id: idParam } = await context.params;
  const id = Number(idParam);
  if (!Number.isFinite(id)) {
    return NextResponse.json({ error: "Invalid property id" }, { status: 400 });
  }

  await prisma.property.delete({ where: { id } });

  return NextResponse.json({ ok: true });
}

