create extension if not exists pgcrypto;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Profiles and roles
create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer',
  preferred_language text not null default 'en' check (preferred_language in ('fa', 'en', 'de')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  role text not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);

-- Restaurant core
create table if not exists public.restaurant_locations (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  legal_name text,
  phone text,
  email text,
  address_line text,
  city text,
  postal_code text,
  country_code text not null default 'DE',
  google_map_url text,
  timezone text not null default 'Europe/Berlin',
  currency_code text not null default 'EUR',
  supports_delivery boolean not null default true,
  supports_pickup boolean not null default true,
  supports_dine_in boolean not null default true,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.restaurant_hours (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.restaurant_locations(id) on delete cascade,
  day_of_week int not null check (day_of_week between 0 and 6),
  opens_at time,
  closes_at time,
  is_closed boolean not null default false,
  service_label text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (location_id, day_of_week, service_label)
);

create table if not exists public.service_windows (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.restaurant_locations(id) on delete cascade,
  service_key text not null,
  label text not null,
  starts_at time not null,
  ends_at time not null,
  max_covers int,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (location_id, service_key)
);

-- Menu
create table if not exists public.menu_categories (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.restaurant_locations(id) on delete cascade,
  slug text not null,
  internal_name text not null,
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (location_id, slug)
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.menu_categories(id) on delete cascade,
  slug text not null,
  sku text,
  internal_name text not null,
  short_description text,
  long_description text,
  price numeric(10,2) not null,
  compare_at_price numeric(10,2),
  image_url text,
  prep_time_minutes int,
  calories int,
  is_active boolean not null default true,
  is_featured boolean not null default false,
  available_for_delivery boolean not null default true,
  available_for_pickup boolean not null default true,
  available_for_dine_in boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (category_id, slug)
);

create table if not exists public.menu_item_variants (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references public.menu_items(id) on delete cascade,
  variant_name text not null,
  price_delta numeric(10,2) not null default 0,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.menu_item_tags (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references public.menu_items(id) on delete cascade,
  tag_key text not null,
  tag_label text not null,
  created_at timestamptz not null default now(),
  unique (menu_item_id, tag_key)
);

create table if not exists public.allergens (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  label text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.menu_item_allergens (
  id uuid primary key default gen_random_uuid(),
  menu_item_id uuid not null references public.menu_items(id) on delete cascade,
  allergen_id uuid not null references public.allergens(id) on delete cascade,
  unique (menu_item_id, allergen_id)
);

-- Dining room
create table if not exists public.dining_areas (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.restaurant_locations(id) on delete cascade,
  name text not null,
  area_type text not null default 'main_hall',
  min_capacity int,
  max_capacity int,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.dining_tables (
  id uuid primary key default gen_random_uuid(),
  area_id uuid not null references public.dining_areas(id) on delete cascade,
  label text not null,
  seats_count int not null,
  min_party_size int,
  max_party_size int,
  is_active boolean not null default true,
  pos_x numeric(8,2),
  pos_y numeric(8,2),
  shape text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (area_id, label)
);

-- Guests and addresses
create table if not exists public.guests (
  id uuid primary key default gen_random_uuid(),
  auth_user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  email text,
  phone text not null,
  preferred_language text check (preferred_language in ('fa', 'en', 'de')),
  marketing_opt_in boolean not null default false,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.customer_addresses (
  id uuid primary key default gen_random_uuid(),
  guest_id uuid not null references public.guests(id) on delete cascade,
  label text,
  address_line text not null,
  city text,
  postal_code text,
  country_code text default 'DE',
  delivery_note text,
  is_default boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Reservations
create table if not exists public.reservation_sources (
  id uuid primary key default gen_random_uuid(),
  source_key text not null unique,
  label text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.restaurant_locations(id) on delete cascade,
  guest_id uuid references public.guests(id) on delete set null,
  source_id uuid references public.reservation_sources(id) on delete set null,
  service_window_id uuid references public.service_windows(id) on delete set null,
  status text not null default 'pending',
  confirmation_code text not null unique,
  occasion_type text,
  guest_count int not null check (guest_count > 0),
  reservation_date date not null,
  reservation_time time not null,
  duration_minutes int not null default 90,
  dietary_notes text,
  special_request text,
  internal_note text,
  deposit_amount numeric(10,2),
  deposit_status text default 'not_required',
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reservation_tables (
  id uuid primary key default gen_random_uuid(),
  reservation_id uuid not null references public.reservations(id) on delete cascade,
  table_id uuid not null references public.dining_tables(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (reservation_id, table_id)
);

create table if not exists public.waitlist_entries (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.restaurant_locations(id) on delete cascade,
  guest_id uuid references public.guests(id) on delete set null,
  guest_name text not null,
  phone text not null,
  guest_count int not null,
  desired_date date not null,
  desired_time time,
  notes text,
  status text not null default 'waiting',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Orders and payments
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  location_id uuid not null references public.restaurant_locations(id) on delete cascade,
  guest_id uuid references public.guests(id) on delete set null,
  order_number text not null unique,
  order_type text not null check (order_type in ('delivery', 'pickup', 'dine_in')),
  source text not null default 'website',
  order_status text not null default 'pending',
  payment_status text not null default 'pending',
  payment_method text not null default 'online',
  table_id uuid references public.dining_tables(id) on delete set null,
  subtotal_amount numeric(10,2) not null default 0,
  discount_amount numeric(10,2) not null default 0,
  delivery_fee numeric(10,2) not null default 0,
  service_fee numeric(10,2) not null default 0,
  total_amount numeric(10,2) not null default 0,
  requested_for timestamptz,
  delivery_address text,
  customer_note text,
  internal_note text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  menu_item_id uuid references public.menu_items(id) on delete set null,
  item_name text not null,
  variant_name text,
  quantity int not null check (quantity > 0),
  unit_price numeric(10,2) not null,
  total_price numeric(10,2) not null,
  special_instructions text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete cascade,
  reservation_id uuid references public.reservations(id) on delete cascade,
  provider text,
  provider_reference text,
  amount numeric(10,2) not null,
  currency_code text not null default 'EUR',
  status text not null default 'pending',
  payment_method text,
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  status text not null,
  note text,
  changed_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

-- Content and translations
create table if not exists public.content_blocks (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id uuid,
  namespace text not null,
  key text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.translations (
  id uuid primary key default gen_random_uuid(),
  namespace text not null,
  key text not null,
  lang text not null check (lang in ('fa', 'en', 'de')),
  value text not null,
  entity_id uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_menu_categories_location on public.menu_categories(location_id);
create index if not exists idx_menu_items_category on public.menu_items(category_id);
create index if not exists idx_reservations_location_date on public.reservations(location_id, reservation_date);
create index if not exists idx_orders_location_created_at on public.orders(location_id, created_at desc);
create index if not exists idx_order_items_order on public.order_items(order_id);
create index if not exists idx_guests_phone on public.guests(phone);

drop trigger if exists trg_users_updated_at on public.users;
create trigger trg_users_updated_at before update on public.users for each row execute function public.set_updated_at();
drop trigger if exists trg_locations_updated_at on public.restaurant_locations;
create trigger trg_locations_updated_at before update on public.restaurant_locations for each row execute function public.set_updated_at();
drop trigger if exists trg_hours_updated_at on public.restaurant_hours;
create trigger trg_hours_updated_at before update on public.restaurant_hours for each row execute function public.set_updated_at();
drop trigger if exists trg_service_windows_updated_at on public.service_windows;
create trigger trg_service_windows_updated_at before update on public.service_windows for each row execute function public.set_updated_at();
drop trigger if exists trg_menu_categories_updated_at on public.menu_categories;
create trigger trg_menu_categories_updated_at before update on public.menu_categories for each row execute function public.set_updated_at();
drop trigger if exists trg_menu_items_updated_at on public.menu_items;
create trigger trg_menu_items_updated_at before update on public.menu_items for each row execute function public.set_updated_at();
drop trigger if exists trg_menu_item_variants_updated_at on public.menu_item_variants;
create trigger trg_menu_item_variants_updated_at before update on public.menu_item_variants for each row execute function public.set_updated_at();
drop trigger if exists trg_dining_areas_updated_at on public.dining_areas;
create trigger trg_dining_areas_updated_at before update on public.dining_areas for each row execute function public.set_updated_at();
drop trigger if exists trg_dining_tables_updated_at on public.dining_tables;
create trigger trg_dining_tables_updated_at before update on public.dining_tables for each row execute function public.set_updated_at();
drop trigger if exists trg_guests_updated_at on public.guests;
create trigger trg_guests_updated_at before update on public.guests for each row execute function public.set_updated_at();
drop trigger if exists trg_customer_addresses_updated_at on public.customer_addresses;
create trigger trg_customer_addresses_updated_at before update on public.customer_addresses for each row execute function public.set_updated_at();
drop trigger if exists trg_reservations_updated_at on public.reservations;
create trigger trg_reservations_updated_at before update on public.reservations for each row execute function public.set_updated_at();
drop trigger if exists trg_waitlist_entries_updated_at on public.waitlist_entries;
create trigger trg_waitlist_entries_updated_at before update on public.waitlist_entries for each row execute function public.set_updated_at();
drop trigger if exists trg_orders_updated_at on public.orders;
create trigger trg_orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
drop trigger if exists trg_order_items_updated_at on public.order_items;
create trigger trg_order_items_updated_at before update on public.order_items for each row execute function public.set_updated_at();
drop trigger if exists trg_payments_updated_at on public.payments;
create trigger trg_payments_updated_at before update on public.payments for each row execute function public.set_updated_at();
drop trigger if exists trg_content_blocks_updated_at on public.content_blocks;
create trigger trg_content_blocks_updated_at before update on public.content_blocks for each row execute function public.set_updated_at();
drop trigger if exists trg_translations_updated_at on public.translations;
create trigger trg_translations_updated_at before update on public.translations for each row execute function public.set_updated_at();

alter table public.users enable row level security;
alter table public.user_roles enable row level security;
alter table public.restaurant_locations enable row level security;
alter table public.restaurant_hours enable row level security;
alter table public.service_windows enable row level security;
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.menu_item_variants enable row level security;
alter table public.menu_item_tags enable row level security;
alter table public.allergens enable row level security;
alter table public.menu_item_allergens enable row level security;
alter table public.dining_areas enable row level security;
alter table public.dining_tables enable row level security;
alter table public.guests enable row level security;
alter table public.customer_addresses enable row level security;
alter table public.reservation_sources enable row level security;
alter table public.reservations enable row level security;
alter table public.reservation_tables enable row level security;
alter table public.waitlist_entries enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.order_status_history enable row level security;
alter table public.content_blocks enable row level security;
alter table public.translations enable row level security;

drop policy if exists "public can read active locations" on public.restaurant_locations;
create policy "public can read active locations" on public.restaurant_locations for select using (is_active = true);
drop policy if exists "public can read hours" on public.restaurant_hours;
create policy "public can read hours" on public.restaurant_hours for select using (true);
drop policy if exists "public can read service windows" on public.service_windows;
create policy "public can read service windows" on public.service_windows for select using (true);
drop policy if exists "public can read active categories" on public.menu_categories;
create policy "public can read active categories" on public.menu_categories for select using (is_active = true);
drop policy if exists "public can read active menu items" on public.menu_items;
create policy "public can read active menu items" on public.menu_items for select using (is_active = true);
drop policy if exists "public can read menu variants" on public.menu_item_variants;
create policy "public can read menu variants" on public.menu_item_variants for select using (true);
drop policy if exists "public can read menu tags" on public.menu_item_tags;
create policy "public can read menu tags" on public.menu_item_tags for select using (true);
drop policy if exists "public can read allergens" on public.allergens;
create policy "public can read allergens" on public.allergens for select using (true);
drop policy if exists "public can read item allergens" on public.menu_item_allergens;
create policy "public can read item allergens" on public.menu_item_allergens for select using (true);
drop policy if exists "public can create guests" on public.guests;
create policy "public can create guests" on public.guests for insert with check (true);
drop policy if exists "public can create addresses" on public.customer_addresses;
create policy "public can create addresses" on public.customer_addresses for insert with check (true);
drop policy if exists "public can create reservations" on public.reservations;
create policy "public can create reservations" on public.reservations for insert with check (true);
drop policy if exists "public can create waitlist entries" on public.waitlist_entries;
create policy "public can create waitlist entries" on public.waitlist_entries for insert with check (true);
drop policy if exists "public can create orders" on public.orders;
create policy "public can create orders" on public.orders for insert with check (true);
drop policy if exists "public can create order items" on public.order_items;
create policy "public can create order items" on public.order_items for insert with check (true);
drop policy if exists "public can create payments" on public.payments;
create policy "public can create payments" on public.payments for insert with check (true);
drop policy if exists "public can read reservation sources" on public.reservation_sources;
create policy "public can read reservation sources" on public.reservation_sources for select using (true);
drop policy if exists "authenticated staff manage all restaurant data" on public.restaurant_locations;
create policy "authenticated staff manage all restaurant data" on public.restaurant_locations for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage hours" on public.restaurant_hours;
create policy "authenticated staff manage hours" on public.restaurant_hours for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage service windows" on public.service_windows;
create policy "authenticated staff manage service windows" on public.service_windows for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage categories" on public.menu_categories;
create policy "authenticated staff manage categories" on public.menu_categories for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage items" on public.menu_items;
create policy "authenticated staff manage items" on public.menu_items for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage variants" on public.menu_item_variants;
create policy "authenticated staff manage variants" on public.menu_item_variants for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage item tags" on public.menu_item_tags;
create policy "authenticated staff manage item tags" on public.menu_item_tags for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage item allergens" on public.menu_item_allergens;
create policy "authenticated staff manage item allergens" on public.menu_item_allergens for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage dining areas" on public.dining_areas;
create policy "authenticated staff manage dining areas" on public.dining_areas for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage dining tables" on public.dining_tables;
create policy "authenticated staff manage dining tables" on public.dining_tables for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage guests" on public.guests;
create policy "authenticated staff manage guests" on public.guests for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage addresses" on public.customer_addresses;
create policy "authenticated staff manage addresses" on public.customer_addresses for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage reservation sources" on public.reservation_sources;
create policy "authenticated staff manage reservation sources" on public.reservation_sources for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage reservations" on public.reservations;
create policy "authenticated staff manage reservations" on public.reservations for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage reservation tables" on public.reservation_tables;
create policy "authenticated staff manage reservation tables" on public.reservation_tables for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage waitlist" on public.waitlist_entries;
create policy "authenticated staff manage waitlist" on public.waitlist_entries for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage orders" on public.orders;
create policy "authenticated staff manage orders" on public.orders for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage order items" on public.order_items;
create policy "authenticated staff manage order items" on public.order_items for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage payments" on public.payments;
create policy "authenticated staff manage payments" on public.payments for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage order history" on public.order_status_history;
create policy "authenticated staff manage order history" on public.order_status_history for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage content blocks" on public.content_blocks;
create policy "authenticated staff manage content blocks" on public.content_blocks for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage translations" on public.translations;
create policy "authenticated staff manage translations" on public.translations for all to authenticated using (true) with check (true);
drop policy if exists "authenticated staff manage users" on public.users;
create policy "authenticated staff manage users" on public.users for all to authenticated using (auth.uid() = id or true) with check (true);
drop policy if exists "authenticated staff manage user roles" on public.user_roles;
create policy "authenticated staff manage user roles" on public.user_roles for all to authenticated using (true) with check (true);

insert into public.restaurant_locations (
  slug,
  name,
  legal_name,
  phone,
  email,
  address_line,
  city,
  postal_code,
  country_code,
  google_map_url,
  supports_delivery,
  supports_pickup,
  supports_dine_in
)
values (
  'main-berlin',
  'Ember & Olive',
  'Ember & Olive GmbH',
  '+49 30 1234 5678',
  'hello@emberandolive.com',
  'Rosenthaler Str. 18',
  'Berlin',
  '10119',
  'DE',
  'https://maps.google.com/?q=Rosenthaler+Str.+18+Berlin',
  true,
  true,
  true
)
on conflict (slug) do nothing;

insert into public.reservation_sources (source_key, label)
values
  ('website', 'Website'),
  ('phone', 'Phone'),
  ('walk_in', 'Walk-in'),
  ('instagram', 'Instagram'),
  ('google', 'Google')
on conflict (source_key) do nothing;
