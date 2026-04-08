import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";

const COOKIE_NAME = "admin_session";

function getJwtSecret() {
  const secret = process.env.ADMIN_JWT_SECRET || process.env.JWT_SECRET;
  if (!secret) {
    throw new Error(
      "Missing ADMIN_JWT_SECRET (or JWT_SECRET) in environment variables."
    );
  }
  return secret;
}

export type AdminJwtPayload = {
  sub: number; // AdminUser.id
  username: string;
};

export function signAdminJwt(payload: AdminJwtPayload) {
  const secret = getJwtSecret();
  return jwt.sign(payload, secret, { expiresIn: "7d" });
}

export function verifyAdminJwt(token: string): AdminJwtPayload | null {
  const secret = getJwtSecret();
  try {
    const decoded = jwt.verify(token, secret) as unknown as AdminJwtPayload;
    if (
      typeof decoded?.sub !== "number" ||
      typeof decoded?.username !== "string"
    ) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export function getAdminTokenFromCookies() {
  // In Next.js 16, `cookies()` is typed as async.
  return cookies().then((c) => c.get(COOKIE_NAME)?.value);
}

export function setAdminTokenCookie(token: string) {
  const secure = process.env.NODE_ENV === "production";
  return cookies().then((c) => {
    c.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
  });
}

export function clearAdminTokenCookie() {
  return cookies().then((c) => c.delete(COOKIE_NAME));
}

export async function requireAdmin() {
  const token = await getAdminTokenFromCookies();
  if (!token) return null;

  const payload = verifyAdminJwt(token);
  if (!payload) return null;

  const admin = await prisma.adminUser.findUnique({
    where: { id: payload.sub },
    select: { id: true, username: true },
  });
  if (!admin) return null;

  return admin;
}

