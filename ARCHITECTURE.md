# 🏛️ Sculptor Portfolio Website — System Architecture

**Version:** 1.0  
**Date:** 2026-03-26

---

## 1. High-Level Architecture Overview

```
┌─────────────────────────────────────────────────────────┐
│                      VISITORS                           │
│              (Browser: Desktop / Mobile)                │
└───────────────────────┬─────────────────────────────────┘
                        │ HTTPS
                        ▼
┌─────────────────────────────────────────────────────────┐
│                  VERCEL CDN / Edge                       │
│           (Static Assets, ISR Cache, SSL)               │
└───────────────────────┬─────────────────────────────────┘
                        │
                        ▼
┌─────────────────────────────────────────────────────────┐
│              NEXT.JS 14 APPLICATION                      │
│  ┌──────────────────┐   ┌──────────────────────────┐   │
│  │  Public Pages    │   │    Admin Panel Pages     │   │
│  │  (SSR / SSG)     │   │    (CSR, Auth-gated)     │   │
│  └──────────────────┘   └──────────────────────────┘   │
│  ┌──────────────────────────────────────────────────┐   │
│  │              API Routes (/api/*)                  │   │
│  │  Artwork | Exhibition | Bio | Press | Contact    │   │
│  │  Upload | Auth | Settings                        │   │
│  └──────────────────────────────────────────────────┘   │
└───────────────────────┬─────────────────────────────────┘
                        │
          ┌─────────────┴──────────────┐
          ▼                            ▼
┌──────────────────┐        ┌──────────────────────┐
│  SUPABASE        │        │  CLOUDINARY           │
│  PostgreSQL DB   │        │  Image / Media CDN    │
│  (Prisma ORM)    │        │  (Upload + Transform) │
└──────────────────┘        └──────────────────────┘
          │
          ▼
┌──────────────────┐
│  RESEND          │
│  Email Service   │
│  (Contact Form)  │
└──────────────────┘
```

---

## 2. Detailed Component Architecture

### 2.1 Frontend Layer (Next.js 14 App Router)

```
app/
├── (public)/                    ← Public route group
│   ├── page.tsx                 ← Home page
│   ├── gallery/
│   │   ├── page.tsx             ← Gallery index
│   │   └── [slug]/page.tsx      ← Artwork detail
│   ├── exhibitions/
│   │   └── page.tsx             ← Exhibitions list
│   ├── biography/
│   │   └── page.tsx             ← Biography page
│   ├── press/
│   │   └── page.tsx             ← Press page
│   └── contact/
│       └── page.tsx             ← Contact page
│
├── admin/                       ← Admin panel route group
│   ├── login/page.tsx           ← Login screen
│   ├── page.tsx                 ← Dashboard
│   ├── artworks/
│   │   ├── page.tsx             ← Artwork list
│   │   ├── new/page.tsx         ← Add artwork
│   │   └── [id]/page.tsx        ← Edit artwork
│   ├── exhibitions/
│   │   └── ...                  ← Same pattern
│   ├── biography/page.tsx
│   ├── press/page.tsx
│   ├── messages/page.tsx
│   └── settings/page.tsx
│
├── api/                         ← API Routes
│   ├── artworks/route.ts
│   ├── artworks/[id]/route.ts
│   ├── exhibitions/route.ts
│   ├── biography/route.ts
│   ├── press/route.ts
│   ├── contact/route.ts
│   ├── upload/route.ts
│   ├── settings/route.ts
│   └── auth/[...nextauth]/route.ts
│
├── components/
│   ├── public/                  ← Visitor-facing components
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   ├── ArtworkCard.tsx
│   │   ├── ArtworkGrid.tsx
│   │   ├── ExhibitionCard.tsx
│   │   ├── HeroSection.tsx
│   │   ├── Lightbox.tsx
│   │   └── ContactForm.tsx
│   │
│   └── admin/                   ← Admin panel components
│       ├── AdminLayout.tsx
│       ├── Sidebar.tsx
│       ├── ArtworkForm.tsx
│       ├── ImageUploader.tsx
│       ├── RichTextEditor.tsx
│       ├── DataTable.tsx
│       └── ConfirmModal.tsx
│
├── lib/
│   ├── prisma.ts                ← Prisma client singleton
│   ├── cloudinary.ts            ← Cloudinary config
│   ├── auth.ts                  ← NextAuth config
│   ├── email.ts                 ← Resend config
│   └── validators.ts            ← Zod schemas
│
└── middleware.ts                ← Auth middleware for /admin/*
```

---

### 2.2 Database Schema (Prisma)

```prisma
// schema.prisma

model Artwork {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  year        Int
  material    String
  dimensions  String?
  category    String
  description String?  @db.Text
  images      String[] // Cloudinary URLs
  featured    Boolean  @default(false)
  order       Int      @default(0)
  altText     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Exhibition {
  id          String   @id @default(cuid())
  title       String
  slug        String   @unique
  venue       String
  location    String
  startDate   DateTime
  endDate     DateTime?
  status      ExhibitionStatus @default(UPCOMING)
  description String?  @db.Text
  images      String[]
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

enum ExhibitionStatus {
  UPCOMING
  CURRENT
  PAST
}

model BiographySection {
  id        String   @id @default(cuid())
  title     String
  content   String   @db.Text  // Rich text HTML
  order     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Press {
  id          String   @id @default(cuid())
  publication String
  headline    String
  date        DateTime
  url         String?
  excerpt     String?  @db.Text
  logoUrl     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Message {
  id        String   @id @default(cuid())
  name      String
  email     String
  subject   String?
  body      String   @db.Text
  read      Boolean  @default(false)
  createdAt DateTime @default(now())
}

model AdminUser {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String   // bcrypt hashed
  role      String   @default("admin")
  createdAt DateTime @default(now())
}

model SiteSetting {
  id    String @id @default(cuid())
  key   String @unique
  value String @db.Text
}
```

---

### 2.3 API Architecture

All API routes follow **RESTful conventions** with consistent response envelopes:

```typescript
// Success response
{ success: true, data: {...}, message?: string }

// Error response
{ success: false, error: string, details?: any }
```

**Middleware chain for protected routes:**
```
Request → Rate Limiter → Auth Check (NextAuth session) → Input Validation (Zod) → Handler → Response
```

**Route protection pattern:**
```typescript
// middleware.ts
export { default } from "next-auth/middleware"
export const config = {
  matcher: ["/admin/:path*", "/api/artworks/:path*POST", ...]
}
```

---

### 2.4 Image Upload Flow

```
Admin Browser
    │
    │ 1. Select image file
    ▼
Next.js API Route (/api/upload)
    │
    │ 2. Validate: type (jpg/png/webp), size (<10MB)
    │ 3. Convert to base64 / stream
    ▼
Cloudinary API
    │
    │ 4. Upload to folder: /sculptor-portfolio/{artworks|exhibitions|press}
    │ 5. Return: { public_id, secure_url, width, height }
    ▼
API Route
    │
    │ 6. Return Cloudinary URL to frontend
    ▼
Admin Form
    │
    │ 7. Store URL in form state
    │ 8. On form submit → save URL to PostgreSQL
    ▼
Database (images: String[])
```

**Cloudinary transforms for performance:**
- Thumbnail: `c_fill,w_400,h_400,q_auto,f_auto`
- Gallery: `c_fill,w_800,h_600,q_auto,f_auto`
- Full view: `q_auto,f_auto` (original dimensions)
- Hero: `c_fill,w_1920,h_1080,q_auto,f_auto`

---

### 2.5 Authentication Architecture

```
Admin User → POST /api/auth/signin (credentials)
                    │
                    ▼ Verify email + bcrypt.compare(password)
                    │
                    ▼ NextAuth issues encrypted JWT session cookie
                    │
Admin pages → middleware.ts checks session on every /admin/* request
                    │
              Unauthorized → redirect to /admin/login
              Authorized   → render page
```

---

### 2.6 Data Rendering Strategy (SSR vs SSG vs CSR)

| Page | Strategy | Reason |
|---|---|---|
| Home | ISR (revalidate: 3600) | Changes infrequently; needs SEO |
| Gallery | ISR (revalidate: 1800) | Updated regularly; needs SEO |
| Artwork Detail | SSG + fallback: blocking | Indexed; slug-based; good for SEO |
| Exhibitions | ISR (revalidate: 3600) | Periodic updates |
| Biography | ISR (revalidate: 86400) | Rarely changes |
| Press | ISR (revalidate: 86400) | Rarely changes |
| Contact | Static (CSR form) | No dynamic SEO content |
| Admin Panel | CSR only | Behind auth; no SEO needed |

---

### 2.7 Admin Panel Architecture

```
AdminLayout.tsx (checks session client-side)
│
├── Sidebar.tsx (navigation links)
│
└── Page Content
    ├── Dashboard → fetches stats from /api/admin/stats
    ├── ArtworkList → fetches /api/artworks (admin view, all fields)
    │   └── ArtworkForm.tsx
    │       ├── RichTextEditor.tsx (TipTap)
    │       └── ImageUploader.tsx (drag-drop, multi-image, preview)
    ├── ExhibitionList → /api/exhibitions
    │   └── ExhibitionForm.tsx
    ├── BiographyEditor → /api/biography
    │   └── SectionList (drag-to-reorder via @dnd-kit)
    │       └── RichTextEditor per section
    ├── PressList → /api/press
    ├── MessagesList → /api/messages
    └── SettingsPanel → /api/settings
        └── ImageUploader (for logo / OG image)
```

---

## 3. Security Architecture

| Layer | Measure |
|---|---|
| Authentication | NextAuth.js JWT, bcrypt password hashing |
| Route Protection | Next.js middleware on all `/admin/*` routes |
| Input Validation | Zod schemas on all API inputs |
| XSS Prevention | DOMPurify sanitization of stored rich-text HTML |
| SQL Injection | Prisma ORM parameterized queries |
| File Upload | Type + size validation; Cloudinary handles sandboxing |
| Rate Limiting | `@upstash/ratelimit` on contact and auth endpoints |
| HTTPS | Enforced via Vercel (HSTS) |
| CORS | Next.js API routes restricted to same origin |
| Secrets | All keys in `.env` — never in source code |

---

## 4. Performance Architecture

| Technique | Implementation |
|---|---|
| CDN Delivery | Vercel Edge Network + Cloudinary CDN |
| Image Optimization | `next/image` + Cloudinary auto-format transforms |
| Font Loading | `next/font` with `display: swap` |
| Code Splitting | Automatic via Next.js App Router |
| Caching | ISR per-page revalidation; Prisma query memoization |
| Bundle Size | Dynamic imports for heavy libs (Lightbox, TipTap, dnd-kit) |
| Lazy Loading | `loading="lazy"` on all below-fold images |

---

## 5. Deployment Architecture

```
GitHub Repository
    │
    │ Push to main
    ▼
Vercel CI/CD Pipeline
    ├── Build: next build
    ├── Test: vitest run
    └── Deploy to Vercel Edge
            │
            ├── Frontend: sculptor-portfolio.vercel.app → custom domain
            ├── API Routes: same deployment (serverless functions)
            └── Environment: NEXT_PUBLIC_*, DATABASE_URL, CLOUDINARY_*, NEXTAUTH_SECRET, RESEND_API_KEY

External Services:
    ├── Supabase (PostgreSQL) → via DATABASE_URL
    ├── Cloudinary (Media) → via CLOUDINARY_URL
    └── Resend (Email) → via RESEND_API_KEY
```

---

## 6. Key Third-party Dependencies

```json
{
  "dependencies": {
    "next": "^14.x",
    "react": "^18.x",
    "typescript": "^5.x",
    "prisma": "^5.x",
    "@prisma/client": "^5.x",
    "next-auth": "^4.x",
    "cloudinary": "^2.x",
    "resend": "^3.x",
    "zod": "^3.x",
    "tailwindcss": "^3.x",
    "@shadcn/ui": "latest",
    "@tiptap/react": "^2.x",
    "@tiptap/starter-kit": "^2.x",
    "dompurify": "^3.x",
    "@dnd-kit/core": "^6.x",
    "yet-another-react-lightbox": "^3.x",
    "bcryptjs": "^2.x",
    "@upstash/ratelimit": "^1.x"
  }
}
```

---

## 7. Environment Variables Reference

```bash
# Database
DATABASE_URL="postgresql://..."

# Authentication
NEXTAUTH_SECRET="random-32-char-string"
NEXTAUTH_URL="https://yourdomain.com"

# Cloudinary
CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."

# Email
RESEND_API_KEY="..."
CONTACT_RECIPIENT_EMAIL="sculptor@example.com"

# Public (safe to expose)
NEXT_PUBLIC_SITE_NAME="[Sculptor Name]"
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME="..."
```

---

*Architecture v1.0 — Ready for development*
