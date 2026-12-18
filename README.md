# grpaanj

Aanjaay Group of Companies website (`m1.0` — Astro, React, TypeScript, and Tailwind CSS).

## Development

```sh
npm install
npm run dev      # Start local dev server (http://localhost:4321)
npm run lint     # Run ESLint
npm run format   # Format with Prettier
npm run build    # Build static site to ./dist
```

## Backlog

### 1. Online Enquiry Form Email Delivery (`contact-us`)

- **Current behavior**: `src/components/ContactForm.tsx` falls back to `mailto:ceo@aanjaaygroup.com` because `PUBLIC_FORM_ENDPOINT` is not configured.
- **Next step**:
  - **Option A (Managed Form Backend)**: Connect Formspree or Web3Forms and set `PUBLIC_FORM_ENDPOINT` in `.env` and hosting environment variables.
  - **Option B (Serverless API)**: Add a `/api/contact` Cloudflare Worker endpoint (via Resend or Cloudflare Email Service) alongside `wrangler.jsonc` and point `PUBLIC_FORM_ENDPOINT` to it.

### 2. Dynamic Career Postings & Management (`career`)

- **Current behavior**: Job openings are statically defined in `src/lib/content.ts` (`JOB_OPENINGS`) and rendered at build time by `src/pages/career.astro` (with client-side division filtering in `src/components/CareerBoard.tsx`).
- **Next step** (add/remove postings without editing base code):
  - **Option A (Headless / Git-backed CMS — Recommended for static hosting)**: Use Sanity, Contentful, or Decap CMS so postings can be added/removed from a dashboard (authentication and 2FA are handled by the CMS/Git provider; no custom `/admin` page or database needed).
  - **Option B (Custom Admin Portal + Database + 2FA)**: Add a backend API (e.g., Cloudflare Workers + D1 or Supabase/Postgres) and a protected `/admin` page with 2-Factor Authentication (TOTP/passkeys or Cloudflare Access) for instant updates without site rebuilds.

### 3. Updating Complete Website Context

- **Current behavior**: `main` / `v2.0` carries the baseline migrated copy in `src/lib/content.ts` and `src/pages/index.astro`.
- **Next step**: Update the complete website context across all pages (Home, About Us, Solutions, R&D, Customer Satisfaction, Career, and Footer) to reflect current 2026 offerings—Software Consultancy, SDE, AI/ML, Biotechnology, Specialty Pharmaceuticals, Corporate M&A Advisory, Exports, Precision Engineering Manufacturing, and Defense Systems.
