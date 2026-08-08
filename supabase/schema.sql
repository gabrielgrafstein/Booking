-- Run this in Supabase: SQL Editor > New query > paste > Run

create extension if not exists "uuid-ossp";

-- Dates you've explicitly blocked off (already booked, traveling, unavailable, etc.)
create table if not exists blocked_dates (
  id uuid primary key default uuid_generate_v4(),
  date date not null unique,
  reason text,
  created_at timestamptz default now()
);

-- Booking requests coming in from the site
create table if not exists bookings (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  phone text,
  event_date date not null,
  event_type text, -- e.g. "club night", "wedding", "college event", "private party"
  city text not null,
  state text,
  country text default 'USA',
  guest_count integer,
  notes text,
  quoted_amount numeric(10,2),
  deposit_amount numeric(10,2),
  status text not null default 'pending', -- pending | approved | declined | deposit_paid | confirmed | completed | cancelled
  stripe_checkout_session_id text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Approved, public-facing testimonials
create table if not exists testimonials (
  id uuid primary key default uuid_generate_v4(),
  author_name text not null,
  event_context text, -- e.g. "IU Formal 2025"
  quote text not null,
  rating integer check (rating between 1 and 5) default 5,
  approved boolean default false,
  created_at timestamptz default now()
);

-- Zone-based rate card used to generate instant quotes
-- Edit these rows directly in Supabase to tune your pricing
create table if not exists rate_zones (
  id uuid primary key default uuid_generate_v4(),
  zone_name text not null, -- e.g. "LA / West Coast", "Midwest", "East Coast", "Fly-in / International"
  base_fee numeric(10,2) not null,        -- your performance fee, flat
  travel_estimate numeric(10,2) not null, -- rough flight+ground avg for this zone
  hotel_per_night numeric(10,2) not null default 150,
  states text[] -- state/region codes that map to this zone, e.g. ARRAY['CA','NV','AZ','OR','WA']
);

-- Basic Row Level Security: public can insert bookings + read approved testimonials,
-- everything else stays locked to you (via the service role key on the server).
alter table bookings enable row level security;
alter table testimonials enable row level security;
alter table blocked_dates enable row level security;
alter table rate_zones enable row level security;

create policy "Public can insert a booking"
  on bookings for insert
  to anon
  with check (true);

create policy "Public can read approved testimonials"
  on testimonials for select
  to anon
  using (approved = true);

create policy "Public can read blocked dates"
  on blocked_dates for select
  to anon
  using (true);

create policy "Public can read rate zones"
  on rate_zones for select
  to anon
  using (true);

-- Seed a starting rate card — adjust these numbers to your real pricing
insert into rate_zones (zone_name, base_fee, travel_estimate, hotel_per_night, states) values
  ('LA / West Coast', 500, 0, 0, ARRAY['CA','NV','AZ','OR','WA']),
  ('Midwest', 800, 350, 140, ARRAY['IN','IL','OH','MI','WI','KY','MO']),
  ('East Coast', 1000, 450, 180, ARRAY['NY','NJ','MA','PA','FL','GA','NC','VA']),
  ('Fly-in / Other', 1200, 550, 160, ARRAY[]::text[]);
