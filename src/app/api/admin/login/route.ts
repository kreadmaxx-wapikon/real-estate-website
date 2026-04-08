import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { adminLoginSchema } from "@/lib/validators";
import { signAdminJwt, setAdminTokenCookie } from "@/lib/adminAuth";
import { generateCsrfToken, setCsrfCookie } from "@/lib/csrf.server";
import { getClientIp, rateLimit } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  const rl = rateLimit({
    key: `admin_login:${ip}`,
    limit: 5,
    windowMs: 60_000,
  });
  if (!rl.ok) {
    return NextResponse.json(
      { error: "Too many login attempts. Please try again later." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const { username, password } = adminLoginSchema.parse(body);

    const admin = await prisma.adminUser.findUnique({
      where: { username },
    });
    if (!admin) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const ok = await bcrypt.compare(password, admin.password);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = signAdminJwt({ sub: admin.id, username: admin.username });
    await setAdminTokenCookie(token);

    const csrf = generateCsrfToken();
    await setCsrfCookie(csrf);

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Login failed" },
      { status: 400 }
    );
  }
}

