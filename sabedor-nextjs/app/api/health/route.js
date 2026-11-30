import { NextResponse } from "next/server";

export async function GET() {
  const isSmtpConfigured = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD
  );
  return NextResponse.json({
    ok: true,
    service: "Sabedor Software Unified Service",
    status: "healthy",
    smtpConfigured: isSmtpConfigured,
    timestamp: new Date().toISOString(),
  });
}
