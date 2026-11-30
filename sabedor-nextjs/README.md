# Sabedor Software - Unified Next.js Application

Modern Next.js application for Sabedor Software (Home, About, Software Development, Courses, Gallery, Contact, and Demo Booking) with integrated SMTP email dispatch.

## Features

- **Integrated Backend Route**: Contact and Demo enquiries are processed directly by `/api/contact` using Next.js App Router route handlers.
- **Automated Emails**: Uses Nodemailer to send branded admin notification emails and student confirmation receipts.
- **Built-in Security**: Honeypot spam filtering, IP-based rate limiting, input sanitization, and header injection protection.

## Setup & Running

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```
