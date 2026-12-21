# SNP International School Website

Next.js App Router website. No static HTML pages.

**Design rules:** read [DESIGN-SKILL.md](DESIGN-SKILL.md) before changing design. Never add a ring element around the logo. Only `SINCE 2013` is blue sky.

## Structure

- `app/` routes, layout, metadata, sitemap, robots, manifest
- `components/` reusable UI and interactive client components
- `data/` site content, navigation, programs and shop products
- `public/images/` replaceable school and product images, one image per place

## Run

```bash
npm install
npm run dev
npm run build
```

Forms are encrypted-API ready. Set `NEXT_PUBLIC_SNP_API_URL` and
`NEXT_PUBLIC_SNP_FORM_PUBLIC_KEY_JWK` and every form sends an
AES-256-GCM payload with its key wrapped by RSA-OAEP SHA-256 to
`POST /forms/{admissions|book-tour|contact}`. Plaintext is never POSTed.
Until the backend is configured, forms open the visitor email app
addressed to the school office. No database.
Replace an image by keeping the same file name in `public/images/`.

## Navigation and future realtime API

Main navigation shows main titles only: Home, About, Academics, Admissions,
Student Life, News, Contact. Detail opens in hover dropdowns on PC and tap
dropdowns on phone. Academics covers Kindergarten, Primary Grades 1-6,
Secondary Grades 7-12, English and Computer Skills.

Future backend: set `NEXT_PUBLIC_SNP_API_URL` (see `.env.example`).
`lib/school-api.ts` defines the contract; local collected content is the
fallback. Public read-only structure is served at `/api/site`.
