-- Terravana HQ: content from the old terravanahq.com (owner's own words, 18 Dec 2026).
-- Titles of the four main services follow the owner's revamp plan; their text is the old site's.
-- Destination prices were confirmed by the owner on 18 Dec 2026. Nothing here is invented:
-- testimonials and articles stay empty, and statistics wait for the owner's real figures.

-- ── Services ─────────────────────────────────────────────────
insert into public.services (slug, kind, title, summary, position) values
  ('flight-booking', 'main', 'Flight Booking',
   'Flight booking, airport transfers, ground transportation, and inter-city travel coordination.', 1),
  ('hotel-reservations', 'main', 'Hotel Reservations',
   'Handpicked properties matching your standards. Booking, confirmations, and special requests handled.', 2),
  ('visa-processing', 'main', 'Visa Processing',
   'Clear guidance on requirements, eligibility checks, and documentation support.', 3),
  ('travel-planning', 'main', 'Travel Planning',
   'Complete itinerary design tailored to your preferences. We research, plan, and coordinate every aspect.', 4),
  ('corporate-group-travel', 'more', 'Corporate & Group Travel',
   'Executive travel, corporate retreats, team bonding, and group coordination.', 5),
  ('concierge-on-trip-support', 'more', 'Concierge & On-Trip Support',
   '24/7 support during your journey. Reservations, changes, and seamless assistance.', 6),
  ('lifestyle-experience-design', 'more', 'Lifestyle Experience Design',
   'Wellness retreats, cultural immersions, adventure activities, and celebrations.', 7),
  ('custom-requests', 'more', 'Custom Requests',
   'Special arrangements, unique experiences, and personalized touches. If you imagine it, we''ll make it happen.', 8),
  ('travel-insurance', 'more', 'Travel Insurance',
   'Comprehensive protection plans ensuring peace of mind throughout your journey.', 9);

-- Visa services page
insert into public.services (slug, kind, title, summary, position) values
  ('tourist-visas', 'visa', 'Tourist Visas',
   'Guidance and support for tourist visa applications, requirements, documentation, and application process.', 1),
  ('business-visas', 'visa', 'Business Visas',
   'Documentation support for meetings, conferences, and corporate activities with full compliance.', 2),
  ('study-visas', 'visa', 'Study Visas',
   'Short-term programs, exchange programs, and educational travel documentation assistance.', 3),
  ('transit-visas', 'visa', 'Transit Visas',
   'Guidance on transit requirements for layovers and connecting flights.', 4),
  ('eligibility-checks', 'visa', 'Eligibility Checks',
   'Comprehensive eligibility assessment before you apply, profile, travel history, and documentation review.', 5),
  ('documentation-support', 'visa', 'Documentation Support',
   'Complete checklists, form guidance, and thorough review of all application materials.', 6),
  ('appointment-booking', 'visa', 'Appointment Booking',
   'Scheduling assistance, interview preparation, and biometric appointment support.', 7),
  ('multi-country-advisory', 'visa', 'Multi-Country Advisory',
   'Coordinated visa support for multi-destination trips requiring multiple visas.', 8),
  ('renewal-extension', 'visa', 'Renewal & Extension',
   'Visa renewal guidance and extension process support.', 9);

-- ── Destinations ─────────────────────────────────────────────
insert into public.destinations (slug, name, summary, starting_price_usd, position) values
  ('africa', 'Africa', 'Safari experiences, cultural immersions, luxury lodges', 4500, 1),
  ('europe', 'Europe', 'Historic cities, cultural escapes, luxury experiences', 3800, 2),
  ('middle-east', 'Middle East', 'Luxury resorts, cultural heritage, modern experiences', 5200, 3),
  ('island-destinations', 'Island Destinations', 'Tropical getaways, beach resorts, island experiences', 4200, 4),
  ('asia', 'Asia', 'Cultural diversity, luxury experiences, adventure', 3500, 5),
  ('the-americas', 'The Americas', 'Diverse landscapes, cultural experiences, luxury travel', 4900, 6);

-- ── Packages (all "custom quote" on the old site) ────────────
insert into public.packages (slug, category, name, includes, position) values
  ('tourist-visa-support', 'visa', 'Tourist Visa Support',
   array['Eligibility assessment', 'Document checklist & review', 'Application form guidance', 'Appointment booking', 'Follow-up support'], 1),
  ('business-visa-support', 'visa', 'Business Visa Support',
   array['Business eligibility check', 'Corporate documentation', 'Application guidance', 'Appointment coordination', 'Ongoing support'], 2),
  ('multi-country-advisory', 'visa', 'Multi-Country Advisory',
   array['Multi-destination planning', 'Requirement coordination', 'Timeline planning', 'Documentation support', 'Application support'], 3),
  ('visa-flight-hotel', 'travel-visa', 'Visa + Flight + Hotel',
   array['Visa advisory & support', 'Flight booking', 'Accommodation selection', 'Travel itinerary', '24/7 concierge'], 4),
  ('visa-luxury-getaway', 'travel-visa', 'Visa + Luxury Getaway',
   array['Visa & documentation', 'Luxury accommodation', 'Premium experiences', 'Exclusive access', 'Personal concierge'], 5),
  ('visa-group-travel', 'travel-visa', 'Visa + Group Travel',
   array['Group visa coordination', 'Group accommodation', 'Coordinated activities', 'Group logistics', 'Group coordinator'], 6),
  ('executive-visa-travel', 'corporate', 'Executive Visa & Travel',
   array['Business visa support', 'Executive travel planning', 'Premium accommodation', 'Priority support'], 7),
  ('corporate-retreat-package', 'corporate', 'Corporate Retreat Package',
   array['Group visa coordination', 'Retreat planning', 'Team activities', 'Group logistics'], 8);

update public.packages set summary = 'Complete travel package including visa support, flight booking, and accommodation. One point of contact.' where slug = 'visa-flight-hotel';
update public.packages set summary = 'Premium travel with visa support. Documentation handled while we curate your luxury experience.' where slug = 'visa-luxury-getaway';
update public.packages set summary = 'Group coordination with visa support for all participants. Seamless documentation and logistics.' where slug = 'visa-group-travel';

-- ── Experiences ──────────────────────────────────────────────
insert into public.experiences (slug, name, summary, position) values
  ('luxury-getaways', 'Luxury Getaways', 'Premium accommodations, exclusive access, personalized service', 1),
  ('wellness-retreats', 'Wellness Retreats', 'Restore, recharge & reconnect, mind, body, spirit', 2),
  ('cultural-escapes', 'Cultural Escapes', 'Connect with destinations on a deeper, meaningful level', 3),
  ('adventure-experiences', 'Adventure Experiences', 'Push boundaries while maintaining safety and comfort', 4),
  ('private-group-travel', 'Private Group Travel', 'Seamless group coordination, focus on connection', 5),
  ('custom-experiences', 'Custom Experiences', 'No templates. No shortcuts. Your ideal journey, realized.', 6);

-- ── Statistics: the revamp plan's five, waiting for real figures ──
-- Only support availability is known (the old site's "24/7 Concierge Support"); the section
-- stays hidden until the owner adds the others.
insert into public.stats (label, value, position, published) values
  ('Clients served', null, 1, false),
  ('Trips curated', null, 2, false),
  ('Countries covered', null, 3, false),
  ('Years of experience', null, 4, false),
  ('Support availability', '24/7', 5, false);
