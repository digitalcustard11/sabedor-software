# Sabedor Software India - Next.js Static Website

Production-ready modern website for Sabedor Software (Home, About, Software Development, Courses, Gallery, Contact, and Demo Booking).

## Architecture

- **Frontend (`sabedor-nextjs/`)**: High-performance static Next.js application (`output: 'export'`), pre-rendered for instant page loads and zero database latency. Can be hosted on Hostinger, Apache, Nginx, Vercel, or Netlify.
- **Email Backend (`email-backend/`)**: Lightweight, secure Node.js service using Express + Nodemailer SMTP to deliver enquiry and demo request emails directly to the administration desk with auto-confirmation to the student.

## Setup & Development

From root directory:

```bash
# 1. Install frontend dependencies
npm --prefix sabedor-nextjs install

# 2. Install email backend dependencies
npm --prefix email-backend install

# 3. Configure email credentials in email-backend/.env:
# (Copy from email-backend/.env.example)

# 4. Run frontend development server:
npm run dev

# 5. In another terminal, run email backend:
npm run backend
```

## Production Build & Static Export

```bash
# Builds and exports static HTML/CSS/JS into sabedor-nextjs/out
npm run build
```

The exported site in `sabedor-nextjs/out` is ready to upload to `public_html` on Hostinger or any static web hosting.
