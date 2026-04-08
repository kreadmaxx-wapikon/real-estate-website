import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { uploadImage } from "@/lib/uploadImage";
import { csrfErrorResponse, requireCsrf } from "@/lib/csrf.server";

export async function POST(req: Request) {
  const admin = await requireAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!(await requireCsrf(req))) return csrfErrorResponse();

  const formData = await req.formData();
  const files = formData.getAll("file");
  if (!files || files.length === 0) {
    return NextResponse.json(
      { error: "Missing image file(s). Use form field name `file`." },
      { status: 400 }
    );
  }

  const typedFiles = files.filter((f) => f instanceof File) as File[];
  if (typedFiles.length === 0) {
    return NextResponse.json(
      { error: "Invalid file payload." },
      { status: 400 }
    );
  }

  // Basic upload validation
  for (const f of typedFiles) {
    if (!f.type?.startsWith("image/")) {
      return NextResponse.json({ error: "Only image uploads are allowed." }, { status: 400 });
    }
    if (typeof f.size === "number" && f.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: "Max file size is 5MB." }, { status: 400 });
    }
  }

  const urls = await Promise.all(typedFiles.map((f) => uploadImage(f)));

  return NextResponse.json({
    ok: true,
    urls: urls.map((u) => u.url),
  });
}

