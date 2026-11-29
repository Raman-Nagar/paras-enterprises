# Paras Enterprises — Complete Building Material Solutions (Website Preview)

A complete, responsive Next.js App Router website preview for **Paras Enterprises** (Indore, Madhya Pradesh, India), designed to showcase building material categories, support multi-category quotation requests, and provide a production-ready foundation for owner verification and Vercel deployment.

> **Important Verification Note:** All displayed material categories, material examples, and stock photography in this preview are **provisional and illustrative** and require business-owner confirmation prior to public launch. No unverified phone numbers, postal addresses, reviews, ratings, certifications, or partner brand logos are claimed.

## Tech Stack

- **Next.js 16.4.6** (App Router) + **React 19** + **TypeScript** (`strict: true`)
- **Tailwind CSS 4**
- **Motion for React** (`motion/react`) with `prefers-reduced-motion` support
- **Lucide React** icons
- **React Hook Form** + **Zod** validation

## Routes Included

- `/` — Editorial Homepage (Hero, About, Searchable & Filterable Categories, Foundation-to-Finish Lifecycle, Value Propositions, Featured Showcase, Project Applications, Brands Availability, Guidance CTA, Banner CTA, Enquiry Form & Footer)
- `/about` — Business Positioning, Complete-Solutions Approach & Pre-Launch Verification Checklist
- `/products` — Full Material Category Directory with Keyword Search, Group Filters & Multi-Category Quote Builder
- `/products/[slug]` — Dynamic Detail & Enquiry Pages for all 10 building material categories
- `/services` — Foundation-to-Finish Construction Lifecycle & Buyer Workflows
- `/contact` — Contact Details (verified-only), Validated Quotation Form & Quote Builder
- `/privacy-policy` — Transparent Static-Preview Data Handling Policy
- `/sitemap.xml` & `/robots.txt` — Generated via `src/app/sitemap.ts` and `src/app/robots.ts`

## Local Setup

Requirements: **Node.js 20.9+** and **npm**.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build & Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

## Centralized Business Configuration

Edit `src/data/business.ts` and `.env.local` to configure verified business details:

- **`NEXT_PUBLIC_WHATSAPP_NUMBER`**: Set in `.env.local` using international digits only without `+` (e.g. `919876543210`). When omitted or invalid, WhatsApp handoff buttons safely remain hidden or disabled with an informative preview notice.
- **`src/data/business.ts`**: Update `fullAddress`, `phone`, `email`, `googleMapsUrl`, `businessHours`, `socialLinks`, and set `verifiedBusinessDetails: true` once verified. Doing so also enables `LocalBusiness` JSON-LD structured data in `src/app/layout.tsx`.
- **`src/data/categories.ts` & `src/data/products.ts`**: Update the 10 provisional categories, material examples, and featured selections after confirming stocked lines with the owner.

## Business Information Verification Checklist

Before launching to production, confirm the following with the business owner (avoiding confusion with similarly named businesses in Indore):

- [ ] Exact legal / trading business name and final logo mark approval
- [ ] Verified Google Business Profile URL & Google Maps listing
- [ ] Full postal address and pincode in Indore, Madhya Pradesh
- [ ] Official phone number, WhatsApp Business number (`NEXT_PUBLIC_WHATSAPP_NUMBER`), and email
- [ ] Business operating hours
- [ ] Confirmed building material categories, stocked brands, and delivery coverage
- [ ] Original showroom, warehouse, or site photographs and verified customer reviews

## Image Sources & Licensing Notes

All photography is stored locally under `public/images/` and `public/products/` and rendered via `next/image` with graceful error fallbacks (`src/components/ui/SafeImage.tsx`):

- **Stock Photography (Unsplash & Pexels):** Used strictly as illustrative contextual photography for architectural structures, concrete, steel rebar, bricks, aggregates, plumbing, electrical cabling, tiles, paint tools, and hardware fasteners. None of these images represent Paras Enterprises' own premises, staff, inventory, or completed projects.
- **Hero Visual (`public/images/hero-construction.jpg`):** Generated architectural concrete & rebar construction illustration for clean 16:9 hero framing with zero third-party signage or watermarks. Replace with verified client site photography prior to launch if desired.

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel**.
3. Configure environment variables in Vercel Project Settings (`NEXT_PUBLIC_SITE_URL` and, once verified, `NEXT_PUBLIC_WHATSAPP_NUMBER`).
4. Deploy with the default Next.js build command (`npm run build`).
