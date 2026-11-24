import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { DemoRequest } from "@/lib/models";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  try {
    const b = await req.json();
    if (b.website) return NextResponse.json({ ok: true });
    const name = String(b.name || "").trim();
    const email = String(b.email || "").trim();
    const mobile = String(b.mobile || "").trim();
    if (!name || !emailRe.test(email) || !/^[0-9+\-\s]{8,20}$/.test(mobile)) {
      return NextResponse.json({ ok: false, error: "Enter your name, a valid email and a mobile number." }, { status: 400 });
    }
    await connectDB();
    await DemoRequest.create({
      name, email, mobile,
      subject: String(b.subject || "").trim(),
      preferredTime: String(b.preferredTime || "").trim(),
    });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Could not book your demo. Please try again." }, { status: 500 });
  }
}
