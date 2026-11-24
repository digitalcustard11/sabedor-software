import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Contact, DemoRequest } from "@/lib/models";

export async function GET() {
  try {
    await connectDB();
    const [demos, contacts] = await Promise.all([
      DemoRequest.find().sort({ createdAt: -1 }).limit(200).lean(),
      Contact.find().sort({ createdAt: -1 }).limit(200).lean(),
    ]);
    return NextResponse.json({ ok: true, demos, contacts });
  } catch (err) {
    console.error("GET /api/admin/enquiries error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    let type = searchParams.get("type");
    let id = searchParams.get("id");

    if (!type || !id) {
      try {
        const body = await req.json();
        type = type || body?.type;
        id = id || body?.id;
      } catch (e) {}
    }

    if (!type || !id) {
      return NextResponse.json({ ok: false, error: "Both type ('demo' | 'contact') and id are required." }, { status: 400 });
    }

    if (type === "demo") {
      await DemoRequest.findByIdAndDelete(id);
    } else if (type === "contact") {
      await Contact.findByIdAndDelete(id);
    } else {
      return NextResponse.json({ ok: false, error: "Invalid type. Must be 'demo' or 'contact'." }, { status: 400 });
    }

    return NextResponse.json({ ok: true, message: "Enquiry deleted successfully." });
  } catch (err) {
    console.error("DELETE /api/admin/enquiries error:", err);
    return NextResponse.json({ ok: false, error: err.message }, { status: 500 });
  }
}
