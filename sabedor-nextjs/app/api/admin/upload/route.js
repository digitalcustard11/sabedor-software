import { NextResponse } from "next/server";
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file || typeof file === "string") {
      return NextResponse.json({ ok: false, error: "No file was uploaded." }, { status: 400 });
    }

    // Validate mime type
    const mime = file.type || "";
    if (!mime.startsWith("image/")) {
      return NextResponse.json(
        { ok: false, error: "Only image files (JPEG, PNG, WebP, GIF, SVG) are allowed." },
        { status: 400 }
      );
    }

    // Limit to 10MB
    const MAX_SIZE = 10 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ ok: false, error: "File exceeds 10MB limit." }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Sanitize filename and create unique timestamp prefix
    const safeName = (file.name || "image.jpg")
      .toLowerCase()
      .replace(/[^a-z0-9.-]/g, "-")
      .replace(/-+/g, "-");
    const uniqueFileName = `${Date.now()}-${safeName}`;

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await mkdir(uploadsDir, { recursive: true });

    const destination = path.join(uploadsDir, uniqueFileName);
    await writeFile(destination, buffer);

    return NextResponse.json({
      ok: true,
      src: `/uploads/${uniqueFileName}`,
      filename: uniqueFileName,
      size: file.size,
    });
  } catch (err) {
    console.error("POST /api/admin/upload error:", err);
    return NextResponse.json({ ok: false, error: "Failed to upload image: " + err.message }, { status: 500 });
  }
}
