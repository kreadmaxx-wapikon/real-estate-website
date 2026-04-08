import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { CSRF_COOKIE_NAME, CSRF_HEADER_NAME } from "@/lib/csrf.shared";

export function generateCsrfToken() {
  return randomBytes(32).toString("hex");
}

export async function setCsrfCookie(token: string) {
  const secure = process.env.NODE_ENV === "production";
  const c = await cookies();
  // Double-submit cookie: must be readable by JS (httpOnly=false)
  c.set(CSRF_COOKIE_NAME, token, {
    httpOnly: false,
    secure,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}

export async function clearCsrfCookie() {
  const c = await cookies();
  c.delete(CSRF_COOKIE_NAME);
}

export async function requireCsrf(req: Request) {
  const c = await cookies();
  const cookieToken = c.get(CSRF_COOKIE_NAME)?.value;
  const headerToken = req.headers.get(CSRF_HEADER_NAME);

  if (!cookieToken || !headerToken) return false;
  if (cookieToken !== headerToken) return false;
  return true;
}

export function csrfErrorResponse() {
  return NextResponse.json({ error: "CSRF validation failed" }, { status: 403 });
}

