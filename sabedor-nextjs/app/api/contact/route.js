import { NextResponse } from "next/server";
import { isValidEmail, isValidMobile } from "@/lib/email/sanitize";
import { checkRateLimit, sendEnquiryEmails } from "@/lib/email/mailer";

// CORS headers helper
function getCorsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
    "Access-Control-Allow-Headers": "Content-Type, Accept",
  };
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: getCorsHeaders(),
  });
}

export async function GET() {
  const isConfigured = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD
  );
  return NextResponse.json(
    {
      ok: true,
      service: "Sabedor Software Unified Contact API",
      status: "operational",
      smtpConfigured: isConfigured,
    },
    { headers: getCorsHeaders() }
  );
}

export async function POST(req) {
  try {
    // 1. Rate Limiting by IP
    const forwarded = req.headers.get("x-forwarded-for");
    const ip = forwarded ? forwarded.split(",")[0].trim() : req.headers.get("x-real-ip") || "unknown";
    
    if (!checkRateLimit(ip)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many enquiries sent from this network. Please try again in 15 minutes or call us directly at +91 92253 60135.",
        },
        { status: 429, headers: getCorsHeaders() }
      );
    }

    const body = await req.json().catch(() => ({}));
    const { website, name, email, mobile, subject, course, message } = body;

    // 2. Spam Honeypot Check
    if (website) {
      console.warn("[SPAM BOT DETECTED] Honeypot field filled. Suppressing response.");
      return NextResponse.json(
        { ok: true, message: "Enquiry submitted successfully." },
        { headers: getCorsHeaders() }
      );
    }

    // 3. Validation
    const trimmedName = String(name || "").trim();
    const trimmedEmail = String(email || "").trim();
    const trimmedMobile = String(mobile || "").trim();
    const trimmedSubject = String(subject || course || "").trim();
    const trimmedMessage = String(message || "").trim();

    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 100) {
      return NextResponse.json(
        { ok: false, error: "Please provide your full name (2 to 100 characters)." },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    if (!isValidEmail(trimmedEmail)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid email address." },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    if (!isValidMobile(trimmedMobile)) {
      return NextResponse.json(
        { ok: false, error: "Please provide a valid mobile number (8 to 15 digits)." },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    if (!trimmedMessage || trimmedMessage.length < 2 || trimmedMessage.length > 3000) {
      return NextResponse.json(
        { ok: false, error: "Please enter your message or query (up to 3000 characters)." },
        { status: 400, headers: getCorsHeaders() }
      );
    }

    // 4. Send emails via Nodemailer
    await sendEnquiryEmails({
      name: trimmedName,
      email: trimmedEmail,
      mobile: trimmedMobile,
      subject: trimmedSubject,
      course: trimmedSubject,
      message: trimmedMessage,
    });

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you! Your enquiry has been received successfully. We will contact you soon.",
      },
      { headers: getCorsHeaders() }
    );
  } catch (err) {
    console.error("[API ERROR] Error in /api/contact:", err.message);
    const statusCode = err.message.includes("configuration") ? 503 : 500;
    return NextResponse.json(
      {
        ok: false,
        error: err.message || "An unexpected error occurred while sending your message. Please try again.",
      },
      { status: statusCode, headers: getCorsHeaders() }
    );
  }
}
