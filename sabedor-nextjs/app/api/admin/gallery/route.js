import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { GalleryImage } from "@/lib/models";
import { unlink } from "node:fs/promises";
import path from "node:path";

export async function GET(req) {
  try {
    await connectDB();
    const images = await GalleryImage.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ ok: true, images });
  } catch (err) {
    console.error("GET /api/admin/gallery error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await connectDB();
    const body = await req.json();
    const src = String(body.src || "").trim();
    const alt = String(body.alt || "Sabedor Software India").trim();
    const title = String(body.title || "").trim();
    let order = Number(body.order);

    if (!src) {
      return NextResponse.json({ ok: false, error: "Image source or URL is required." }, { status: 400 });
    }

    if (isNaN(order) || order === 0) {
      const highest = await GalleryImage.findOne().sort({ order: -1 }).lean();
      order = highest && typeof highest.order === "number" ? highest.order + 1 : 1;
    }

    const image = await GalleryImage.create({ src, alt, title, order });
    return NextResponse.json({ ok: true, image });
  } catch (err) {
    console.error("POST /api/admin/gallery error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    await connectDB();
    const body = await req.json();
    const { id, src, alt, title, order } = body;

    if (!id) {
      return NextResponse.json({ ok: false, error: "Image ID is required." }, { status: 400 });
    }

    const updateData = {};
    if (src !== undefined) updateData.src = String(src).trim();
    if (alt !== undefined) updateData.alt = String(alt).trim();
    if (title !== undefined) updateData.title = String(title).trim();
    if (order !== undefined) updateData.order = Number(order) || 0;

    const updated = await GalleryImage.findByIdAndUpdate(id, updateData, { new: true });
    if (!updated) {
      return NextResponse.json({ ok: false, error: "Image not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, image: updated });
  } catch (err) {
    console.error("PUT /api/admin/gallery error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    let id = searchParams.get("id");

    if (!id) {
      try {
        const body = await req.json();
        id = body?.id;
      } catch (e) {}
    }

    if (!id) {
      return NextResponse.json({ ok: false, error: "Image ID is required." }, { status: 400 });
    }

    const image = await GalleryImage.findByIdAndDelete(id);
    if (!image) {
      return NextResponse.json({ ok: false, error: "Image not found." }, { status: 404 });
    }

    // If image was uploaded into /uploads/, remove the file from disk if it exists
    if (image.src && image.src.startsWith("/uploads/")) {
      try {
        const filename = image.src.replace("/uploads/", "");
        const filePath = path.join(process.cwd(), "public", "uploads", filename);
        await unlink(filePath);
      } catch (err) {
        // Silently continue if file was already deleted or not found
      }
    }

    return NextResponse.json({ ok: true, message: "Image deleted successfully." });
  } catch (err) {
    console.error("DELETE /api/admin/gallery error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
