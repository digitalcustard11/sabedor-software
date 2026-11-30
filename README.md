# Sabedor Software - Website & Email System

Unified production-ready Next.js application for Sabedor Software India with built-in SMTP email dispatch.

## Features

- **Unified Full-Stack App**: Next.js App Router serves both the frontend website and the backend API routes (`/api/contact`, `/api/health`).
- **No Separate Backend Service**: Everything runs seamlessly from a single server without needing separate Node.js/Express processes or CORS configuration.
- **Nodemailer SMTP Integration**: Sends instant admin notification and student confirmation emails with responsive HTML templates.
- **Security & Spam Protection**: Built-in rate limiting, honeypot spam bot detection, and strict server-side validation.

## Project Structure

```
sabedor-nextjs/
├── sabedor-nextjs/
│   ├── app/
│   │   ├── api/
│   │   │   ├── contact/route.js     # Unified Contact & Demo enquiry endpoint
│   │   │   └── health/route.js      # Health check endpoint
│   │   ├── about/
│   │   ├── contact/
│   │   ├── courses/
│   │   ├── gallery/
│   │   ├── software/
│   │   └── page.js
│   ├── components/                  # UI Components (ContactForm, DemoButton, etc.)
│   ├── lib/
│   │   └── email/                   # Mailer, sanitization, and responsive email templates
│   └── package.json                 # Next.js & Nodemailer dependencies
├── .env.example                     # Environment variables template
└── package.json                     # Root orchestration scripts
```

## Quick Start

```bash
# 1. Install dependencies
npm --prefix sabedor-nextjs install

# 2. Configure environment variables (.env.local)
# Set your SMTP_USER and SMTP_PASSWORD (e.g. Gmail App Password or Hostinger Titan Mail)

# 3. Start development server
npm run dev

# 4. Production build and start
npm run build
npm run start
```
