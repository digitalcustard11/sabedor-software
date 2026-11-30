# Sabedor Software - Email Backend Service

Secure, rate-limited Node.js email service using **Nodemailer** with **SMTP** delivery for the Sabedor Software static website.

---

## Features

1. **SMTP Delivery with Nodemailer**:
   - Secure SMTP transport via TLS/SSL.
   - Separate Admin Enquiry Notification & Student Confirmation Emails.
   - Responsive, branded HTML email templates with inline CSS.

2. **Security & Spam Protection**:
   - Rate limiting: max 5 requests per 15 minutes per IP.
   - Honeypot spam bot detection.
   - Input sanitization (HTML escaping to prevent injection).
   - Email header injection protection (stripping CRLF characters).
   - Strict server-side validation for Name, Email, and Phone.
   - Credentials never exposed to client-side code.

3. **Deployment Ready for Hostinger**:
   - Hostinger Node.js Application Selector.
   - Hostinger VPS with PM2.
   - Can also be hosted on Render, Railway, DigitalOcean, or cPanel Node.js.

---

## Environment Variables

Create a `.env` file inside `email-backend/` based on `.env.example`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_SECURE=false
RECEIVER_EMAIL=info@sabedorsoftware.com
PORT=5000
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:5000,https://www.sabedorsoftware.com
```

### Gmail Setup:
1. Enable 2-Step Verification on your Google Account.
2. Go to **Security > 2-Step Verification > App Passwords**.
3. Create an app password for "Sabedor Website Mailer".
4. Copy the 16-character password into `SMTP_PASSWORD`.
5. Set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`.

### Hostinger Titan Mail Setup:
- `SMTP_HOST=smtp.titan.email`
- `SMTP_PORT=465`
- `SMTP_SECURE=true`
- `SMTP_USER=info@sabedorsoftware.com`
- `SMTP_PASSWORD=your-email-password`
- `RECEIVER_EMAIL=info@sabedorsoftware.com`

---

## Installation & Running Locally

```bash
cd email-backend
npm install
npm start
```

The server runs on `http://localhost:5000`.

---

## Testing SMTP Connection

Test your credentials directly from terminal:

```bash
cd email-backend
node test-smtp.js
```

To send a live test message to `RECEIVER_EMAIL`:
```bash
node test-smtp.js --send-test
```

---

## Deploying on Hostinger

### Option A: Hostinger Node.js Application (Cloud / Business Hosting)
1. In Hostinger hPanel, search for **Node.js**.
2. Create a new Node.js application.
3. Point the application root to `email-backend`.
4. Set Application Startup File to `server.js`.
5. Enter the Environment Variables in hPanel.
6. Click **Install Dependencies** (`npm install`) and **Start**.

### Option B: Hostinger VPS / Ubuntu with PM2
```bash
cd /var/www/email-backend
npm install --production
npm install -g pm2
pm2 start server.js --name "sabedor-mail"
pm2 save
pm2 startup
```
