import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/adminAuth";
import { csrfErrorResponse, requireCsrf } from "@/lib/csrf.server";

export async function GET(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await requireCsrf(req))) return csrfErrorResponse();

  const [totalProperties, totalInquiries] = await Promise.all([
    prisma.property.count(),
    prisma.inquiry.count(),
  ]);

  return NextResponse.json({
    totalProperties,
    totalInquiries,
  });
}

