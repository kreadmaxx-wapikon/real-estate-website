import { NextResponse } from "next/server";
import { clearAdminTokenCookie } from "@/lib/adminAuth";
import { clearCsrfCookie } from "@/lib/csrf.server";

export async function POST() {
  await clearAdminTokenCookie();
  await clearCsrfCookie();
  return NextResponse.json({ ok: true });
}

