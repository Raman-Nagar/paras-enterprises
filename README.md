# Paras Enterprises — Building Materials Website Preview

A responsive Next.js 16 App Router client-preview website for **Paras Enterprises** (Indore, Madhya Pradesh, India), designed around structured building material discovery, multi-category quotation requests, and transparent preview-mode behavior until business details are confirmed by the owner.

> **Identity & Content Policy:** All product categories, material examples, service descriptions, and stock visuals are illustrative preview content. Unverified contact details (`phone`, `email`, `fullAddress`, `googleMapsUrl`, `businessHours`, `socialLinks`) remain `null` in `src/data/business.ts` until verified with the owner. See [VERIFICATION.md](./VERIFICATION.md) for the internal disambiguation & launch checklist.

## Tech Stack

- **Next.js 16.4.6** (App Router) + **React 19** + **TypeScript** (`strict: true`)
- **Tailwind CSS 4**
- **Motion for React** (`motion/react`) with `prefers-reduced-motion` support
- **Lucide React** icons
- **React Hook Form** + **Zod** validation

## Routes

- `/` — Editorial Homepage (Hero, Business Introduction, Searchable & Filterable Product Categories, Construction Lifecycle, Featured Materials, Why Choose Us, Project Applications, How It Works, FAQ Accordion, CTA Banner, Contact & Quotation Form, Footer)
- `/about` — Company Overview, Positioning, Sourcing Approach, Enquiry Process & Provisional Location Overview
- `/products` — Complete 10-Category Directory with Keyword Search, Group Filters & Multi-Category Quote Builder
- `/products/[slug]` — Static Category Detail Pages for all 10 categories with SEO metadata, illustrative examples, use cases, and enquiry tools
- `/services` — Proposed Enquiry & Quotation Services Overview + Construction Lifecycle + Quote Builder
- `/contact` — Validated Quotation Request Form (Full Name, Phone, optional Email, Multi-Select Product Categories, Quantity, Project Type, Project Location, Message) + Quote Builder + Copyable Preview Summary / Conditional WhatsApp Handoff
- `/privacy-policy` — Accurate static-preview data handling & browser storage disclosure
- `/sitemap.xml` & `/robots.txt` — Generated dynamically from `NEXT_PUBLIC_SITE_URL`

## Local Setup & Verification

Requirements: **Node.js 20.9+** and **npm**.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Quality Checks & Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Centralized Business Configuration

1. **Environment Variables (`.env.local` / Vercel):**
   - `NEXT_PUBLIC_SITE_URL`: Set to your Vercel preview URL initially (e.g. `https://your-preview.vercel.app`), then update to the final custom domain.
   - `NEXT_PUBLIC_WHATSAPP_NUMBER`: Leave blank during preview. Once verified with the owner, enter international digits only without `+` (e.g. `919876543210`) to activate WhatsApp enquiry handoff.
2. **Business Identity (`src/data/business.ts`):**
   - Populate `fullAddress`, `phone`, `email`, `googleMapsUrl`, `businessHours`, and `socialLinks` only after owner confirmation.
   - Flip `verifiedBusinessDetails: true`, `identityVerificationStatus: "verified"`, and `previewMode: false` to enable `LocalBusiness` JSON-LD structured data in `src/app/layout.tsx`.
3. **Catalogue Data (`src/data/categories.ts` & `src/data/products.ts`):**
   - Confirm which of the 10 sample categories and material examples apply to the business before launch.

## Image Sources & Licensing Notes

- Local photography under `public/images/` and `public/products/` uses curated Unsplash & Pexels stock assets (plus a generated architectural hero visual at `public/images/hero-construction.jpg`). None represent Paras Enterprises' actual premises, staff, or completed projects.

## Deploying to Vercel

1. Push the repository (without `.env.local`, `.next`, or `node_modules`) to GitHub/GitLab/Bitbucket.
2. Import the repository in **Vercel** (`Next.js` framework preset).
3. Add `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables (and `NEXT_PUBLIC_WHATSAPP_NUMBER` only after owner verification).
4. Deploy with `npm run build`.
