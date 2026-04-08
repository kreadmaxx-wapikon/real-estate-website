import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  inquiryCreateSchema,
} from "@/lib/validators";
import { requireAdmin } from "@/lib/adminAuth";
import { csrfErrorResponse, requireCsrf } from "@/lib/csrf.server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = inquiryCreateSchema.parse(body);

    if (data.propertyId) {
      const property = await prisma.property.findUnique({
        where: { id: data.propertyId },
        select: { id: true },
      });
      if (!property) {
        return NextResponse.json(
          { error: "Property not found" },
          { status: 400 }
        );
      }
    }

    const created = await prisma.inquiry.create({
      data: {
        name: data.name,
        phone: data.phone,
        message: data.message,
        propertyId: data.propertyId ?? null,
      },
      select: { id: true, createdAt: true },
    });

    return NextResponse.json({ ok: true, inquiryId: created.id });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit" },
      { status: 400 }
    );
  }
}

export async function GET(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await requireCsrf(req))) return csrfErrorResponse();

  const inquiries = await prisma.inquiry.findMany({
    orderBy: { createdAt: "desc" },
    include: { property: { select: { id: true, title: true } } },
  });

  return NextResponse.json({ inquiries });
}

