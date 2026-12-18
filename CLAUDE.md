# Terravana HQ: Project Guide for Claude Code

Loaded every session. This is the standing brief; the brand and product sections are still to be written with the owner.

## 0. How to work
- Plan first, build, run `npm run lint` and `npm run build`, fix errors, commit, then stop and summarise what was built and assumed. Wait for the owner's go-ahead before the next phase.
- Never push to GitHub unless the owner says "push".
- Never invent data: prices, names, reviews and statistics are marked placeholders until real data exists.
- This project is separate from Ebonímode: none of Ebonímode's brand or design rules apply here.

## 1. Brand
Terravana is a **travel agency** (owner, 18 Dec 2026). The owner has their own design for it: build from that design only, never from Ebonímode's look. Audience, services, voice, logo, colours and type: to be taken from the owner's design and brief.

## 2. Tech stack (owner, 18 Dec 2026: same stack as Ebonímode)
- Next.js 16 (App Router) + TypeScript (strict) + Tailwind CSS 4. See AGENTS.md: read `node_modules/next/dist/docs/` before using framework APIs.
- Supabase (Postgres, Auth, RLS on every table, Edge Functions). Helpers in `src/lib/supabase/`. Never expose the service-role key; never disable RLS.
- Cloudinary for images and video (store `public_id`, deliver with `f_auto,q_auto`).
- Resend for email. GSAP (`gsap`, `@gsap/react`) for animation, loaded lazily in client components with `useGSAP()`.
- Tests: Vitest (`npm test`, `tests/unit/`), Playwright with axe (`npm run test:e2e`).
- All secrets in environment variables; keep `.env.example` current.

## 3. Quality gates
Responsive at 360, 390, 768, 1024, 1280 px with no sideways scroll; 44px tap targets; Lighthouse mobile 90+; WCAG 2.2 AA; unique titles and descriptions; reduced motion honoured.
