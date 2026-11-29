# Paras Enterprises — Website Preview

A polished, responsive website concept for **Paras Enterprises**, positioned as a complete building material solutions business in Indore.

## Tech stack

- Next.js 16.4.6 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4.3.5
- Framer Motion
- Lucide React
- React Hook Form + Zod

## Run locally

Requirements: Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build:

```bash
npm run build
npm start
```

## Before sending / publishing

This is a client-facing **design preview**, not a verified final business website. The supplied Google URL exposes a Paras Enterprises search/place result in Indore with the category `building_materials_supplier`, and the business name/location are used in the concept. A full, independently verifiable profile with the matching phone, precise address, reviews, current product list, brands and original business photos was not available from that URL.

Search also surfaced a similarly named **Shri Paras Enterprises** in Old Palasia, Indore, whose public listings describe activated bleaching earth, activated carbon and Fuller's Earth. That appears inconsistent with the complete building-material proposition in the brief, so its address, contact number, products, reviews, identity and photos have deliberately **not** been copied into this preview.

The material categories shown (cement, steel, bricks/blocks, aggregates, plumbing/electrical and finishes/hardware) are illustrative content for the requested complete-building-material concept. Confirm the exact range, brands, supply area and services with the owner before launch. Stock imagery is remotely served from Unsplash and is not presented as Paras Enterprises' own inventory or projects.

### Required client confirmations

1. Exact legal / display business name and logo preference.
2. Verified Google Maps share link or exact listing URL.
3. Official phone, WhatsApp number, email and full address.
4. Actual materials, product brands, services and delivery coverage.
5. Real project/site photographs and approved customer reviews, if available.

### Configure contact details

Edit `src/data/site.ts`:

```ts
whatsappNumber: "919876543210", // digits only, country code included
phone: "",
email: "",
address: ""
```

When `whatsappNumber` is configured, the validated enquiry form opens a WhatsApp message addressed to that number. Until then, the form intentionally stays in preview mode and does not send customer data anywhere.

## Design notes

- Editorial construction photography, charcoal / warm-white / orange palette.
- Responsive navigation and mobile layout.
- Filterable material-category cards.
- Scroll reveal and hover motion.
- Validated project enquiry form with preview-safe behaviour.
- SEO metadata and Open Graph defaults.

## Image licensing / deployment note

Photography currently loads from Unsplash image CDN URLs. Confirm image licensing/attribution requirements for the intended production use and replace stock visuals with approved client photographs for the final site. An internet connection is required to load remote images.
