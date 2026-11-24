import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Contact } from "@/lib/models";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req) {
  try {
    const b = await req.json();
    if (b.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this
    const name = String(b.name || "").trim();
    const email = String(b.email || "").trim();
    const subject = String(b.subject || "").trim();
    const message = String(b.message || "").trim();
    if (!name || !emailRe.test(email) || !message) {
      return NextResponse.json({ ok: false, error: "Enter your name, a valid email and a message." }, { status: 400 });
    }
    await connectDB();
    await Contact.create({ name, email, subject, message });
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ ok: false, error: "Could not send your message. Please try again." }, { status: 500 });
  }
}
