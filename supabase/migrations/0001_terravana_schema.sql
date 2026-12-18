-- Terravana HQ: content and enquiries (phase 2, 18 Dec 2026).
-- Visitors read only published content and send enquiries through submit_enquiry();
-- they can never read enquiries. Admins (rows in public.admins) can do everything.
-- RLS is on for every table.

-- ── Admins ───────────────────────────────────────────────────
create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.admins where user_id = (select auth.uid()));
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create policy "Admins see the admin list" on public.admins
  for select to authenticated using ((select public.is_admin()));

-- ── Shared helpers ───────────────────────────────────────────
create or replace function public.touch_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

-- ── Services ─────────────────────────────────────────────────
-- kind: 'main' (the four led by the revamp plan), 'more' (the rest), 'visa' (visa services page).
create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  kind text not null default 'more' check (kind in ('main', 'more', 'visa')),
  title text not null check (length(title) between 1 and 120),
  summary text not null default '',
  body text not null default '',
  includes text[] not null default '{}',
  image_public_id text,
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Destinations ─────────────────────────────────────────────
create table public.destinations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(name) between 1 and 120),
  summary text not null default '',
  description text not null default '',
  starting_price_usd int check (starting_price_usd is null or starting_price_usd > 0),
  highlights text[] not null default '{}',
  image_public_id text,
  gallery_public_ids text[] not null default '{}',
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Packages ─────────────────────────────────────────────────
-- A null starting price shows as "Custom quote".
create table public.packages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category text not null check (category in ('visa', 'travel-visa', 'corporate')),
  name text not null check (length(name) between 1 and 120),
  summary text not null default '',
  includes text[] not null default '{}',
  starting_price_usd int check (starting_price_usd is null or starting_price_usd > 0),
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Experiences ──────────────────────────────────────────────
create table public.experiences (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null check (length(name) between 1 and 120),
  summary text not null default '',
  image_public_id text,
  position int not null default 0,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Testimonials and success stories (real ones only; hidden until published) ──
create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  kind text not null default 'travel' check (kind in ('travel', 'visa')),
  client_name text not null check (length(client_name) between 1 and 120),
  quote text not null check (length(quote) between 1 and 2000),
  destination text,
  detail text,
  photo_public_id text,
  position int not null default 0,
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Statistics (real figures only; a row can be published only once it has a value) ──
create table public.stats (
  id uuid primary key default gen_random_uuid(),
  label text not null check (length(label) between 1 and 80),
  value text check (value is null or length(value) between 1 and 20),
  position int not null default 0,
  published boolean not null default false check (not published or value is not null),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Journal articles ─────────────────────────────────────────
create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  category text not null default 'destinations' check (category in ('destinations', 'visa', 'planning')),
  title text not null check (length(title) between 1 and 200),
  excerpt text not null default '',
  body text not null default '',
  cover_public_id text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ── Enquiries ────────────────────────────────────────────────
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  full_name text not null check (length(full_name) between 1 and 120),
  email text not null check (length(email) between 3 and 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (phone is null or length(phone) <= 40),
  service text not null check (service in (
    'travel-planning', 'visa', 'flight-booking', 'hotel-reservations',
    'package', 'corporate', 'custom', 'other')),
  destination text check (destination is null or length(destination) <= 120),
  travel_dates text check (travel_dates is null or length(travel_dates) <= 120),
  travellers int check (travellers is null or travellers between 1 and 500),
  message text not null check (length(message) between 1 and 5000),
  source_path text check (source_path is null or length(source_path) <= 300),
  status text not null default 'new' check (status in ('new', 'in-progress', 'closed')),
  admin_notes text not null default ''
);
create index enquiries_created_at_idx on public.enquiries (created_at desc);
create index enquiries_email_created_idx on public.enquiries (lower(email), created_at desc);

-- ── updated_at triggers ──────────────────────────────────────
do $$
declare t text;
begin
  foreach t in array array['services','destinations','packages','experiences','testimonials','stats','posts','enquiries'] loop
    execute format('create trigger %I before update on public.%I for each row execute function public.touch_updated_at()', t || '_touch', t);
  end loop;
end $$;

-- ── RLS: published content is public; admins manage everything ──
do $$
declare t text;
begin
  foreach t in array array['services','destinations','packages','experiences','testimonials','stats','posts'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "Anyone reads published %s" on public.%I for select to anon, authenticated using (published or (select public.is_admin()))', t, t);
    execute format('create policy "Admins add %s" on public.%I for insert to authenticated with check ((select public.is_admin()))', t, t);
    execute format('create policy "Admins edit %s" on public.%I for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()))', t, t);
    execute format('create policy "Admins remove %s" on public.%I for delete to authenticated using ((select public.is_admin()))', t, t);
  end loop;
end $$;

alter table public.enquiries enable row level security;
create policy "Admins read enquiries" on public.enquiries
  for select to authenticated using ((select public.is_admin()));
create policy "Admins update enquiries" on public.enquiries
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins remove enquiries" on public.enquiries
  for delete to authenticated using ((select public.is_admin()));
-- No insert policy: visitors send enquiries only through submit_enquiry().

-- ── submit_enquiry: the one way in for visitors ──────────────
-- Trims and checks every field, and refuses more than 5 enquiries an hour from one email
-- (the website adds its own per-visitor limit and spam check in phase 6).
create or replace function public.submit_enquiry(
  p_full_name text,
  p_email text,
  p_phone text,
  p_service text,
  p_destination text,
  p_travel_dates text,
  p_travellers int,
  p_message text,
  p_source_path text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_email text := lower(trim(coalesce(p_email, '')));
  v_id uuid;
begin
  if (select count(*) from public.enquiries
      where lower(email) = v_email and created_at > now() - interval '1 hour') >= 5 then
    raise exception 'too_many_enquiries' using errcode = 'P0001';
  end if;

  insert into public.enquiries (
    full_name, email, phone, service, destination, travel_dates, travellers, message, source_path)
  values (
    trim(p_full_name),
    v_email,
    nullif(trim(coalesce(p_phone, '')), ''),
    p_service,
    nullif(trim(coalesce(p_destination, '')), ''),
    nullif(trim(coalesce(p_travel_dates, '')), ''),
    p_travellers,
    trim(p_message),
    nullif(trim(coalesce(p_source_path, '')), ''))
  returning id into v_id;

  return v_id;
end;
$$;
revoke all on function public.submit_enquiry(text, text, text, text, text, text, int, text, text) from public;
grant execute on function public.submit_enquiry(text, text, text, text, text, text, int, text, text) to anon, authenticated;
