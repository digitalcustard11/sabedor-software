import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

console.log("=== Sabedor Software SMTP Connection Tester ===");

const host = process.env.SMTP_HOST;
const port = parseInt(process.env.SMTP_PORT || "587", 10);
const user = process.env.SMTP_USER;
const pass = process.env.SMTP_PASSWORD;
const secure = process.env.SMTP_SECURE === "true" || port === 465;
const receiver = process.env.RECEIVER_EMAIL || "info@sabedorsoftware.com";

console.log("Configuration detected:");
console.log(`- SMTP_HOST: ${host || "(NOT SET)"}`);
console.log(`- SMTP_PORT: ${port}`);
console.log(`- SMTP_USER: ${user || "(NOT SET)"}`);
console.log(`- SMTP_PASSWORD: ${pass ? "********" : "(NOT SET)"}`);
console.log(`- SMTP_SECURE: ${secure}`);
console.log(`- RECEIVER_EMAIL: ${receiver}`);

if (!host || !user || !pass) {
  console.error("\n❌ ERROR: Incomplete SMTP configuration. Please set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASSWORD in email-backend/.env");
  process.exit(1);
}

const transporter = nodemailer.createTransport({
  host,
  port,
  secure,
  auth: { user, pass },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
});

console.log("\nVerifying SMTP connection...");

transporter.verify((error, success) => {
  if (error) {
    console.error("❌ SMTP Verification Failed:");
    console.error(error.message);
    process.exit(1);
  } else {
    console.log("✅ SMTP Server is ready to take our messages!");
    console.log("Transporter successfully connected and authenticated.\n");

    // Check if test email requested
    if (process.argv.includes("--send-test")) {
      console.log(`Sending test email to ${receiver}...`);
      transporter.sendMail({
        from: `"Sabedor Test" <${user}>`,
        to: receiver,
        subject: "Sabedor Software SMTP Integration Test",
        text: "This is a test email from the Sabedor Software static website SMTP email integration.",
      }).then((info) => {
        console.log("✅ Test email sent successfully! Message ID:", info.messageId);
        process.exit(0);
      }).catch((err) => {
        console.error("❌ Failed to send test email:", err.message);
        process.exit(1);
      });
    } else {
      console.log("Tip: Run 'node test-smtp.js --send-test' to send an actual test email.");
      process.exit(0);
    }
  }
});
