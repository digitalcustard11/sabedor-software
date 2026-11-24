# Sabedor Software India - Next.js + MongoDB

Rebuild of sabedorsoftware.com (Home, About, Software development, Courses, Gallery, Contact).

## Setup

```bash
npm install
cp .env.example .env.local     # then edit MONGODB_URI, ADMIN_USER, ADMIN_PASS
npm run seed                   # loads courses + gallery into MongoDB (Node 20+)
npm run dev                    # http://localhost:3000
```

## What is stored in MongoDB

| Collection | Used by |
| --- | --- |
| `courses` | /courses tabs, home page course list |
| `galleryimages` | /gallery |
| `contacts` | /contact form (POST /api/contact) |
| `demorequests` | "Book a free demo" dialog (POST /api/demo) |

View enquiries at `/admin` (browser asks for ADMIN_USER / ADMIN_PASS).

## Before you launch

1. Copy `gallery1.jpg` ... `gallery6.jpg` from the old site into `public/images/`.
2. Fill in the VB .Net syllabus (the old site repeated the PHP MySQL text there) - edit `scripts/seed.mjs` and re-run `npm run seed`, or edit the document in MongoDB.
3. Add durations for Web Designing and Game Programming (the old site had none).
4. The old site had an MKCL page linked in the footer that was not in the export; add it if you still need it.

## Deploy

Push to GitHub, import in Vercel, and set `MONGODB_URI`, `ADMIN_USER`, `ADMIN_PASS`. Use MongoDB Atlas for the database.
