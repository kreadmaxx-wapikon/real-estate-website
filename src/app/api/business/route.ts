import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { businessInfoSchema } from "@/lib/validators";
import { requireAdmin } from "@/lib/adminAuth";
import { csrfErrorResponse, requireCsrf } from "@/lib/csrf.server";

function fallbackBusinessInfo() {
  return {
    id: 1,
    name: process.env.PROXPERT_NAME ?? "ProXpert",
    phone: process.env.PROXPERT_PHONE ?? "8409700152",
    address:
      process.env.PROXPERT_ADDRESS ??
      "Ahmad khani puraini bhagalpur bihar india 812005",
    logoUrl: process.env.PROXPERT_LOGO_URL ?? null,
    updatedAt: new Date(),
  };
}

export async function GET() {
  try {
    const info = await prisma.businessInfo.findUnique({ where: { id: 1 } });
    return NextResponse.json({ business: info ?? fallbackBusinessInfo() });
  } catch {
    return NextResponse.json({ business: fallbackBusinessInfo() });
  }
}

export async function PUT(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await requireCsrf(req))) return csrfErrorResponse();

  const body = await req.json();
  const data = businessInfoSchema.parse(body);

  try {
    const updated = await prisma.businessInfo.upsert({
      where: { id: 1 },
      create: {
        id: 1,
        ...data,
      },
      update: data,
    });

    return NextResponse.json({ ok: true, business: updated });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update" },
      { status: 400 }
    );
  }
}

