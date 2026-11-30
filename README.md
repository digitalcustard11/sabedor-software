# Sabedor Software - Website Workspace

Production-ready static website and email service workspace for Sabedor Software India.

## Project Structure

```
sabedor-nextjs/
├── sabedor-nextjs/       # Next.js static website (Home, About, Software, Courses, Gallery, Contact)
├── email-backend/        # Node.js Express + Nodemailer SMTP service for contact & demo emails
├── .env.example          # Sample environment variables
└── package.json          # Root orchestration scripts
```

## Quick Start

```bash
# Install dependencies
npm --prefix sabedor-nextjs install
npm --prefix email-backend install

# Run website in dev mode (http://localhost:3000)
npm run dev

# Run email backend (http://localhost:5000)
npm run backend

# Build production static export (outputs to sabedor-nextjs/out)
npm run build
```
