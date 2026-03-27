# 🗿 Sculptor Portfolio Website — Project Blueprint

**Version:** 1.0  
**Date:** 2026-03-26  
**Client:** Professional Sculptor  
**Purpose:** A fully dynamic, professionally designed portfolio website with a no-code admin panel.

---

## 1. Project Overview

A modern, visually stunning portfolio website for a professional sculptor. All content — artworks, exhibitions, biography, press, contact info — is fully dynamic and managed through a custom GUI admin panel. The client needs zero coding knowledge to maintain the site.

---

## 2. Core Modules & Sub-modules

### MODULE 1 — Public Frontend (Visitor-facing website)
| Sub-module | Description |
|---|---|
| 1.1 Home / Landing Page | Hero section, featured artworks, artist statement |
| 1.2 Gallery / Portfolio | Filterable grid of all artworks with categories |
| 1.3 Artwork Detail Page | Full artwork view: image, title, material, year, dimensions, description |
| 1.4 Exhibitions Page | Past, current, and upcoming exhibitions |
| 1.5 Biography Page | Artist story, CV, press mentions, downloadable PDF CV |
| 1.6 Press & Media Page | Media coverage, quotes, links |
| 1.7 Contact Page | Contact form with email notification |
| 1.8 Global Navigation & Footer | Consistent nav bar, social links, copyright |

---

### MODULE 2 — Backend API (Server-side logic & data layer)
| Sub-module | Description |
|---|---|
| 2.1 Artwork CRUD API | Create, Read, Update, Delete artworks |
| 2.2 Exhibition CRUD API | Manage exhibitions |
| 2.3 Biography API | Manage bio sections, CV file upload |
| 2.4 Press API | Manage press entries |
| 2.5 Contact API | Process contact form, send email notification |
| 2.6 Media/Image Upload API | Handle image uploads to cloud storage |
| 2.7 Authentication API | Admin login/logout with JWT |

---

### MODULE 3 — Database Layer
| Sub-module | Description |
|---|---|
| 3.1 Artwork Schema | Fields: id, title, year, material, dimensions, category, description, images[], featured |
| 3.2 Exhibition Schema | Fields: id, title, venue, location, start_date, end_date, description, images[], status (past/current/upcoming) |
| 3.3 Biography Schema | Fields: id, section_name, content, order |
| 3.4 Press Schema | Fields: id, publication, headline, date, url, excerpt, logo |
| 3.5 Admin User Schema | Fields: id, email, hashed_password, role |
| 3.6 Site Settings Schema | Fields: id, key, value (for logo, tagline, social links, etc.) |

---

### MODULE 4 — Admin Panel (No-code GUI for client)
| Sub-module | Description |
|---|---|
| 4.1 Admin Login | Secure login screen |
| 4.2 Dashboard | Overview stats — total artworks, exhibitions, messages |
| 4.3 Artwork Manager | Add/edit/delete artworks, drag-and-drop image upload, category tags |
| 4.4 Exhibition Manager | Add/edit/delete exhibitions, set status, upload images |
| 4.5 Biography Editor | Rich-text editor for bio sections, CV PDF upload |
| 4.6 Press Manager | Add/edit/delete press entries |
| 4.7 Messages Inbox | View messages from contact form |
| 4.8 Site Settings | Update logo, tagline, social links, SEO metadata |

---

### MODULE 5 — Infrastructure & DevOps
| Sub-module | Description |
|---|---|
| 5.1 Cloud Image Storage | Cloudinary or AWS S3 for images/media |
| 5.2 Database Hosting | PostgreSQL on Supabase or Railway |
| 5.3 Backend Hosting | Render, Railway, or Vercel (serverless) |
| 5.4 Frontend Hosting | Vercel or Netlify |
| 5.5 Domain & SSL | Custom domain + HTTPS |
| 5.6 Email Service | SendGrid or Resend for contact form emails |

---

## 3. Technology Stack (Recommended)

| Layer | Technology | Reason |
|---|---|---|
| Frontend | **Next.js 14 (React)** | SSR/SSG for SEO, fast, modern |
| Styling | **Tailwind CSS** | Utility-first, responsive, fast to build |
| Admin Panel | **React + shadcn/ui** | Clean, accessible component library |
| Backend | **Node.js + Express** OR **Next.js API Routes** | Lightweight, integrates with frontend |
| Database | **PostgreSQL via Supabase** | Managed, free tier, real-time capable |
| ORM | **Prisma** | Type-safe, easy migrations |
| Image Storage | **Cloudinary** | Free tier, transformations, CDN delivery |
| Authentication | **NextAuth.js** | Easy JWT-based auth for admin |
| Email | **Resend** or **SendGrid** | Reliable transactional email |
| Deployment | **Vercel** (frontend + API) | Free tier, easy CI/CD |

---

## 4. Non-Functional Requirements

- **Responsive Design:** Mobile, tablet, desktop
- **SEO Optimized:** Meta tags, Open Graph, structured data, sitemap.xml
- **Performance:** Image lazy-loading, CDN delivery, optimized fonts
- **Accessibility:** WCAG 2.1 AA compliance
- **Security:** Input sanitization, rate limiting, JWT auth, HTTPS
- **Scalability:** Modular codebase, easy to add new sections

---

## 5. Design Direction

- **Aesthetic:** Refined, editorial, gallery-inspired. Think MoMA meets personal atelier.
- **Color Palette:** Off-white / warm stone / charcoal / terracotta accent
- **Typography:** Serif display font (e.g., Playfair Display, Cormorant) + sans-serif body
- **Imagery:** Full-bleed images, dramatic use of negative space
- **Interactions:** Subtle fade/slide transitions, cursor effects, smooth scroll

---

## 6. Key Constraints

- Client has **zero coding knowledge** — admin panel must be WYSIWYG/GUI-only
- All artwork and content must be **stored in database** — no hardcoding
- Images must be **uploaded via the admin UI** and stored on cloud
- Website must **work on mobile** (many gallery visitors browse on phones)
- Must be **easily handoff-able** — well-documented, ENV-based config

---

*Blueprint v1.0 — Ready for implementation planning*
