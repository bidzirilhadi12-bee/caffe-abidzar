begin;

alter table public.products
  add column if not exists blurb text not null default '',
  add column if not exists category_label text,
  add column if not exists notes text[] not null default '{}',
  add column if not exists badge text,
  add column if not exists featured boolean not null default false;

do $$
declare
  category_constraint record;
begin
  for category_constraint in
    select conname
    from pg_constraint
    where conrelid = 'public.products'::regclass
      and contype = 'c'
      and pg_get_constraintdef(oid) ilike '%category%'
  loop
    execute format('alter table public.products drop constraint %I', category_constraint.conname);
  end loop;
end
$$;

update public.products
set category = case lower(category)
  when 'kopi' then 'coffee'
  when 'non-kopi' then 'noncoffee'
  when 'pastry' then 'pastry'
  else category
end;

alter table public.products
  add constraint products_category_check
  check (category in ('coffee', 'noncoffee', 'pastry', 'food'));

update public.products
set category_label = case category
  when 'coffee' then 'Kopi'
  when 'noncoffee' then 'Non-kopi'
  when 'pastry' then 'Pastry'
  when 'food' then 'Makanan'
end
where category_label is null or btrim(category_label) = '';

update public.products
set blurb = left(description, 120)
where blurb = '';

update public.products set image = '/images/cofi.avif' where id = 'abidzar-latte';
update public.products set image = '/images/cofeee.avif' where id = 'espresso-tonic';
update public.products set image = '/images/kopi.avif' where id = 'cappuccino';
update public.products set image = '/images/cofi.avif' where id = 'matcha-cloud';
update public.products set image = '/images/cofeee.avif' where id = 'hojicha-latte';
update public.products set image = '/images/pastry.avif' where id in ('butter-croissant', 'blueberry-banana-pancake', 'almond-danish');
update public.products set image = '/images/kopi.avif' where id = 'sea-salt-mocha';
update public.products set image = '/images/daging.avif' where id in ('spicy-laksa-noodle', 'prawn-shoyu-ramen');

update public.products set image = '/images/cofi.avif' where id = 'kopi-susu-abidzar';
update public.products set image = '/images/kopi.avif' where id = 'espresso';
update public.products set image = '/images/cofeee.avif' where id = 'matcha-latte';
update public.products set image = '/images/pastry.avif' where id = 'croissant';

insert into public.products (
  id, name, description, blurb, category, category_label, price, image,
  notes, badge, featured, available, stock
)
values
  (
    'crispy-chicken-burger-tower',
    'Crispy Chicken Burger Tower',
    'Tiga lapis ayam goreng renyah dalam roti brioche lembut dengan acar, coleslaw segar, saus pedas creamy, serta sajian kentang goreng dan potato wedges.',
    'Burger ayam crispy bertumpuk dengan saus mayo pedas dan kentang goreng.',
    'food', 'Main Course', 52000,
    '/images/photo-1606149059549-6042addafc5a.avif',
    array['Renyah', 'Gurih', 'Pedas'], 'Best seller', false, true, 30
  ),
  (
    'salmon-shrimp-poke-bowl',
    'Salmon & Shrimp Poke Bowl',
    'Perpaduan potongan salmon segar, udang berbumbu, alpukat, mangga manis, jagung, daun bawang, keripik ubi, dan taburan wijen panggang.',
    'Poke bowl segar dengan salmon, udang, alpukat, dan mangga.',
    'food', 'Rice Bowl', 58000,
    '/images/photo-1556040221-a1efce785fcc.avif',
    array['Segar', 'Gurih', 'Ringan'], 'Healthy pick', false, true, 30
  ),
  (
    'signature-beef-burger',
    'Signature Beef Burger',
    'Patty daging sapi panggang berpadu dengan saus BBQ karamel, tomat, bawang merah, selada keriting, acar, dan saus mayo garlic dalam roti brioche hangat.',
    'Beef burger juicy dengan selada segar, acar, dan saus BBQ spesial.',
    'food', 'Main Course', 48000,
    '/images/burger.avif',
    array['Smoky', 'Juicy', 'Savory'], 'House pick', false, true, 30
  ),
  (
    'spicy-laksa-noodle',
    'Spicy Laksa Noodle',
    'Hidangan mie kuah hangat bercita rasa rempah pedas dengan potongan lauk lembut, taoge segar, bawang merah iris, dan aroma daun ketumbar.',
    'Mie kuah pedas gurih kaya rempah dengan taoge dan daun ketumbar.',
    'food', 'Noodle', 42000,
    '/images/daging.avif',
    array['Pedas', 'Berempah', 'Hangat'], '', false, true, 30
  ),
  (
    'blueberry-banana-pancake',
    'Blueberry Banana Pancake',
    'Empat lapis pancake keemasan yang empuk, disiram sirup maple hangat dan dilengkapi buah blueberry segar serta irisan pisang.',
    'Tumpukan pancake lembut dengan blueberry, pisang, dan sirup maple.',
    'pastry', 'Dessert', 35000,
    '/images/pastry.avif',
    array['Manis', 'Lembut', 'Fruity'], 'Best seller', false, true, 30
  ),
  (
    'creamy-lemon-herb-salmon',
    'Creamy Lemon Herb Salmon',
    'Fillet salmon lembut yang dimasak dalam saus krim oranye kaya rasa dengan perasan serta irisan lemon segar, lada hitam, dan taburan oregano.',
    'Salmon panggang dalam saus krim lemon gurih dan herbal segar.',
    'food', 'Main Course', 68000,
    '/images/daging.avif',
    array['Creamy', 'Zesty', 'Premium'], 'Chef choice', false, true, 30
  ),
  (
    'prawn-shoyu-ramen',
    'Prawn Shoyu Ramen',
    'Mie ramen kenyal dalam kuah kaldu shoyu hangat, dilengkapi udang panggang, telur setengah matang, kacang kapri, dan taburan wijen hitam.',
    'Ramen kuah kaldu gurih dengan udang, telur setengah matang, dan kapri.',
    'food', 'Noodle', 46000,
    '/images/daging.avif',
    array['Gurih', 'Hangat', 'Umami'], 'House pick', false, true, 30
  ),
  (
    'bbq-chicken-pineapple-pizza',
    'BBQ Chicken Pineapple Pizza',
    'Pizza berkerak tipis renyah dengan topping ayam suwir, potongan nanas manis, bawang merah, keju mozzarella, saus BBQ, dan daun ketumbar segar.',
    'Pizza tipis dengan ayam BBQ, nanas panggang, dan mozzarella leleh.',
    'food', 'Sharing', 65000,
    '/images/burger.avif',
    array['Manis-Gurih', 'Smoky', 'Sharing'], '', false, true, 30
  )
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  blurb = excluded.blurb,
  category = excluded.category,
  category_label = excluded.category_label,
  price = excluded.price,
  image = excluded.image,
  notes = excluded.notes,
  badge = excluded.badge,
  featured = excluded.featured,
  available = excluded.available;

commit;
