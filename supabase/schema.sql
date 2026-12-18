create extension if not exists pgcrypto;

create table if not exists public.products (
  id text primary key,
  name text not null,
  description text not null default '',
  category text not null,
  price integer not null check (price >= 0),
  image text not null default '',
  stock integer not null default 0 check (stock >= 0),
  available boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  guest_name text not null check (char_length(guest_name) between 2 and 120),
  email text not null check (char_length(email) <= 254),
  visit_date date not null,
  visit_time time not null,
  guests integer not null check (guests between 1 and 20),
  note text not null default '' check (char_length(note) <= 500),
  status text not null default 'Baru' check (status in ('Baru', 'Dikonfirmasi', 'Selesai', 'Dibatalkan')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 120),
  customer_email text not null check (char_length(customer_email) <= 254),
  customer_phone text not null check (char_length(customer_phone) between 8 and 20),
  total integer not null check (total >= 0),
  status text not null default 'Baru' check (status in ('Baru', 'Diproses', 'Selesai', 'Dibatalkan')),
  created_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text not null references public.products(id),
  product_name text not null,
  unit_price integer not null check (unit_price >= 0),
  quantity integer not null check (quantity between 1 and 20),
  temperature text not null check (temperature in ('hot', 'iced'))
);

alter table public.products enable row level security;
alter table public.reservations enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products" on public.products for select to anon, authenticated using (true);

drop policy if exists "Admins manage products" on public.products;
create policy "Admins manage products" on public.products for all to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Public can request reservations" on public.reservations;
create policy "Public can request reservations" on public.reservations for insert to anon, authenticated with check (true);

drop policy if exists "Admins read reservations" on public.reservations;
create policy "Admins read reservations" on public.reservations for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins manage reservations" on public.reservations;
create policy "Admins manage reservations" on public.reservations for update to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins read orders" on public.orders;
create policy "Admins read orders" on public.orders for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins update orders" on public.orders;
create policy "Admins update orders" on public.orders for update to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
  with check ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

drop policy if exists "Admins read order items" on public.order_items;
create policy "Admins read order items" on public.order_items for select to authenticated
  using ((select auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');

grant select on public.products to anon, authenticated;
grant insert on public.reservations to anon, authenticated;
grant select, update on public.reservations to authenticated;
grant select, update on public.orders to authenticated;
grant select on public.order_items to authenticated;

create or replace function public.create_cafe_order(
  p_customer_name text,
  p_customer_email text,
  p_customer_phone text,
  p_items jsonb
)
returns uuid
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  item jsonb;
  product_row public.products%rowtype;
  order_id uuid;
  quantity integer;
  order_total integer := 0;
begin
  if char_length(trim(p_customer_name)) not between 2 and 120
    or char_length(trim(p_customer_email)) not between 3 and 254
    or p_customer_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    or char_length(trim(p_customer_phone)) not between 8 and 20
    or p_customer_phone !~ '^[0-9+() -]+$'
    or jsonb_typeof(p_items) <> 'array'
    or jsonb_array_length(p_items) not between 1 and 30 then
    raise exception 'Data pesanan tidak valid';
  end if;

  for item in select value from jsonb_array_elements(p_items) loop
    if item->>'product_id' is null
      or item->>'product_id' !~ '^[a-zA-Z0-9_-]{1,80}$'
      or item->>'temperature' not in ('hot', 'iced')
      or (item->>'quantity') !~ '^[0-9]+$' then
      raise exception 'Item pesanan tidak valid';
    end if;

    quantity := (item->>'quantity')::integer;
    if quantity not between 1 and 20 then raise exception 'Jumlah item tidak valid'; end if;

    select * into product_row from public.products
      where id = item->>'product_id' for update;
    if not found or not product_row.available or product_row.stock < quantity then
      raise exception 'Menu tidak tersedia atau stok tidak cukup';
    end if;
    order_total := order_total + (product_row.price * quantity);
  end loop;

  insert into public.orders (customer_name, customer_email, customer_phone, total)
    values (trim(p_customer_name), trim(p_customer_email), trim(p_customer_phone), order_total)
    returning id into order_id;

  for item in select value from jsonb_array_elements(p_items) loop
    quantity := (item->>'quantity')::integer;
    select * into product_row from public.products
      where id = item->>'product_id' for update;

    update public.products
      set stock = stock - quantity,
          available = case when stock - quantity = 0 then false else available end
      where id = product_row.id;

    insert into public.order_items (order_id, product_id, product_name, unit_price, quantity, temperature)
      values (order_id, product_row.id, product_row.name, product_row.price, quantity, item->>'temperature');
  end loop;

  return order_id;
end;
$$;

revoke all on function public.create_cafe_order(text, text, text, jsonb) from public;
grant execute on function public.create_cafe_order(text, text, text, jsonb) to anon, authenticated;

do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'orders'
  ) then
    alter publication supabase_realtime add table public.orders;
  end if;
end
$$;

insert into public.products (id, name, description, category, price, image, stock, available)
values
  ('kopi-susu-abidzar', 'Kopi Susu Abidzar', 'Espresso, susu segar, dan gula aren.', 'Kopi', 24000, '/images/cofi.avif', 30, true),
  ('espresso', 'Espresso', 'Kopi hitam dengan karakter yang pekat.', 'Kopi', 18000, '/images/kopi.avif', 30, true),
  ('matcha-latte', 'Matcha Latte', 'Matcha dan susu, disajikan hangat atau dingin.', 'Non-kopi', 28000, '/images/cofeee.avif', 24, true),
  ('croissant', 'Croissant', 'Pastry berlapis untuk teman minum kopi.', 'Pastry', 22000, '/images/pastry.avif', 18, true)
on conflict (id) do nothing;
