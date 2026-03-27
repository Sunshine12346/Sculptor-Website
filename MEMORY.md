# PROJECT MEMORY: Sculptor Portfolio CMS

## 🚀 Current Status

- **Current Phase**: Phase 7 (Deployment Readiness)
- **Status**: The full application (Admin + Public) is technically and visually complete.
- **Visual Language**: "The Digital Gallery" — Minimalist, high-contrast, heavy use of Playfair Display (Serif), and motion-driven transitions.

## 🏗️ Architecture & Decisions

- **UI Package Strategy**: Migrated from a monolithic `radix-ui` package to individual `@radix-ui/react-*` components to resolve `useContext` null errors and React hook mismatches.
- **Direct-to-Cloud Upload**: Implemented a "Signed Handshake" logic between the Server API and Cloudinary to allow large, high-res sculpture photos to bypass Vercel serverless limits.
- **Dynamic Routing**: Extensively used slugs for Artwork and Exhibition detail pages to maximize SEO and shareability.
- **Rendering Pattern**: Standardized on Server Components for data fetching with React Suspense (Skeletons) for smooth loading states.

## 🛠️ Errors & Fixes (Logged)

- **Radix Conflict**: Fixed `TypeError: useContext returns null` by uninstalling the `radix-ui` meta-package and reinstalling individual primitives.
- **Component Integrity**: Fixed "Unsupported Server Component type" errors by ensuring `React.forwardRef` was used across all UI components (Badge, Popover, Select, Separator).
- **Zod Validation**: Resolved `slug undefined` errors by implementing auto-slug generation on the client and explicit type mapping in the Artwork Form payload.
- **Cloudinary Handshake**: Fixed the `apiKey undefined` error by ensuring the `/api/upload/sign` route correctly returns the `cloudName` and `apiKey` to the browser.

## ⏭️ Next Steps

1. **Testing Sweep**: Conduct a final manual walkthrough of the contact form and image deletions.
2. **Production Deployment**: Connect the repository to Vercel and configure environment variables.
3. **Domain Mapping**: Point the professional domain to the Vercel deployment.
