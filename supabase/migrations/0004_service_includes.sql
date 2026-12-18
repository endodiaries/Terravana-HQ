-- What's included on the service pages (phase 4, 19 Dec 2026), from the old site's own words:
-- the Services page ("Flight & Transport", "Accommodation & Logistics", "Travel Planning & Curation")
-- and the About page ("We handle the full journey, from visa advisory ... on-ground concierge services").
update public.services set includes = array[
  'Flight booking', 'Airport transfers', 'Ground transportation', 'Inter-city travel coordination'
] where slug = 'flight-booking';

update public.services set includes = array[
  'Handpicked properties matching your standards', 'Booking and confirmations', 'Special requests handled'
] where slug = 'hotel-reservations';

update public.services set includes = array[
  'Complete itinerary design tailored to your preferences',
  'Research, planning, and coordination of every aspect',
  'Accommodation, flights, and on-ground concierge services'
] where slug = 'travel-planning';
