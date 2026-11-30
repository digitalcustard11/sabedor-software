import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";
import { rateLimit } from "express-rate-limit";
import {
  escapeHtml,
  sanitizeHeader,
  isValidEmail,
  isValidMobile,
} from "./utils/sanitize.js";
import { getAdminNotificationHtml } from "./templates/adminNotification.js";
import { getStudentConfirmationHtml } from "./templates/studentConfirmation.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Trust reverse proxies (important for Hostinger / cPanel / Nginx / PM2 deployments)
app.set("trust proxy", 1);

// Allowed origins configuration
const allowedOrigins = (process.env.ALLOWED_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. mobile apps, curl, or same-origin server-to-server)
      if (!origin) return callback(null, true);
      if (allowedOrigins.length === 0 || allowedOrigins.includes("*") || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS policy violation: origin not allowed"), false);
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Accept"],
  })
);

// Body parser with 50kb payload limit to prevent large payload attacks
app.use(express.json({ limit: "50kb" }));

// Rate limiting: max 5 requests per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    ok: false,
    error: "Too many enquiries sent from this IP. Please try again after 15 minutes or call us directly.",
  },
});

/**
 * Creates and returns configured Nodemailer SMTP transporter
 */
function getTransporter() {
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
 * Health check endpoint
 */
app.get("/api/health", (req, res) => {
  const isSmtpConfigured = Boolean(
    process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD
  );
  res.json({
    ok: true,
    service: "Sabedor Software Email Service",
    status: "healthy",
    smtpConfigured: isSmtpConfigured,
    timestamp: new Date().toISOString(),
  });
});

/**
 * Main Contact / Enquiry Endpoint
 */
app.post("/api/contact", contactLimiter, async (req, res) => {
  try {
    const { website, name, email, mobile, subject, course, message } = req.body || {};

    // 1. Spam Honeypot Check: if 'website' field is populated, silently drop without sending
    if (website) {
      console.warn("[SPAM BOT DETECTED] Honeypot field filled. Suppressing response.");
      return res.json({ ok: true, message: "Enquiry submitted successfully." });
    }

    // 2. Validate required inputs
    const trimmedName = String(name || "").trim();
    const trimmedEmail = String(email || "").trim();
    const trimmedMobile = String(mobile || "").trim();
    const trimmedSubject = String(subject || course || "").trim();
    const trimmedMessage = String(message || "").trim();

    if (!trimmedName || trimmedName.length < 2 || trimmedName.length > 100) {
      return res.status(400).json({
        ok: false,
        error: "Please provide your full name (2 to 100 characters).",
      });
    }

    if (!isValidEmail(trimmedEmail)) {
      return res.status(400).json({
        ok: false,
        error: "Please provide a valid email address.",
      });
    }

    if (!isValidMobile(trimmedMobile)) {
      return res.status(400).json({
        ok: false,
        error: "Please provide a valid mobile number (8 to 15 digits).",
      });
    }

    if (!trimmedMessage || trimmedMessage.length < 2 || trimmedMessage.length > 3000) {
      return res.status(400).json({
        ok: false,
        error: "Please enter your message or query (up to 3000 characters).",
      });
    }

    // 3. Check SMTP Transporter configuration
    const transporter = getTransporter();
    const receiverEmail = process.env.RECEIVER_EMAIL || "info@sabedorsoftware.com";

    if (!transporter) {
      console.error("[SMTP ERROR] SMTP credentials are not fully configured in environment variables.");
      return res.status(503).json({
        ok: false,
        error: "Email server configuration is incomplete. Please check SMTP credentials.",
      });
    }

    const submittedAt = new Date().toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium",
    });

    const emailData = {
      name: sanitizeHeader(trimmedName),
      email: sanitizeHeader(trimmedEmail),
      mobile: sanitizeHeader(trimmedMobile),
      subject: sanitizeHeader(trimmedSubject),
      course: sanitizeHeader(trimmedSubject),
      message: trimmedMessage,
      submittedAt,
    };

    // 4. Generate HTML Templates
    const adminHtml = getAdminNotificationHtml(emailData);
    const studentHtml = getStudentConfirmationHtml(emailData);

    const fromAddress = `"Sabedor Software" <${process.env.SMTP_USER}>`;

    // 5. Send both emails: Admin Notification + Student Confirmation
    const adminMailOptions = {
      from: fromAddress,
      to: receiverEmail,
      replyTo: `"${emailData.name}" <${emailData.email}>`,
      subject: `New Enquiry from ${emailData.name}: ${emailData.subject || "Course Training"}`,
      html: adminHtml,
      text: `New Enquiry Received\n\nStudent: ${emailData.name}\nEmail: ${emailData.email}\nMobile: ${emailData.mobile}\nTopic: ${emailData.subject}\nTime: ${submittedAt}\n\nMessage:\n${trimmedMessage}`,
    };

    const studentMailOptions = {
      from: fromAddress,
      to: emailData.email,
      replyTo: receiverEmail,
      subject: `Thank you for contacting Sabedor Software, ${emailData.name}!`,
      html: studentHtml,
      text: `Dear ${emailData.name},\n\nThank you for reaching out to Sabedor Software! We have received your enquiry regarding ${emailData.subject || "our training courses"}.\n\nOur counseling team will contact you within 24 business hours.\n\nWarm regards,\nSabedor Software India\nPhone: +91 92253 60135\nEmail: ${receiverEmail}`,
    };

    // Execute concurrently
    const [adminResult, studentResult] = await Promise.allSettled([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(studentMailOptions),
    ]);

    let adminSuccess = adminResult.status === "fulfilled";
    let studentSuccess = studentResult.status === "fulfilled";

    if (!adminSuccess && !studentSuccess) {
      const errReason = adminResult.reason?.message || studentResult.reason?.message;
      console.error("[SMTP ERROR] Both emails failed to deliver:", errReason);
      return res.status(502).json({
        ok: false,
        error: "Failed to deliver email through SMTP server. Please verify your SMTP settings.",
      });
    }

    if (!adminSuccess) {
      console.error("[SMTP WARN] Admin notification email failed:", adminResult.reason?.message);
    }
    if (!studentSuccess) {
      console.error("[SMTP WARN] Student confirmation email failed:", studentResult.reason?.message);
    }

    return res.json({
      ok: true,
      message: "Thank you! Your enquiry has been received successfully. We will contact you soon.",
    });
  } catch (err) {
    console.error("[SERVER ERROR] Unexpected error in /api/contact:", err.message);
    return res.status(500).json({
      ok: false,
      error: "An unexpected error occurred while sending your message. Please try again.",
    });
  }
});

// Start Express server
app.listen(PORT, () => {
  console.log(`Sabedor Email Backend is running on port ${PORT}`);
  console.log(`Allowed Origins: ${allowedOrigins.join(", ") || "*"}`);
});

export default app;
