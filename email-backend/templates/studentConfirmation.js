import { escapeHtml } from "../utils/sanitize.js";

/**
 * Generates responsive HTML email for Student Confirmation
 */
export function getStudentConfirmationHtml({
  name,
  email,
  mobile,
  subject,
  course,
  message,
  submittedAt,
}) {
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMobile = escapeHtml(mobile);
  const safeCourseOrSubject = escapeHtml(course || subject || "General Training Enquiry");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
  const safeDate = escapeHtml(submittedAt || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }));

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You for Contacting Sabedor Software</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      background-color: #f1f5f9;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      table-layout: fixed;
      background-color: #f1f5f9;
      padding: 30px 10px;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.06);
      border: 1px solid #e2e8f0;
    }
    .header {
      background: linear-gradient(135deg, #047857 0%, #1e3a8a 100%);
      padding: 35px 30px;
      text-align: center;
    }
    .brand-logo-text {
      color: #ffffff;
      font-size: 24px;
      font-weight: 800;
      letter-spacing: -0.5px;
      margin: 0;
      text-transform: uppercase;
    }
    .brand-sub {
      color: #d1fae5;
      font-size: 13px;
      margin: 6px 0 0 0;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
    .hero-banner {
      background-color: #ecfdf5;
      border-bottom: 2px solid #a7f3d0;
      padding: 24px 30px;
      text-align: center;
    }
    .thank-you-title {
      color: #065f46;
      font-size: 22px;
      font-weight: 800;
      margin: 0 0 6px 0;
    }
    .thank-you-sub {
      color: #047857;
      font-size: 14px;
      margin: 0;
    }
    .content {
      padding: 30px;
    }
    .greeting {
      font-size: 16px;
      font-weight: 700;
      color: #0f172a;
      margin: 0 0 14px 0;
    }
    .intro-p {
      font-size: 14px;
      line-height: 1.6;
      color: #334155;
      margin: 0 0 16px 0;
    }
    .summary-card {
      background-color: #f8fafc;
      border-radius: 8px;
      border: 1px solid #e2e8f0;
      padding: 18px 20px;
      margin: 20px 0;
    }
    .summary-title {
      font-size: 14px;
      font-weight: 700;
      color: #1e3a8a;
      margin: 0 0 12px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .summary-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 13px;
    }
    .summary-table td {
      padding: 6px 0;
      vertical-align: top;
    }
    .summary-table .label {
      width: 32%;
      color: #64748b;
      font-weight: 600;
    }
    .summary-table .val {
      color: #0f172a;
      font-weight: 500;
    }
    .highlight-box {
      background: linear-gradient(135deg, #fef9c3 0%, #fef08a 100%);
      border-left: 4px solid #ca8a04;
      padding: 16px;
      border-radius: 6px;
      margin: 24px 0;
    }
    .highlight-box h4 {
      color: #854d0e;
      margin: 0 0 6px 0;
      font-size: 14px;
    }
    .highlight-box p {
      color: #713f12;
      font-size: 13px;
      line-height: 1.5;
      margin: 0;
    }
    .contacts-section {
      background-color: #f8fafc;
      border-radius: 8px;
      padding: 20px;
      margin-top: 24px;
    }
    .contacts-title {
      font-size: 14px;
      font-weight: 700;
      color: #0f172a;
      margin: 0 0 10px 0;
    }
    .contacts-grid {
      font-size: 13px;
      line-height: 1.8;
      color: #334155;
    }
    .footer {
      background-color: #0f172a;
      color: #94a3b8;
      padding: 24px 30px;
      font-size: 12px;
      text-align: center;
      line-height: 1.6;
    }
    .footer a {
      color: #cbd5e1;
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <table class="wrapper" role="presentation" cellpadding="0" cellspacing="0">
    <tr>
      <td align="center">
        <table class="container" role="presentation" cellpadding="0" cellspacing="0">
          <!-- Header -->
          <tr>
            <td class="header">
              <h1 class="brand-logo-text">Sabedor Software</h1>
              <p class="brand-sub">Industrial Software Training &amp; Development • Nashik</p>
            </td>
          </tr>

          <!-- Thank You Hero -->
          <tr>
            <td class="hero-banner">
              <h2 class="thank-you-title">🎉 Thank You for Reaching Out!</h2>
              <p class="thank-you-sub">Your enquiry has been successfully received by our admissions team.</p>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td class="content">
              <p class="greeting">Dear ${safeName},</p>
              <p class="intro-p">
                Thank you for your interest in Sabedor Software. We have received your enquiry regarding <strong>${safeCourseOrSubject}</strong>.
              </p>
              <p class="intro-p">
                Our senior technical counselor will review your request and contact you via phone or email within <strong>24 business hours</strong> to guide you through course curriculum, upcoming batch schedules, live project internships, and demo sessions.
              </p>

              <!-- Summary Card -->
              <div class="summary-card">
                <div class="summary-title">Summary of Your Enquiry</div>
                <table class="summary-table" role="presentation">
                  <tr>
                    <td class="label">Name:</td>
                    <td class="val">${safeName}</td>
                  </tr>
                  <tr>
                    <td class="label">Email:</td>
                    <td class="val">${safeEmail}</td>
                  </tr>
                  <tr>
                    <td class="label">Mobile Number:</td>
                    <td class="val">${safeMobile}</td>
                  </tr>
                  <tr>
                    <td class="label">Course / Topic:</td>
                    <td class="val">${safeCourseOrSubject}</td>
                  </tr>
                  <tr>
                    <td class="label">Submitted On:</td>
                    <td class="val">${safeDate}</td>
                  </tr>
                  <tr>
                    <td class="label">Your Message:</td>
                    <td class="val">${safeMessage}</td>
                  </tr>
                </table>
              </div>

              <!-- Value Add Bonus -->
              <div class="highlight-box">
                <h4>🔥 Free Value-Added Placement Workshops</h4>
                <p>All enrolled students receive 7 complimentary workshops: Maths Aptitude, Agile Scrum, JIRA Tool, SQL Server/MySQL, Business Email Writing, Git/GitHub, and CI/CD Pipelines.</p>
              </div>

              <!-- Direct Contact Information -->
              <div class="contacts-section">
                <div class="contacts-title">Need Immediate Assistance? Connect With Us Directly:</div>
                <div class="contacts-grid">
                  <div>📞 <strong>Reception:</strong> <a href="tel:+919225360135" style="color: #2563eb; text-decoration: none;">+91 92253 60135</a></div>
                  <div>📞 <strong>Admin Desk:</strong> <a href="tel:+919168187135" style="color: #2563eb; text-decoration: none;">+91 91681 87135</a></div>
                  <div>📞 <strong>HR &amp; Placement:</strong> <a href="tel:+918421857135" style="color: #2563eb; text-decoration: none;">+91 84218 57135</a></div>
                  <div>✉ <strong>Email:</strong> <a href="mailto:info@sabedorsoftware.com" style="color: #2563eb; text-decoration: none;">info@sabedorsoftware.com</a></div>
                  <div style="margin-top: 8px;">
                    ▶ <strong>YouTube:</strong> <a href="https://www.youtube.com/@aniruddha.more13" target="_blank" style="color: #dc2626; text-decoration: none;">programming with sabedor software</a>
                  </div>
                  <div>
                    📷 <strong>Instagram:</strong> <a href="https://www.instagram.com/sabedorsoftwareindia" target="_blank" style="color: #db2777; text-decoration: none;">@sabedorsoftwareindia</a>
                  </div>
                </div>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              <p style="margin: 0 0 6px 0; font-weight: 600; color: #ffffff;">Sabedor Software India (SSI)</p>
              <p style="margin: 0 0 6px 0;">Office 1 &amp; 2, Aarya Heights, Behind Dholya Ganpati Mandir, Ashok Stambh, Nashik – 422001, Maharashtra, India</p>
              <p style="margin: 0;">&copy; 2026 Sabedor Software India. All rights reserved.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
