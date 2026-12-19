# Terravana HQ: build plan

Agreed with the owner on 18 Dec 2026. Each phase ends with lint, build and a local commit, then a short report; the next phase starts only on the owner's go-ahead. Nothing is pushed unless the owner says "push".

## The site

| Page | What it holds | Content from |
|---|---|---|
| Home | Photo hero with Plan Your Trip, Start Your Application, Speak to an Expert; the four main services; packages; destinations by region; how it works; why choose Terravana; statistics*; testimonials*; latest articles* | Old site + revamp plan |
| Services | Flight Booking, Hotel Reservations, Visa Processing, Travel Planning first, then the rest (concierge, corporate, experiences, insurance, custom) | Old site |
| Service pages | One page each for the four main services: what is included, how to start, one enquiry button | Old site |
| Visa services | Visa types, the five-step process, the "no guaranteed approval" note, visa + travel combos | Old site |
| Packages | Visa-only, travel + visa and corporate packages side by side to compare; "custom quote" or "starting from" | Old site |
| Destinations | Six regions with photos and "Starting from" prices (Africa $4,500, Europe $3,800, Middle East $5,200, Islands $4,200, Asia $3,500, Americas $4,900) | Old site, prices confirmed |
| Destination pages | Gallery, what to expect, sample experiences, starting price box with "Plan this trip" | Old site; more detail when the owner sends it |
| Experiences | Luxury getaways, wellness retreats, cultural escapes, adventure, group, custom | Old site |
| Corporate & private | Corporate services and private clients | Old site |
| How it works | Five steps from vision to journey | Old site |
| About | Story, mission, philosophy, values, who we serve | Old site |
| Stories* | Client testimonials and visa success stories | Owner, when ready |
| Journal* | Articles on destinations, visas and travel planning | Owner, when ready |
| Contact / Plan your trip | Enquiry form (name, email, phone/WhatsApp, service, destination, travel dates, travellers, message), WhatsApp, email, hours | Old site |
| Privacy, Terms, Page not found | Legal text; hello@terravanahq.com | Old site |

\* Hidden until real content exists. No invented numbers, quotes or articles.

**The three homepage buttons:** Plan Your Trip opens the enquiry form set to travel planning; Start Your Application opens it set to visa services; Speak to an Expert opens WhatsApp with a short pre-filled message.

**On every page:** header with the logo, menu, social links and a Plan Your Trip button; a floating WhatsApp button; a footer with services, company links, contact details, Instagram, Facebook and TikTok.

**Admin (signed-in owner only):** read and answer enquiries; edit destinations, packages, testimonials, statistics and articles; upload photos (Cloudinary).

## Phases

0. **Setup** (done 18 Dec 2026): Next.js, Supabase helpers, GSAP, tests, brief.
1. **Design system and layout:** yellow and black colours, Plus Jakarta Sans and Cormorant Garamond, buttons, cards; header with mobile menu, footer, floating WhatsApp button, page-not-found page. Checked at phone, tablet and laptop widths.
2. **Database** (done 18 Dec 2026): a Supabase project for Terravana; tables for services, packages, destinations, testimonials, statistics, articles and enquiries, each locked down so visitors can only read published content and send enquiries; filled with the old site's content.
3. **Homepage** (done 19 Dec 2026, in the vita-travel look): every section above, with motion kept calm and fast.
4. **Service pages** (done 19 Dec 2026): Services, Flight booking, Hotel reservations and Travel planning (Visa processing goes to Visa services), Visa services, Packages, Experiences, Corporate & private, How it works, About, all in the old site's words.
5. **Destinations** (done 19 Dec 2026): the Destinations page and a page per region with a price box (Plan this trip, Speak to an Expert), what to expect, ways to travel and other destinations. Photo galleries wait for the owner's trip photos (phase 8 admin).
6. **Enquiries** (done 19 Dec 2026): the Contact page form (name, email, phone/WhatsApp, service, destination, travel dates, travellers, message) with the service and destination chosen from each button; spam checks (hidden field, minimum time, 5 tries per 10 minutes per visitor, 5 an hour per email in the database, link spam); a thank-you page; an alert to hello@terravanahq.com (reply goes to the visitor) and a confirmation to the visitor through Resend. Goes live once the owner adds SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY and EMAIL_FROM.
7. **Stories and Journal** (done 19 Dec 2026): Client stories (travel and visa success) and the Journal (destinations, visa guides, travel planning) with a page per article; the homepage sections and footer links appear once the first real ones are published; while empty, each page shows one next step and stays out of search results.
8. **Admin** (done 19 Dec 2026): /admin with sign-in (email and password, reset by email), only for accounts in the admins list (others see page not found); Overview with new enquiries and what is still to set up; the enquiries inbox with status, team notes and reply by email or WhatsApp; editing for destinations (price, highlights, photo, gallery), services, packages, experiences, client stories, articles and figures, with changes on the website straight away; photo uploads through Cloudinary once it is set up.
9. **Polish and launch** (done 19 Dec 2026, see REPORT.md; going live waits on hosting and keys): search engine set-up, sitemap, social previews, analytics with a cookie notice, accessibility and speed checks, old page addresses sent to the new ones, the domain and a valid security certificate, then a before-and-after report.

## Waiting on the owner (not blocking)
TikTok link; real statistics; testimonials and visa success stories; trip photos (licensed stock in the meantime, if approved); hosting choice; any destination detail beyond the old site.
