import { escapeHtml } from "../utils/sanitize.js";

/**
 * Generates responsive HTML email for Admin Enquiry Notification
 */
export function getAdminNotificationHtml({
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
  const safeCourseOrSubject = escapeHtml(course || subject || "General Enquiry");
  const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
  const safeDate = escapeHtml(submittedAt || new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }));

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Student Enquiry Received</title>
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
      background: linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%);
      padding: 30px;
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
      color: #93c5fd;
      font-size: 13px;
      margin: 6px 0 0 0;
      letter-spacing: 0.5px;
      text-transform: uppercase;
    }
    .badge-bar {
      background-color: #f8fafc;
      border-bottom: 2px solid #e2e8f0;
      padding: 14px 30px;
      text-align: center;
    }
    .badge {
      display: inline-block;
      background-color: #dbeafe;
      color: #1e40af;
      font-size: 13px;
      font-weight: 700;
      padding: 6px 14px;
      border-radius: 20px;
    }
    .content {
      padding: 30px;
    }
    .headline {
      font-size: 20px;
      font-weight: 700;
      color: #0f172a;
      margin: 0 0 10px 0;
    }
    .intro {
      font-size: 15px;
      color: #475569;
      line-height: 1.5;
      margin: 0 0 24px 0;
    }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 24px;
    }
    .data-table th, .data-table td {
      padding: 12px 14px;
      text-align: left;
      font-size: 14px;
      border-bottom: 1px solid #edf2f7;
    }
    .data-table th {
      width: 35%;
      background-color: #f8fafc;
      color: #475569;
      font-weight: 600;
    }
    .data-table td {
      color: #0f172a;
      font-weight: 500;
    }
    .message-box {
      background-color: #f8fafc;
      border-left: 4px solid #2563eb;
      padding: 16px;
      border-radius: 4px;
      font-size: 14px;
      line-height: 1.6;
      color: #334155;
      margin-bottom: 24px;
      word-break: break-word;
    }
    .btn-action {
      display: inline-block;
      background-color: #2563eb;
      color: #ffffff !important;
      text-decoration: none;
      padding: 12px 24px;
      font-size: 14px;
      font-weight: 600;
      border-radius: 6px;
      margin-right: 10px;
    }
    .btn-call {
      display: inline-block;
      background-color: #059669;
      color: #ffffff !important;
      text-decoration: none;
      padding: 12px 24px;
      font-size: 14px;
      font-weight: 600;
      border-radius: 6px;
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
              <p class="brand-sub">Industrial Software Training &amp; Development</p>
            </td>
          </tr>

          <!-- Notification Pill -->
          <tr>
            <td class="badge-bar">
              <span class="badge">🔔 NEW ENQUIRY RECEIVED</span>
            </td>
          </tr>

          <!-- Content -->
          <tr>
            <td class="content">
              <h2 class="headline">New Student Enquiry Details</h2>
              <p class="intro">A prospective student has submitted an enquiry through the Sabedor Software website. Below are the submission details:</p>

              <table class="data-table" role="presentation">
                <tr>
                  <th>Student Name</th>
                  <td><strong>${safeName}</strong></td>
                </tr>
                <tr>
                  <th>Student Email</th>
                  <td><a href="mailto:${safeEmail}" style="color: #2563eb; text-decoration: none;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <th>Mobile Number</th>
                  <td><a href="tel:${safeMobile}" style="color: #059669; text-decoration: none; font-weight: 600;">${safeMobile}</a></td>
                </tr>
                <tr>
                  <th>Course / Service</th>
                  <td>${safeCourseOrSubject}</td>
                </tr>
                <tr>
                  <th>Submission Time</th>
                  <td>${safeDate}</td>
                </tr>
              </table>

              <div style="font-size: 14px; font-weight: 700; color: #1e293b; margin-bottom: 8px;">Enquiry / Message:</div>
              <div class="message-box">
                ${safeMessage}
              </div>

              <!-- Quick Action Buttons -->
              <div style="text-align: center; margin-top: 25px;">
                <a href="mailto:${safeEmail}?subject=Re:%20Sabedor%20Software%20Course%20Enquiry" class="btn-action">
                  ✉ Reply via Email
                </a>
                <a href="tel:${safeMobile}" class="btn-call">
                  📞 Call Student
                </a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td class="footer">
              <p style="margin: 0 0 6px 0;">This notification was generated automatically by Sabedor Software Enquiry System.</p>
              <p style="margin: 0;">Office 1 &amp; 2, Aarya Heights, Behind Dholya Ganpati Mandir, Ashok Stambh, Nashik – 422001, Maharashtra, India</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
