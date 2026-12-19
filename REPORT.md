# Terravana HQ: launch report

19 December 2026. The new website compared with the old one, and what is still needed to go live.

## Scorecard

Google Lighthouse, mobile test (a mid-range phone on a slow 4G connection). Scores are out of 100. LCP is how long the main picture or heading takes to appear; Google's target is under 2.5 seconds.

| Page | Speed | Accessibility | Best practices | Search engines | LCP | Page weight |
|---|---|---|---|---|---|---|
| Home, old | 58 | 87 | 96 | 92 | 11.4 s | 1,607 KB |
| Home, new | **93** | **100** | **100** | **100** | **1.8 s** | **415 KB** |
| About, old | 72 | 92 | 96 | 100 | 4.4 s | 882 KB |
| About, new | **90** | **100** | **100** | **100** | **3.2 s** | **377 KB** |
| Destinations, old | 65 | 92 | 96 | 100 | 6.3 s | 3,684 KB |
| Destinations, new | **84** | **100** | **100** | **100** | **3.4 s** | **415 KB** |
| Contact, old | 64 | 95 | 96 | 100 | 7.0 s | 731 KB |
| Contact, new | **97** | **100** | **100** | **100** | **1.8 s** | **273 KB** |
| Africa (new page) | 84 | 100 | 100 | 100 | 2.3 s | 356 KB |

The old site was measured live; the new one on its finished build before hosting. Speed scores move a few points from one run to the next. No page shifts while loading on either site.

## What phase 9 added

- **Search engines.** Every page has its own title, description and preview picture, and tells Google its main address. Google gets a sitemap (20 pages, plus stories and articles as they are published) and is kept out of the admin and the thank-you page. The homepage describes Terravana as a travel agency, with opening hours, email, phone and social links. Every page carries its breadcrumb trail.
- **Link previews.** Sharing any page on WhatsApp, Facebook, LinkedIn or X shows the giraffe photo with the logo and "Travel made easy."
- **Old addresses.** Links to the old site keep working: about.html, contact.html and the other .html pages, /home, /visa, /blog, /testimonials and the old Visa processing page all forward to the new pages for good, so search ranking carries over.
- **Analytics with a cookie notice.** Google Analytics loads only after a visitor taps Accept. Decline loads nothing and removes any Analytics cookies. "Cookie settings" in the footer lets visitors change their mind. On phones the WhatsApp button waits until the visitor has chosen. All of this was tested with a stand-in Analytics ID.
- **Privacy policy.** The old site's policy, with hello@terravanahq.com, today's date, a short list of the services that run the site, and how to change cookie choices.
- **Safety.** Browsers are told to use only the secure address, not to load the site inside other sites, and not to guess file types. The server no longer says which software it runs. The admin is never stored in shared caches.
- **Error pages.** A calm "something went wrong" page in place of a blank screen.
- **Accessibility.** Every checked page passes the automated test with no problems: one main heading each, and readable contrast. The scroll-lit text on the homepage and About now starts bright enough to read before it lights up. Every page was checked at phone, tablet and laptop widths with no sideways scrolling. 83 internal links checked, none broken.

## Still imperfect

- **About and Destinations LCP (3.2–3.4 s).** The large heading first appears at about 1 second, then redraws once the Inter font arrives. Making it faster would mean sometimes showing a plain font on a slow first visit, which would change the look. Real visitors on a fast host should see it sooner than the test does.
- **Privacy policy** is the old site's text. A short legal review is worth doing before launch.

## Needed from you to go live

1. **Hosting and domain.** Choose where the site runs. I recommend **Vercel** (made by the team behind Next.js, which the site is built on): free security certificates that renew themselves, and the domain is pointed there from Namecheap in a few minutes. This also fixes the old site's certificate problem: it uses the web host's shared certificate, so many visitors see a "not secure" warning today.
2. **Keys** in the host's settings, the same as in `.env.local`: the Supabase service key, the Resend key, the sender address, and `NEXT_PUBLIC_SITE_URL=https://terravanahq.com`. Add a Google Analytics ID if you want visitor numbers. Cloudinary's cloud name and upload preset are needed for photo uploads in the admin.
3. **Email sending.** Verify terravanahq.com in Resend so enquiry emails come from hello@terravanahq.com.
4. **Your admin account.** Create a user in Supabase (Authentication → Users) and tell me the email, and I will add it to the admins list. Then turn off public sign-ups in Supabase and set the site address under Authentication → URL configuration, so password-reset links work.
5. **Terms.** The footer has no Terms link until you send your terms and conditions.
6. **Content, whenever ready.** TikTok link, real figures, client stories and visa successes, journal articles, and your own trip photos.
