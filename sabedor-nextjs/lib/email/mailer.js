import nodemailer from "nodemailer";
import { sanitizeHeader } from "./sanitize.js";
import { getAdminNotificationHtml } from "./templates/adminNotification.js";
import { getStudentConfirmationHtml } from "./templates/studentConfirmation.js";

// In-memory rate limiter: max 5 requests per 15 minutes per IP
const ipRequests = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 mins
const MAX_REQUESTS_PER_WINDOW = 5;

export function checkRateLimit(ip) {
  if (!ip) return true;
  const now = Date.now();
  const timestamps = ipRequests.get(ip) || [];
  
  // Filter out expired timestamps
  const recent = timestamps.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipRequests.set(ip, recent);
    return false;
  }
  
  recent.push(now);
  ipRequests.set(ip, recent);
  
  // Periodically clean up old entries to prevent memory leak
  if (ipRequests.size > 1000) {
    for (const [key, times] of ipRequests.entries()) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) {
        ipRequests.delete(key);
      }
    }
  }
  
  return true;
}

/**
 * Returns configured Nodemailer SMTP transporter
 */
export function getTransporter() {
  const host = process.env.SMTP_HOST;
  const port = parseInt(process.env.SMTP_PORT || "587", 10);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASSWORD;
  const secure = process.env.SMTP_SECURE === "true" || port === 465;

  if (!host || !user || !pass) {
    return null;
  }

  return nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

/**
 * Sends both Admin notification and Student confirmation emails
 */
export async function sendEnquiryEmails({
  name,
  email,
  mobile,
  subject,
  course,
  message,
}) {
  const transporter = getTransporter();
  const receiverEmail = process.env.RECEIVER_EMAIL || "info@sabedorsoftware.com";

  if (!transporter) {
    console.error("[SMTP ERROR] SMTP credentials are not configured in environment variables.");
    throw new Error("Email server configuration is incomplete. Please check SMTP credentials.");
  }

  const submittedAt = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "full",
    timeStyle: "medium",
  });

  const emailData = {
    name: sanitizeHeader(name),
    email: sanitizeHeader(email),
    mobile: sanitizeHeader(mobile),
    subject: sanitizeHeader(subject || course || ""),
    course: sanitizeHeader(course || subject || ""),
    message: String(message || "").trim(),
    submittedAt,
  };

  const adminHtml = getAdminNotificationHtml(emailData);
  const studentHtml = getStudentConfirmationHtml(emailData);
  const fromAddress = `"Sabedor Software" <${process.env.SMTP_USER}>`;

  const adminMailOptions = {
    from: fromAddress,
    to: receiverEmail,
    replyTo: `"${emailData.name}" <${emailData.email}>`,
    subject: `New Enquiry from ${emailData.name}: ${emailData.subject || "Course Training"}`,
    html: adminHtml,
    text: `New Enquiry Received\n\nStudent: ${emailData.name}\nEmail: ${emailData.email}\nMobile: ${emailData.mobile}\nTopic: ${emailData.subject}\nTime: ${submittedAt}\n\nMessage:\n${emailData.message}`,
  };

  const studentMailOptions = {
    from: fromAddress,
    to: emailData.email,
    replyTo: receiverEmail,
    subject: `Thank you for contacting Sabedor Software, ${emailData.name}!`,
    html: studentHtml,
    text: `Dear ${emailData.name},\n\nThank you for reaching out to Sabedor Software! We have received your enquiry regarding ${emailData.subject || "our training courses"}.\n\nOur counseling team will contact you within 24 business hours.\n\nWarm regards,\nSabedor Software India\nPhone: +91 92253 60135\nEmail: ${receiverEmail}`,
  };

  const [adminResult, studentResult] = await Promise.allSettled([
    transporter.sendMail(adminMailOptions),
    transporter.sendMail(studentMailOptions),
  ]);

  const adminSuccess = adminResult.status === "fulfilled";
  const studentSuccess = studentResult.status === "fulfilled";

  if (!adminSuccess && !studentSuccess) {
    const errReason = adminResult.reason?.message || studentResult.reason?.message;
    console.error("[SMTP ERROR] Both emails failed to deliver:", errReason);
    throw new Error("Failed to deliver email through SMTP server. Please verify your SMTP settings.");
  }

  if (!adminSuccess) {
    console.error("[SMTP WARN] Admin notification email failed:", adminResult.reason?.message);
  }
  if (!studentSuccess) {
    console.error("[SMTP WARN] Student confirmation email failed:", studentResult.reason?.message);
  }

  return { ok: true, adminSuccess, studentSuccess };
}
