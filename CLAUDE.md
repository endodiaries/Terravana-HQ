# Terravana HQ: Project Guide for Claude Code

Loaded every session. This is the standing brief; the brand and product sections are still to be written with the owner.

## 0. How to work
- Plan first, build, run `npm run lint` and `npm run build`, fix errors, commit, then stop and summarise what was built and assumed. Wait for the owner's go-ahead before the next phase.
- Never push to GitHub unless the owner says "push".
- Never invent data: prices, names, reviews and statistics are marked placeholders until real data exists.
- This project is separate from Ebonímode: none of Ebonímode's brand or design rules apply here.

## 1. Brand
Terravana is a **travel agency** (owner, 18 Dec 2026). The owner has their own design for it: build from that design only, never from Ebonímode's look. Audience, services and voice: from the old site's text in `reference/old-site/content.txt` (the owner's own words; reuse them, never invent).
- **Colours (owner, 18 Dec 2026):** keep the logo's yellow and black: signal yellow `#fece00` with near-black `#1a1a1a` / `#0a0a0a` on white.
- **Logo:** `reference/old-site/logo_dark.png` and `logo_light.png` (yellow T square, plane and sun). Never redraw or recolour it.
- **Enquiries only (owner, 18 Dec 2026):** no online payments or deposits. Every trip, package and service leads to WhatsApp (+234 808 233 9510) or the enquiry form (name, email, phone/WhatsApp, service type, destination, message).
- **Email (owner, 18 Dec 2026):** hello@terravanahq.com everywhere, including the Privacy page (the old site's terravanahqlimited@gmail.com is retired).
- **Destination prices (confirmed by the owner, 18 Dec 2026):** Africa from $4,500, Europe from $3,800, Middle East from $5,200, Island Destinations from $4,200, Asia from $3,500, The Americas from $4,900. Packages are custom quote.
- **Revamp plan (owner's Drive, 18 Dec 2026):** `reference/revamp-proposal.md` lists what the new site must have: homepage CTAs (Start Your Application, Speak to an Expert, Plan Your Trip), a floating WhatsApp button, Instagram, Facebook and TikTok links, services led by Flight Booking, Hotel Reservations, Visa Processing and Travel Planning, comparable packages, testimonials and visa success stories, a statistics section, Why choose Terravana, and a blog. Testimonials and statistics use only real data from the owner; until then they are hidden, never placeholders on the live site.
- **Layout reference:** vita-travel.webflow.io, for structure and mood only (full-screen photo hero, stats band, photo cards, numbered steps, region tiles, trip pages with gallery, tabs, included/not included and a "Get in touch" price box). Never copy its name, logo, photos, words or its teal and orange.

## 2. Tech stack (owner, 18 Dec 2026: same stack as Ebonímode)
- Next.js 16 (App Router) + TypeScript (strict) + Tailwind CSS 4. See AGENTS.md: read `node_modules/next/dist/docs/` before using framework APIs.
- Supabase (Postgres, Auth, RLS on every table, Edge Functions). Project **Terravana**, id `syrimwypviqrelzqaapw`, London (eu-west-2), in the owner's free "Ebonimade" organisation (created 18 Dec 2026). Migrations in `supabase/migrations/` (0001 schema, 0002 old-site content, 0003 function lock-down); regenerate `src/lib/supabase/types.ts` after each. Helpers in `src/lib/supabase/`; cached content readers in `src/lib/content.ts`. Visitors read only published rows; enquiries go in only through `submit_enquiry()`, called by the website's server with the service-role key, never from the browser. Admins are rows in `public.admins`; `private.is_admin()` is not exposed by the API. Never expose the service-role key; never disable RLS.
- Cloudinary for images and video (store `public_id`, deliver with `f_auto,q_auto`).
- Resend for email. GSAP (`gsap`, `@gsap/react`) for animation, loaded lazily in client components with `useGSAP()`.
- Tests: Vitest (`npm test`, `tests/unit/`), Playwright with axe (`npm run test:e2e`).
- All secrets in environment variables; keep `.env.example` current.

## 2.1 Build plan
Follow `PLAN.md` (agreed 18 Dec 2026): the page list, the three homepage buttons, admin, and phases 0 to 9.

## 3. Quality gates
Responsive at 360, 390, 768, 1024, 1280 px with no sideways scroll; 44px tap targets; Lighthouse mobile 90+; WCAG 2.2 AA; unique titles and descriptions; reduced motion honoured.
