-- Pawsitivity: full database setup for a NEW Supabase project. Made by "npm run db:setup-file"; do not edit.
-- Paste all of it into the SQL Editor and press Run, once. If anything fails, nothing is kept.
begin;

do $$ begin
  if to_regclass('app.profiles') is not null then
    raise exception 'The database is already set up. Nothing was changed.';
  end if;
end $$;

-- ===== 0001_tables.sql =====
-- Pawsitivity: tables and internal helpers.
-- Everything here lives in the private schema "app". The browser can never read
-- these tables directly; it can only call the functions in 0002_api.sql.

create schema if not exists app;
revoke all on schema app from public;

create table app.settings (
  one boolean primary key default true check (one),
  invite_required boolean not null default true,
  founder_seats int not null default 50
);
insert into app.settings default values;

create table app.areas (
  id int generated always as identity primary key,
  name text not null,
  city text not null default 'Indore',
  active boolean not null default true,
  unique (city, name)
);

create table app.invites (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  email text,
  max_uses int not null default 1 check (max_uses between 1 and 1000),
  used int not null default 0,
  lifetime boolean not null default false,
  makes_admin boolean not null default false,
  note text,
  active boolean not null default true,
  expires_at timestamptz,
  created_by uuid,
  created_at timestamptz not null default now()
);

create table app.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  name text not null,
  role text not null check (role in ('parent','friend','care','business')),
  bio text,
  photo text,
  area_id int not null references app.areas (id),
  is_admin boolean not null default false,
  member_no int not null unique,
  lifetime_free boolean not null default false,
  invite_id uuid references app.invites (id) on delete set null,
  nearby_visible boolean not null default true,
  tour_done boolean not null default false,
  suspended_at timestamptz,
  delete_requested_at timestamptz,
  adult_confirmed_at timestamptz not null default now(),
  last_seen timestamptz not null default now(),
  created_at timestamptz not null default now()
);
create index on app.profiles (area_id);

-- Rounded to about 100 m before it leaves the phone, and again on save.
-- Never returned to anybody by any function.
create table app.private_locations (
  user_id uuid primary key references app.profiles (id) on delete cascade,
  lat numeric(6,3) not null,
  lng numeric(6,3) not null,
  changes_today int not null default 1,
  updated_at timestamptz not null default now()
);

create table app.pets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references app.profiles (id) on delete set null,
  kind text not null check (kind in ('pet','street')),
  name text not null,
  species text not null check (species in ('dog','cat','bird','rabbit','fish','other')),
  breed text,
  sex text check (sex in ('male','female','unknown')),
  born_on date,
  size text check (size in ('small','medium','large')),
  bio text,
  photo text,
  temperament text[] not null default '{}',
  good_with text[] not null default '{}',
  area_id int not null references app.areas (id),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index on app.pets (owner_id);
create index on app.pets (area_id, kind);

-- Only the owner sees this.
create table app.pet_care (
  pet_id uuid primary key references app.pets (id) on delete cascade,
  weight_kg numeric(5,2) check (weight_kg > 0 and weight_kg < 200),
  food_type text,
  food_brand text,
  meals_per_day int check (meals_per_day between 0 and 20),
  walks_per_day int check (walks_per_day between 0 and 20),
  potty_per_day int check (potty_per_day between 0 and 30),
  neutered boolean,
  vaccinated boolean,
  last_vaccine_on date,
  next_vaccine_on date,
  dewormed_on date,
  allergies text,
  conditions text,
  vet_name text,
  notes text,
  updated_at timestamptz not null default now()
);

create table app.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references app.profiles (id) on delete cascade,
  caption text,
  photos text[] not null check (cardinality(photos) between 1 and 4),
  area_id int not null references app.areas (id),
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index on app.posts (created_at desc, id desc);
create index on app.posts (author_id);

create table app.post_pets (
  post_id uuid references app.posts (id) on delete cascade,
  pet_id uuid references app.pets (id) on delete cascade,
  primary key (post_id, pet_id)
);
create index on app.post_pets (pet_id);

create table app.likes (
  post_id uuid references app.posts (id) on delete cascade,
  user_id uuid references app.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

create table app.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references app.posts (id) on delete cascade,
  author_id uuid not null references app.profiles (id) on delete cascade,
  body text not null,
  hidden boolean not null default false,
  created_at timestamptz not null default now()
);
create index on app.comments (post_id, created_at);
create index on app.comments (author_id, created_at);

create table app.follows (
  follower_id uuid references app.profiles (id) on delete cascade,
  user_id uuid references app.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, user_id),
  check (follower_id <> user_id)
);
create index on app.follows (user_id);

create table app.blocks (
  blocker_id uuid references app.profiles (id) on delete cascade,
  blocked_id uuid references app.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (blocker_id, blocked_id),
  check (blocker_id <> blocked_id)
);
create index on app.blocks (blocked_id);

create table app.listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references app.profiles (id) on delete cascade,
  kind text not null check (kind in ('vet','shop','care')),
  name text not null,
  about text,
  services text[] not null default '{}',
  address text,
  phone text not null,
  whatsapp boolean not null default false,
  hours text,
  photo text,
  area_id int not null references app.areas (id),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  checked_note text,
  checked_at timestamptz,
  views int not null default 0,
  created_at timestamptz not null default now()
);
create index on app.listings (status, kind, area_id);
create index on app.listings (owner_id);

create table app.enquiries (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references app.listings (id) on delete cascade,
  from_id uuid not null references app.profiles (id) on delete cascade,
  pet_id uuid references app.pets (id) on delete set null,
  message text not null,
  phone text not null,
  status text not null default 'new' check (status in ('new','answered')),
  created_at timestamptz not null default now()
);
create index on app.enquiries (listing_id, created_at desc);
create index on app.enquiries (from_id, created_at desc);

create table app.feeding_spots (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references app.profiles (id) on delete set null,
  area_id int not null references app.areas (id),
  landmark text not null,
  note text,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  last_filled_at timestamptz,
  created_at timestamptz not null default now()
);

create table app.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references app.profiles (id) on delete cascade,
  actor_id uuid references app.profiles (id) on delete cascade,
  kind text not null,
  post_id uuid references app.posts (id) on delete cascade,
  pet_id uuid references app.pets (id) on delete cascade,
  listing_id uuid references app.listings (id) on delete cascade,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index on app.notifications (user_id, created_at desc);

create table app.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references app.profiles (id) on delete set null,
  target_type text not null check (target_type in ('post','comment','pet','user','listing','spot')),
  target_id uuid not null,
  reason text not null,
  note text,
  status text not null default 'open' check (status in ('open','removed','dismissed')),
  created_at timestamptz not null default now(),
  closed_at timestamptz,
  unique (reporter_id, target_type, target_id)
);

create table app.admin_log (
  id bigint generated always as identity primary key,
  admin_id uuid,
  action text not null,
  target text,
  created_at timestamptz not null default now()
);

create table app.active_days (
  user_id uuid references app.profiles (id) on delete cascade,
  day date not null default current_date,
  primary key (user_id, day)
);
create index on app.active_days (day);

-- Files waiting to be deleted from storage by the "photos" edge function.
create table app.photo_trash (
  path text primary key,
  added_at timestamptz not null default now()
);

-- Second lock: even if someone exposes the schema by mistake, no rows come out.
do $$ declare t record; begin
  for t in select tablename from pg_tables where schemaname = 'app' loop
    execute format('alter table app.%I enable row level security', t.tablename);
  end loop;
end $$;

-------------------------------------------------------------------------------
-- Photo clean-up: whenever a row stops using a file, queue the file.
-------------------------------------------------------------------------------
create function app.trash_photo() returns trigger
language plpgsql security definer set search_path = app, pg_temp as $$
begin
  if old.photo is not null and (tg_op = 'DELETE' or new.photo is distinct from old.photo) then
    insert into photo_trash (path) values (old.photo) on conflict do nothing;
  end if;
  return null;
end $$;
create trigger t after delete or update of photo on app.profiles for each row execute function app.trash_photo();
create trigger t after delete or update of photo on app.pets for each row execute function app.trash_photo();
create trigger t after delete or update of photo on app.listings for each row execute function app.trash_photo();

create function app.trash_post_photos() returns trigger
language plpgsql security definer set search_path = app, pg_temp as $$
begin
  insert into photo_trash (path) select unnest(old.photos) on conflict do nothing;
  return null;
end $$;
create trigger t after delete on app.posts for each row execute function app.trash_post_photos();

-- A person's own pets leave with them. Street animals stay for the community.
create function app.before_profile_delete() returns trigger
language plpgsql security definer set search_path = app, pg_temp as $$
begin
  delete from pets where owner_id = old.id and kind = 'pet';
  return old;
end $$;
create trigger b before delete on app.profiles for each row execute function app.before_profile_delete();

-------------------------------------------------------------------------------
-- Helpers
-------------------------------------------------------------------------------
create function app.fail(msg text) returns void language plpgsql as $$
begin raise exception '%', msg using errcode = 'P0001'; end $$;

-- Trim, turn empty into null, enforce length.
create function app.txt(v text, max_len int, required_label text default null) returns text
language plpgsql immutable as $$
declare r text := nullif(btrim(v), '');
begin
  if r is null and required_label is not null then
    raise exception 'Please fill in: %', required_label using errcode = 'P0001';
  end if;
  if length(r) > max_len then
    raise exception 'That text is too long (limit % characters).', max_len using errcode = 'P0001';
  end if;
  return r;
end $$;

create function app.words(v jsonb) returns text[] language plpgsql immutable as $$
declare r text[];
begin
  if v is null or jsonb_typeof(v) <> 'array' then return '{}'; end if;
  select coalesce(array_agg(left(btrim(x), 40)), '{}') into r
    from (select x from jsonb_array_elements_text(v) x where btrim(x) <> '' limit 12) s;
  return r;
end $$;

create function app.phone(v text) returns text language plpgsql immutable as $$
declare r text := regexp_replace(coalesce(v, ''), '[^0-9]', '', 'g');
begin
  if length(r) = 12 and left(r, 2) = '91' then r := right(r, 10); end if;
  if r !~ '^[0-9]{10,11}$' then
    raise exception 'Enter a valid Indian phone number.' using errcode = 'P0001';
  end if;
  return r;
end $$;

-- The signed-in member, or an error. Every write goes through this.
create function app.member() returns uuid
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare u uuid := auth.uid(); p profiles;
begin
  if u is null then perform fail('Please sign in first.'); end if;
  select * into p from profiles where id = u;
  if not found then perform fail('Finish joining first.'); end if;
  if p.suspended_at is not null then perform fail('This account is suspended.'); end if;
  if p.delete_requested_at is not null then perform fail('This account is being deleted. Restore it first.'); end if;
  return u;
end $$;

create function app.admin() returns uuid
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  if not (select is_admin from profiles where id = u) then perform fail('Admins only.'); end if;
  return u;
end $$;

-- auth.uid() only when they are an active member; null means treat as guest.
create function app.viewer() returns uuid
language sql stable security definer set search_path = app, pg_temp as $$
  select id from profiles where id = auth.uid() and suspended_at is null and delete_requested_at is null
$$;

create function app.can_see(target uuid, v uuid) returns boolean
language sql stable security definer set search_path = app, pg_temp as $$
  select exists (select 1 from profiles where id = target and suspended_at is null and delete_requested_at is null)
     and not exists (select 1 from blocks where v is not null
         and ((blocker_id = v and blocked_id = target) or (blocker_id = target and blocked_id = v)))
$$;

create function app.pet_ok(p app.pets, v uuid) returns boolean
language sql stable security definer set search_path = app, pg_temp as $$
  select not p.hidden and (p.owner_id is null or can_see(p.owner_id, v))
$$;

create function app.own_photo(path text, u uuid) returns text
language plpgsql immutable as $$
begin
  if nullif(path, '') is null then return null; end if;
  if path !~ ('^' || u::text || '/[0-9a-f-]{36}\.(jpg|webp)$') then
    raise exception 'That photo is not valid. Please add it again.' using errcode = 'P0001';
  end if;
  return path;
end $$;

create function app.check_area(a int) returns int
language plpgsql stable security definer set search_path = app, pg_temp as $$
begin
  if not exists (select 1 from areas where id = a and active) then perform fail('Choose an area from the list.'); end if;
  return a;
end $$;

create function app.limit_check(n bigint, max_n int, what text) returns void language plpgsql immutable as $$
begin
  if n >= max_n then
    raise exception 'Daily limit reached for %. Please try again tomorrow.', what using errcode = 'P0001';
  end if;
end $$;

-- Guests on the open internet get a first name only, and no area.
create function app.person(u uuid, v uuid) returns jsonb
language sql stable security definer set search_path = app, pg_temp as $$
  select jsonb_build_object('id', p.id, 'role', p.role,
    'name', case when v is null then split_part(p.name, ' ', 1) else p.name end,
    'photo', case when v is null then null else p.photo end,
    'area', case when v is null then null else a.name end)
  from profiles p join areas a on a.id = p.area_id where p.id = u
$$;

create function app.pet_card(p app.pets, v uuid) returns jsonb
language sql stable security definer set search_path = app, pg_temp as $$
  select jsonb_build_object('id', p.id, 'name', p.name, 'kind', p.kind, 'species', p.species,
    'breed', p.breed, 'photo', p.photo, 'mine', coalesce(p.owner_id = v, false),
    'area', case when v is null then null else (select name from areas where id = p.area_id) end)
$$;

create function app.post_json(p app.posts, v uuid) returns jsonb
language sql stable security definer set search_path = app, pg_temp as $$
  select jsonb_build_object('id', p.id, 'caption', p.caption, 'photos', p.photos, 'at', p.created_at,
    'author', person(p.author_id, v), 'mine', coalesce(p.author_id = v, false),
    'pets', coalesce((select jsonb_agg(pet_card(x, v) order by x.name)
        from post_pets pp join pets x on x.id = pp.pet_id where pp.post_id = p.id and pet_ok(x, v)), '[]'),
    'likes', (select count(*) from likes where post_id = p.id),
    'liked', exists (select 1 from likes where post_id = p.id and user_id = v),
    'comments', (select count(*) from comments c where c.post_id = p.id and not c.hidden and can_see(c.author_id, v)))
$$;

create function app.listing_json(l app.listings, v uuid) returns jsonb
language sql stable security definer set search_path = app, pg_temp as $$
  select jsonb_build_object('id', l.id, 'kind', l.kind, 'name', l.name, 'about', l.about, 'services', l.services,
    'hours', l.hours, 'photo', l.photo, 'area', (select name from areas where id = l.area_id), 'area_id', l.area_id,
    'status', l.status, 'checked_note', l.checked_note, 'checked_at', l.checked_at,
    'mine', coalesce(l.owner_id = v, false))
    || case when v is null then '{}'::jsonb
       else jsonb_build_object('phone', l.phone, 'whatsapp', l.whatsapp, 'address', l.address) end
$$;

create function app.notify(to_user uuid, actor uuid, k text, post uuid default null, pet uuid default null, listing uuid default null)
returns void language plpgsql security definer set search_path = app, pg_temp as $$
begin
  if to_user is null or to_user = actor then return; end if;
  if actor is not null and not can_see(to_user, actor) then return; end if;
  -- Liking, unliking and liking again must not ring twice.
  delete from notifications n where n.user_id = to_user and n.actor_id = actor and n.kind = k
    and k in ('like','follow') and n.post_id is not distinct from post;
  insert into notifications (user_id, actor_id, kind, post_id, pet_id, listing_id)
  values (to_user, actor, k, post, pet, listing);
end $$;

create function app.new_code() returns text language sql volatile as $$
  select upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 10))
$$;

-- Run once in the Supabase SQL editor to let yourself in as the first admin:
--   select app.first_admin_invite('you@gmail.com');
create function app.first_admin_invite(p_email text) returns text
language plpgsql security definer set search_path = app, pg_temp as $$
declare c text := new_code();
begin
  insert into invites (code, email, lifetime, makes_admin, note) values (c, lower(btrim(p_email)), true, true, 'Admin');
  return c;
end $$;

-- Deletes accounts whose 14 days are over. Called daily by the "photos" edge function.
create function app.purge_accounts() returns int
language plpgsql security definer set search_path = app, pg_temp as $$
declare n int;
begin
  delete from auth.users where id in (select id from profiles where delete_requested_at < now() - interval '14 days');
  get diagnostics n = row_count;
  delete from notifications where created_at < now() - interval '90 days';
  return n;
end $$;

insert into app.areas (name) values
 ('Vijay Nagar'),('Palasia'),('Bhawarkua'),('Rajwada'),('Sudama Nagar'),('Annapurna'),('LIG Colony'),
 ('MIG Colony'),('Nipania'),('Bicholi Mardana'),('Bengali Square'),('Khajrana'),('Tilak Nagar'),('Saket'),
 ('Geeta Bhawan'),('Rajendra Nagar'),('Silicon City'),('Rau'),('Super Corridor'),('Airport Road'),
 ('Scheme 54'),('Scheme 78'),('Scheme 140'),('Mahalaxmi Nagar'),('Nanda Nagar'),('Pardesipura'),
 ('Chhawni'),('Navlakha'),('Kanadia Road'),('Mhow');

-- ===== 0002_api.sql =====
-- Pawsitivity: the only functions the browser may call.
-- Each one decides who is asking (app.viewer / app.member / app.admin) before doing anything.

-- Supabase lets everyone call any new function in "public". Turn that off, so a function added
-- later stays private until it is listed in the grant block at the end of this file.
alter default privileges in schema public revoke execute on functions from anon, authenticated;
alter default privileges revoke execute on functions from public;

create function public.areas() returns jsonb
language sql stable security definer set search_path = app, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', id, 'name', name) order by name), '[]') from areas where active
$$;

create function public.check_invite(p_code text) returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare i invites;
begin
  if not (select invite_required from settings) then return '{"ok":true}'; end if;
  select * into i from invites where code = upper(btrim(p_code));
  if not found or not i.active or i.used >= i.max_uses or i.expires_at < now() then
    return jsonb_build_object('ok', false);
  end if;
  return jsonb_build_object('ok', true, 'email_locked', i.email is not null);
end $$;

create function public.me() returns jsonb
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := auth.uid(); p profiles;
begin
  if u is null then return null; end if;
  select * into p from profiles where id = u;
  if not found then
    return jsonb_build_object('status', 'new', 'invite_required', (select invite_required from settings));
  end if;
  if p.suspended_at is not null then return jsonb_build_object('status', 'suspended'); end if;
  if p.delete_requested_at is not null then
    return jsonb_build_object('status', 'deleting', 'until', p.delete_requested_at + interval '14 days');
  end if;
  update profiles set last_seen = now() where id = u and last_seen < now() - interval '10 minutes';
  insert into active_days (user_id) values (u) on conflict do nothing;
  return jsonb_build_object('status', 'active', 'id', p.id, 'name', p.name, 'role', p.role, 'bio', p.bio,
    'photo', p.photo, 'area_id', p.area_id, 'area', (select name from areas where id = p.area_id),
    'is_admin', p.is_admin, 'member_no', p.member_no, 'lifetime_free', p.lifetime_free,
    'nearby_visible', p.nearby_visible, 'tour_done', p.tour_done,
    'has_location', exists (select 1 from private_locations where user_id = u),
    'unread', (select count(*) from notifications n where n.user_id = u and n.read_at is null
        and (n.actor_id is null or can_see(n.actor_id, u))),
    'pets', coalesce((select jsonb_agg(pet_card(x, u) || jsonb_build_object('care', to_jsonb(c) - 'pet_id' - 'updated_at')
        order by x.created_at) from pets x left join pet_care c on c.pet_id = x.id
        where x.owner_id = u and x.kind = 'pet' and not x.hidden), '[]'),
    'listings', coalesce((select jsonb_agg(jsonb_build_object('id', l.id, 'name', l.name, 'status', l.status)
        order by l.created_at) from listings l where l.owner_id = u), '[]'));
end $$;

create function public.join_app(p_code text, p_name text, p_role text, p_area int, p_adult boolean) returns jsonb
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := auth.uid(); mail text; i invites; no int; s settings;
begin
  if u is null then perform fail('Please sign in first.'); end if;
  if exists (select 1 from profiles where id = u) then return public.me(); end if;
  if p_adult is not true then perform fail('You must be 18 or older to join.'); end if;
  if p_role is null or p_role not in ('parent','friend','care','business') then perform fail('Choose how you want to join.'); end if;
  perform check_area(p_area);
  select * into s from settings;
  -- One join at a time, so member numbers and the 50 free seats are exact.
  perform pg_advisory_xact_lock(7291);
  select lower(email) into mail from auth.users where id = u and email_confirmed_at is not null;
  if nullif(btrim(p_code), '') is not null then
    update invites set used = used + 1
      where code = upper(btrim(p_code)) and active and used < max_uses
        and (expires_at is null or expires_at > now()) and (email is null or email = mail)
      returning * into i;
    if not found then perform fail('This invite code does not work for this Google account.'); end if;
  elsif s.invite_required then
    perform fail('You need an invite code to join.');
  end if;
  select coalesce(max(member_no), 0) + 1 into no from profiles;
  insert into profiles (id, name, role, area_id, member_no, lifetime_free, is_admin, invite_id)
  values (u, txt(p_name, 60, 'your name'), p_role, p_area, no,
    no <= s.founder_seats or coalesce(i.lifetime, false), coalesce(i.makes_admin, false), i.id);
  return public.me();
end $$;

create function public.save_profile(p jsonb) returns jsonb
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  update profiles set
    name = case when p ? 'name' then txt(p->>'name', 60, 'your name') else name end,
    bio = case when p ? 'bio' then txt(p->>'bio', 200) else bio end,
    photo = case when p ? 'photo' and p->>'photo' is distinct from photo then own_photo(p->>'photo', u) else photo end,
    area_id = case when p ? 'area_id' then check_area((p->>'area_id')::int) else area_id end,
    role = case when p->>'role' in ('parent','friend','care','business') then p->>'role' else role end,
    nearby_visible = coalesce((p->>'nearby_visible')::boolean, nearby_visible),
    tour_done = coalesce((p->>'tour_done')::boolean, tour_done)
  where id = u;
  return public.me();
end $$;

-- p_lat null = forget my location.
create function public.set_location(p_lat numeric, p_lng numeric) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); r private_locations;
begin
  if p_lat is null or p_lng is null then delete from private_locations where user_id = u; return; end if;
  if p_lat not between 6 and 38 or p_lng not between 68 and 98 then perform fail('That location is outside India.'); end if;
  select * into r from private_locations where user_id = u;
  -- Few changes a day, so nobody can walk a fake location around to find a person.
  if found and r.updated_at::date = current_date and r.changes_today >= 5 then
    perform fail('You can change your location 5 times a day.');
  end if;
  insert into private_locations (user_id, lat, lng) values (u, round(p_lat, 3), round(p_lng, 3))
  on conflict (user_id) do update set lat = excluded.lat, lng = excluded.lng, updated_at = now(),
    changes_today = case when r.updated_at::date = current_date then r.changes_today + 1 else 1 end;
end $$;

create function public.delete_me(p_undo boolean default false) returns jsonb
language plpgsql security definer set search_path = app, pg_temp as $$
begin
  if auth.uid() is null then perform fail('Please sign in first.'); end if;
  update profiles set delete_requested_at = case when p_undo then null else coalesce(delete_requested_at, now()) end
    where id = auth.uid();
  return public.me();
end $$;

-------------------------------------------------------------------------------
-- Feed and posts
-------------------------------------------------------------------------------
create function public.feed(p_scope text default 'all', p_before timestamptz default null, p_before_id uuid default null)
returns jsonb language plpgsql stable security definer set search_path = app, pg_temp as $$
declare v uuid := viewer(); my_area int; r jsonb;
begin
  -- Guests get one page as a taste.
  if v is null and p_before is not null then return '[]'; end if;
  select area_id into my_area from profiles where id = v;
  select coalesce(jsonb_agg(post_json(p, v) order by p.created_at desc, p.id desc), '[]') into r from (
    select * from posts q where not q.hidden and can_see(q.author_id, v)
      and (p_before is null or (q.created_at, q.id) < (p_before, coalesce(p_before_id, '00000000-0000-0000-0000-000000000000')))
      and case p_scope when 'following' then q.author_id = v or exists
              (select 1 from follows f where f.follower_id = v and f.user_id = q.author_id)
            when 'area' then q.area_id = my_area else true end
    order by q.created_at desc, q.id desc limit 10) p;
  return r;
end $$;

create function public.post(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare v uuid := viewer(); p posts;
begin
  select * into p from posts where id = p_id and not hidden and can_see(author_id, v);
  if not found then return null; end if;
  return post_json(p, v) || jsonb_build_object('thread', coalesce((
    select jsonb_agg(jsonb_build_object('id', c.id, 'body', c.body, 'at', c.created_at, 'author', person(c.author_id, v),
      'can_delete', coalesce(c.author_id = v or p.author_id = v, false)) order by c.created_at)
    from comments c where c.post_id = p.id and not c.hidden and can_see(c.author_id, v)), '[]'));
end $$;

create function public.create_post(p_caption text, p_photos text[], p_pets uuid[]) returns uuid
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); pid uuid; x pets; f text;
begin
  perform limit_check((select count(*) from posts where author_id = u and created_at > now() - interval '1 day'), 20, 'posts');
  if coalesce(cardinality(p_photos), 0) not between 1 and 4 then perform fail('Add 1 to 4 photos.'); end if;
  if coalesce(cardinality(p_pets), 0) not between 1 and 10 then perform fail('Tag at least one animal in the photo.'); end if;
  foreach f in array p_photos loop
    if own_photo(f, u) is null then perform fail('Add 1 to 4 photos.'); end if;
  end loop;
  insert into posts (author_id, caption, photos, area_id)
    values (u, txt(p_caption, 1000), p_photos, (select area_id from profiles where id = u)) returning id into pid;
  for x in select * from pets where id = any (p_pets) and pet_ok(pets, u) loop
    insert into post_pets values (pid, x.id);
    if x.kind = 'pet' then perform notify(x.owner_id, u, 'tag', pid, x.id); end if;
  end loop;
  if not exists (select 1 from post_pets where post_id = pid) then perform fail('That animal is no longer available.'); end if;
  return pid;
end $$;

create function public.delete_post(p_id uuid) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
begin delete from posts where id = p_id and author_id = member(); end $$;

-- The owner of a pet can take their pet's tag off somebody else's post.
create function public.untag(p_post uuid, p_pet uuid) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  delete from post_pets pp using pets x where pp.post_id = p_post and pp.pet_id = p_pet and x.id = p_pet
    and x.owner_id = u and x.kind = 'pet';
end $$;

create function public.toggle_like(p_post uuid) returns boolean
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); a uuid;
begin
  select author_id into a from posts where id = p_post and not hidden and can_see(author_id, u);
  if not found then perform fail('This post is no longer available.'); end if;
  delete from likes where post_id = p_post and user_id = u;
  if found then return false; end if;
  insert into likes (post_id, user_id) values (p_post, u) on conflict do nothing;
  perform notify(a, u, 'like', p_post);
  return true;
end $$;

create function public.add_comment(p_post uuid, p_body text) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); a uuid;
begin
  select author_id into a from posts where id = p_post and not hidden and can_see(author_id, u);
  if not found then perform fail('This post is no longer available.'); end if;
  perform limit_check((select count(*) from comments where author_id = u and created_at > now() - interval '1 day'), 100, 'comments');
  insert into comments (post_id, author_id, body) values (p_post, u, txt(p_body, 500, 'your comment'));
  perform notify(a, u, 'comment', p_post);
end $$;

create function public.delete_comment(p_id uuid) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  delete from comments c using posts p where c.id = p_id and p.id = c.post_id and (c.author_id = u or p.author_id = u);
end $$;

-------------------------------------------------------------------------------
-- Pets
-------------------------------------------------------------------------------
create function public.save_pet(p jsonb) returns uuid
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); pid uuid := nullif(p->>'id', '')::uuid; old pets; k text := p->>'kind'; c jsonb := p->'care';
begin
  if k is null or k not in ('pet','street') then perform fail('Choose pet or street friend.'); end if;
  if pid is null then
    perform limit_check((select count(*) from pets where owner_id = u and created_at > now() - interval '1 day'), 15, 'new animals');
    insert into pets (owner_id, kind, name, species, area_id)
      values (u, k, txt(p->>'name', 40, 'a name'), p->>'species',
        check_area(coalesce(nullif(p->>'area_id', '')::int, (select area_id from profiles where id = u)))) returning id into pid;
    insert into notifications (user_id, actor_id, kind, pet_id)
      select f.follower_id, u, 'new_pet', pid from follows f where f.user_id = u and can_see(f.follower_id, u);
  else
    select * into old from pets where id = pid and owner_id = u and not hidden for update;
    if not found then perform fail('You can only edit animals you added.'); end if;
    if old.kind = 'pet' and k = 'street' then perform fail('A pet cannot become a street friend.'); end if;
    -- "Introduce Sheru as my new pet"
    if old.kind = 'street' and k = 'pet' then
      insert into notifications (user_id, actor_id, kind, pet_id)
        select f.follower_id, u, 'adopted', pid from follows f where f.user_id = u and can_see(f.follower_id, u);
    end if;
  end if;
  update pets set kind = k, name = txt(p->>'name', 40, 'a name'), species = p->>'species',
    breed = txt(p->>'breed', 60), sex = nullif(p->>'sex', ''), born_on = nullif(p->>'born_on', '')::date,
    size = nullif(p->>'size', ''), bio = txt(p->>'bio', 300), temperament = words(p->'temperament'),
    good_with = words(p->'good_with'),
    area_id = check_area(coalesce(nullif(p->>'area_id', '')::int, area_id)),
    photo = case when p ? 'photo' and p->>'photo' is distinct from photo then own_photo(p->>'photo', u) else photo end
  where id = pid;
  if c is not null and jsonb_typeof(c) = 'object' and k = 'pet' then
    insert into pet_care (pet_id) values (pid) on conflict do nothing;
    update pet_care set weight_kg = nullif(c->>'weight_kg', '')::numeric, food_type = txt(c->>'food_type', 40),
      food_brand = txt(c->>'food_brand', 60), meals_per_day = nullif(c->>'meals_per_day', '')::int,
      walks_per_day = nullif(c->>'walks_per_day', '')::int, potty_per_day = nullif(c->>'potty_per_day', '')::int,
      neutered = nullif(c->>'neutered', '')::boolean, vaccinated = nullif(c->>'vaccinated', '')::boolean,
      last_vaccine_on = nullif(c->>'last_vaccine_on', '')::date, next_vaccine_on = nullif(c->>'next_vaccine_on', '')::date,
      dewormed_on = nullif(c->>'dewormed_on', '')::date, allergies = txt(c->>'allergies', 200),
      conditions = txt(c->>'conditions', 300), vet_name = txt(c->>'vet_name', 80), notes = txt(c->>'notes', 500),
      updated_at = now()
    where pet_id = pid;
  end if;
  return pid;
end $$;

create function public.delete_pet(p_id uuid) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
begin delete from pets where id = p_id and owner_id = member(); end $$;

create function public.pet(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare v uuid := viewer(); p pets;
begin
  select * into p from pets where id = p_id and pet_ok(pets, v);
  if not found then return null; end if;
  return pet_card(p, v) || jsonb_build_object('bio', p.bio, 'sex', p.sex, 'born_on', p.born_on, 'size', p.size,
    'temperament', p.temperament, 'good_with', p.good_with, 'area_id', case when p.owner_id = v then p.area_id end,
    'owner', person(p.owner_id, v),
    'care', case when p.owner_id = v then (select to_jsonb(c) - 'pet_id' - 'updated_at' from pet_care c where c.pet_id = p.id) end,
    'friends', case when v is null then '[]'::jsonb else coalesce((select jsonb_agg(person(a, v)) from (
        select distinct q.author_id a from post_pets pp join posts q on q.id = pp.post_id
        where pp.pet_id = p.id and not q.hidden and q.author_id is distinct from p.owner_id and can_see(q.author_id, v) limit 12) s), '[]') end,
    'posts', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'photo', q.photos[1]) order by q.created_at desc)
        from (select q.* from post_pets pp join posts q on q.id = pp.post_id
          where pp.pet_id = p.id and not q.hidden and can_see(q.author_id, v)
          order by q.created_at desc limit case when v is null then 6 else 60 end) q), '[]'));
end $$;

-- Who can I tag? My animals first, then street friends in my area, then a name search.
create function public.tag_options(p_q text default null) returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare u uuid := member(); a int; q text := lower(nullif(btrim(p_q), ''));
begin
  select area_id into a from profiles where id = u;
  return coalesce((select jsonb_agg(pet_card(p, u) || jsonb_build_object('owner', (select name from profiles where id = p.owner_id and p.kind = 'pet'))
      order by (p.owner_id is not distinct from u) desc, (p.area_id = a) desc, p.name)
    from (select * from pets p where pet_ok(p, u)
        and (q is null or strpos(lower(p.name), q) > 0)
        and (q is not null or p.owner_id = u or (p.kind = 'street' and p.area_id = a))
      order by (p.owner_id is not distinct from u) desc, (p.area_id = a) desc, p.name limit 40) p), '[]');
end $$;

-------------------------------------------------------------------------------
-- People
-------------------------------------------------------------------------------
create function public.person(p_id uuid) returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare u uuid := member(); p profiles;
begin
  select * into p from profiles where id = p_id and can_see(id, u);
  if not found then return null; end if;
  return app.person(p.id, u) || jsonb_build_object('bio', p.bio, 'mine', p.id = u, 'member_no', p.member_no,
    'founder', p.member_no <= (select founder_seats from settings),
    'followers', (select count(*) from follows f where f.user_id = p.id and can_see(f.follower_id, u)),
    'following', (select count(*) from follows f where f.follower_id = p.id and can_see(f.user_id, u)),
    'followed', exists (select 1 from follows where follower_id = u and user_id = p.id),
    'pets', coalesce((select jsonb_agg(pet_card(x, u) order by x.kind, x.created_at) from pets x where x.owner_id = p.id and not x.hidden), '[]'),
    'listings', coalesce((select jsonb_agg(listing_json(l, u)) from listings l where l.owner_id = p.id and (l.status = 'approved' or p.id = u)), '[]'),
    'posts', coalesce((select jsonb_agg(jsonb_build_object('id', q.id, 'photo', q.photos[1]) order by q.created_at desc)
      from (select * from posts where author_id = p.id and not hidden order by created_at desc limit 60) q), '[]'));
end $$;

create function public.toggle_follow(p_user uuid) returns boolean
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  if u = p_user or not can_see(p_user, u) then perform fail('You cannot follow this person.'); end if;
  delete from follows where follower_id = u and user_id = p_user;
  if found then return false; end if;
  insert into follows (follower_id, user_id) values (u, p_user) on conflict do nothing;
  perform notify(p_user, u, 'follow');
  return true;
end $$;

create function public.search(p_q text) returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare u uuid := member(); q text := lower(txt(p_q, 60, 'something to search'));
begin
  return jsonb_build_object(
    'pets', coalesce((select jsonb_agg(pet_card(p, u)) from (select * from pets p where pet_ok(p, u)
      and (strpos(lower(p.name), q) > 0 or strpos(lower(coalesce(p.breed, '')), q) > 0) order by p.name limit 20) p), '[]'),
    'people', coalesce((select jsonb_agg(app.person(p.id, u)) from (select id from profiles where can_see(id, u)
      and strpos(lower(name), q) > 0 order by name limit 20) p), '[]'),
    'listings', coalesce((select jsonb_agg(listing_json(l, u)) from (select * from listings l where l.status = 'approved'
      and can_see(l.owner_id, u) and (strpos(lower(l.name), q) > 0 or exists (select 1 from unnest(l.services) s where strpos(lower(s), q) > 0))
      order by l.name limit 20) l), '[]'));
end $$;

create function public.block_user(p_user uuid, p_undo boolean default false) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  if u = p_user then perform fail('You cannot block yourself.'); end if;
  if p_undo then delete from blocks where blocker_id = u and blocked_id = p_user; return; end if;
  insert into blocks (blocker_id, blocked_id) values (u, p_user) on conflict do nothing;
  delete from follows where (follower_id = u and user_id = p_user) or (follower_id = p_user and user_id = u);
end $$;

create function public.my_blocks() returns jsonb
language sql stable security definer set search_path = app, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', p.id, 'name', p.name) order by p.name), '[]')
  from blocks b join profiles p on p.id = b.blocked_id where b.blocker_id = member()
$$;

create function public.report(p_type text, p_id uuid, p_reason text, p_note text default null) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  perform limit_check((select count(*) from reports where reporter_id = u and created_at > now() - interval '1 day'), 30, 'reports');
  insert into reports (reporter_id, target_type, target_id, reason, note)
    values (u, p_type, p_id, txt(p_reason, 60, 'a reason'), txt(p_note, 500))
    on conflict (reporter_id, target_type, target_id) do nothing;
  -- Three different people reporting one post hides it until an admin looks.
  if p_type = 'post' and (select count(*) from reports where target_type = 'post' and target_id = p_id and status = 'open') >= 3 then
    update posts set hidden = true where id = p_id;
  end if;
end $$;

-------------------------------------------------------------------------------
-- Nearby, listings, feeding spots
-------------------------------------------------------------------------------
create function public.nearby(p_area int default null) returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
declare u uuid := member(); a int; me private_locations; around jsonb;
begin
  a := coalesce(p_area, (select area_id from profiles where id = u));
  select * into me from private_locations where user_id = u;
  if found then
    -- Rough counts within about 1 km. Small numbers are not shown, so one person cannot be picked out.
    select jsonb_object_agg(species, case when n < 3 then null else n end) into around from (
      select x.species, count(*) n from private_locations l
        join profiles p on p.id = l.user_id and p.nearby_visible and can_see(p.id, u)
        join pets x on x.owner_id = p.id and x.kind = 'pet' and not x.hidden
      where l.user_id <> u
        and 111.2 * sqrt(power((l.lat - me.lat)::float8, 2) + power((l.lng - me.lng)::float8 * cos(radians(me.lat::float8)), 2)) <= 1.0
      group by x.species) s;
  end if;
  return jsonb_build_object('area', (select name from areas where id = a), 'area_id', a,
    'has_location', me.user_id is not null, 'around', around,
    'counts', (select coalesce(jsonb_object_agg(species, n), '{}') from (
      select x.species, count(*) n from pets x join profiles p on p.id = x.owner_id
      where x.area_id = a and x.kind = 'pet' and pet_ok(x, u) and p.nearby_visible group by 1) s),
    'street_count', (select count(*) from pets x where x.area_id = a and x.kind = 'street' and pet_ok(x, u)),
    'pets', coalesce((select jsonb_agg(pet_card(x, u)) from (select x.* from pets x join profiles p on p.id = x.owner_id
      where x.area_id = a and x.kind = 'pet' and pet_ok(x, u) and (p.nearby_visible or p.id = u) order by x.created_at desc limit 60) x), '[]'),
    'street', coalesce((select jsonb_agg(pet_card(x, u)) from (select * from pets x
      where x.area_id = a and x.kind = 'street' and pet_ok(x, u) order by x.created_at desc limit 60) x), '[]'),
    'people', coalesce((select jsonb_agg(app.person(p.id, u)) from (select id from profiles p
      where p.area_id = a and p.id <> u and p.nearby_visible and can_see(p.id, u) order by last_seen desc limit 60) p), '[]'),
    'spots', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'landmark', s.landmark, 'note', s.note,
      'filled_at', s.last_filled_at, 'status', s.status) order by s.last_filled_at nulls first) from feeding_spots s
      where s.area_id = a and (s.status = 'approved' or (s.status = 'pending' and s.created_by = u))), '[]'));
end $$;

create function public.add_spot(p_area int, p_landmark text, p_note text) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member();
begin
  perform limit_check((select count(*) from feeding_spots where created_by = u and created_at > now() - interval '1 day'), 5, 'feeding spots');
  insert into feeding_spots (created_by, area_id, landmark, note)
    values (u, check_area(p_area), txt(p_landmark, 100, 'a landmark'), txt(p_note, 200));
end $$;

create function public.fill_spot(p_id uuid) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
begin
  perform member();
  update feeding_spots set last_filled_at = now() where id = p_id and status = 'approved';
end $$;

create function public.listings(p_kind text default null, p_area int default null) returns jsonb
language sql stable security definer set search_path = app, pg_temp as $$
  select coalesce(jsonb_agg(listing_json(l, viewer()) order by l.name), '[]') from (
    select * from listings l where status = 'approved' and can_see(owner_id, viewer())
      and (p_kind is null or kind = p_kind) and (p_area is null or area_id = p_area) order by name limit 100) l
$$;

create function public.listing(p_id uuid) returns jsonb
language plpgsql security definer set search_path = app, pg_temp as $$
declare v uuid := viewer(); l listings; r jsonb;
begin
  select * into l from listings where id = p_id and can_see(owner_id, v) and (status = 'approved' or owner_id = v);
  if not found then return null; end if;
  r := listing_json(l, v);
  if l.owner_id = v then
    return r || jsonb_build_object('views', l.views, 'enquiries', coalesce((select jsonb_agg(jsonb_build_object(
        'id', e.id, 'from', app.person(e.from_id, v), 'message', e.message, 'phone', e.phone, 'status', e.status, 'at', e.created_at,
        'pet', (select pet_card(x, v) from pets x where x.id = e.pet_id)) order by e.status desc, e.created_at desc)
      from enquiries e where e.listing_id = l.id and can_see(e.from_id, v)), '[]'));
  end if;
  if v is not null then update listings set views = views + 1 where id = l.id; end if;
  return r || jsonb_build_object('asked', exists (select 1 from enquiries where listing_id = l.id and from_id = v and status = 'new'));
end $$;

create function public.save_listing(p jsonb) returns uuid
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); lid uuid := nullif(p->>'id', '')::uuid; o listings; n listings;
begin
  if p->>'kind' is null or p->>'kind' not in ('vet','shop','care') then perform fail('Choose vet, shop or caretaker.'); end if;
  if lid is null then
    if (select count(*) from listings where owner_id = u) >= 5 then perform fail('You can add up to 5 listings.'); end if;
    insert into listings (owner_id, kind, name, phone, area_id)
      values (u, p->>'kind', txt(p->>'name', 80, 'a name'), phone(p->>'phone'), check_area((p->>'area_id')::int)) returning id into lid;
  end if;
  select * into o from listings where id = lid and owner_id = u for update;
  if not found then perform fail('You can only edit your own listing.'); end if;
  update listings set kind = p->>'kind', name = txt(p->>'name', 80, 'a name'), about = txt(p->>'about', 600),
    services = words(p->'services'), address = txt(p->>'address', 200), phone = phone(p->>'phone'),
    whatsapp = coalesce((p->>'whatsapp')::boolean, false), hours = txt(p->>'hours', 100),
    area_id = check_area((p->>'area_id')::int),
    photo = case when p ? 'photo' and p->>'photo' is distinct from photo then own_photo(p->>'photo', u) else photo end
  where id = lid returning * into n;
  -- Anything an admin checked must be checked again. Opening hours can change freely.
  if (o.kind, o.name, o.about, o.services, o.address, o.phone, o.area_id, o.photo)
     is distinct from (n.kind, n.name, n.about, n.services, n.address, n.phone, n.area_id, n.photo) then
    update listings set status = 'pending', checked_note = null, checked_at = null where id = lid;
  end if;
  return lid;
end $$;

create function public.delete_listing(p_id uuid) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
begin delete from listings where id = p_id and owner_id = member(); end $$;

create function public.enquire(p_listing uuid, p_message text, p_phone text, p_pet uuid default null) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); l listings;
begin
  select * into l from listings where id = p_listing and status = 'approved' and can_see(owner_id, u);
  if not found then perform fail('This listing is not available.'); end if;
  if l.owner_id = u then perform fail('This is your own listing.'); end if;
  if exists (select 1 from enquiries where listing_id = l.id and from_id = u and status = 'new') then
    perform fail('You already asked them. They will call you back.');
  end if;
  perform limit_check((select count(*) from enquiries where from_id = u and created_at > now() - interval '1 day'), 10, 'enquiries');
  insert into enquiries (listing_id, from_id, pet_id, message, phone)
    values (l.id, u, (select id from pets where id = p_pet and owner_id = u), txt(p_message, 500, 'your message'), phone(p_phone));
  perform notify(l.owner_id, u, 'enquiry', null, null, l.id);
end $$;

create function public.answer_enquiry(p_id uuid) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); e enquiries;
begin
  update enquiries q set status = 'answered' from listings l
    where q.id = p_id and q.status = 'new' and l.id = q.listing_id and l.owner_id = u returning q.* into e;
  if found then perform notify(e.from_id, u, 'answered', null, null, e.listing_id); end if;
end $$;

-------------------------------------------------------------------------------
-- Activity
-------------------------------------------------------------------------------
create function public.activity() returns jsonb
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := member(); r jsonb;
begin
  select coalesce(jsonb_agg(jsonb_build_object('id', n.id, 'kind', n.kind, 'at', n.created_at, 'unread', n.read_at is null,
      'actor', app.person(n.actor_id, u), 'post_id', n.post_id,
      'post_photo', (select photos[1] from posts where id = n.post_id),
      'pet', (select pet_card(x, u) from pets x where x.id = n.pet_id),
      'listing', (select jsonb_build_object('id', l.id, 'name', l.name) from listings l where l.id = n.listing_id))
      order by n.created_at desc), '[]') into r
    from (select * from notifications n where n.user_id = u and (n.actor_id is null or can_see(n.actor_id, u))
      order by n.created_at desc limit 60) n;
  update notifications set read_at = now() where user_id = u and read_at is null;
  return r;
end $$;

-------------------------------------------------------------------------------
-- Admin
-------------------------------------------------------------------------------
create function public.admin_home() returns jsonb
language plpgsql stable security definer set search_path = app, pg_temp as $$
begin
  perform admin();
  return jsonb_build_object(
    'invite_required', (select invite_required from settings),
    'members', (select count(*) from profiles),
    'new_week', (select count(*) from profiles where created_at > now() - interval '7 days'),
    'today', (select count(*) from active_days where day = current_date),
    'pets', (select count(*) from pets where kind = 'pet'),
    'street', (select count(*) from pets where kind = 'street'),
    'posts', (select count(*) from posts),
    'posts_week', (select count(*) from posts where created_at > now() - interval '7 days'),
    'days', (select jsonb_agg(jsonb_build_object('day', d::date, 'n', (select count(*) from active_days where day = d::date)) order by d)
      from generate_series(current_date - 13, current_date, interval '1 day') d),
    'areas', coalesce((select jsonb_agg(jsonb_build_object('name', name, 'n', n) order by n desc) from
      (select a.name, count(*) n from profiles p join areas a on a.id = p.area_id group by 1 order by 2 desc limit 8) s), '[]'),
    'invites', coalesce((select jsonb_agg(jsonb_build_object('id', i.id, 'code', i.code, 'email', i.email, 'used', i.used,
      'max_uses', i.max_uses, 'lifetime', i.lifetime, 'active', i.active, 'note', i.note) order by i.created_at desc)
      from (select * from invites where not makes_admin order by created_at desc limit 100) i), '[]'),
    'listings', coalesce((select jsonb_agg(jsonb_build_object('id', l.id, 'kind', l.kind, 'name', l.name, 'about', l.about,
      'services', l.services, 'address', l.address, 'phone', l.phone, 'area', (select name from areas where id = l.area_id),
      'owner', (select name from profiles where id = l.owner_id)) order by l.created_at) from listings l where l.status = 'pending'), '[]'),
    'spots', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'landmark', s.landmark, 'note', s.note,
      'area', (select name from areas where id = s.area_id)) order by s.created_at) from feeding_spots s where s.status = 'pending'), '[]'),
    'reports', coalesce((select jsonb_agg(jsonb_build_object('type', r.target_type, 'id', r.target_id, 'n', r.n, 'reasons', r.reasons,
      'at', r.at, 'preview', case r.target_type
        when 'post' then (select jsonb_build_object('text', coalesce(caption, '(no caption)'), 'photo', photos[1], 'by', (select name from profiles where id = author_id)) from posts where id = r.target_id)
        when 'comment' then (select jsonb_build_object('text', body, 'by', (select name from profiles where id = author_id)) from comments where id = r.target_id)
        when 'pet' then (select jsonb_build_object('text', name, 'photo', photo) from pets where id = r.target_id)
        when 'user' then (select jsonb_build_object('text', name, 'photo', photo) from profiles where id = r.target_id)
        when 'listing' then (select jsonb_build_object('text', name) from listings where id = r.target_id)
        else (select jsonb_build_object('text', landmark) from feeding_spots where id = r.target_id) end) order by r.at)
      from (select target_type, target_id, count(*) n, min(created_at) at,
          jsonb_agg(distinct reason || coalesce(': ' || note, '')) reasons
        from reports where status = 'open' group by 1, 2) r), '[]'));
end $$;

create function public.admin_invite(p_email text, p_uses int, p_lifetime boolean, p_note text) returns text
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := admin(); c text := new_code(); m text := lower(txt(p_email, 200));
begin
  if m is not null and m !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then perform fail('That email does not look right.'); end if;
  if m is null and coalesce(p_uses, 0) not between 1 and 1000 then perform fail('Uses must be between 1 and 1000.'); end if;
  insert into invites (code, email, max_uses, lifetime, note, created_by)
    values (c, m, case when m is not null then 1 else p_uses end, coalesce(p_lifetime, false), txt(p_note, 100), u);
  insert into admin_log (admin_id, action, target) values (u, 'invite', c);
  return c;
end $$;

-- p_type: invite, invite_required, area, listing, spot, report types.
create function public.admin_act(p_type text, p_id text, p_action text, p_note text default null) returns void
language plpgsql security definer set search_path = app, pg_temp as $$
declare u uuid := admin(); o uuid; tid uuid;
begin
  if p_type = 'invite' then
    update invites set active = (p_action = 'on') where id = p_id::uuid;
  elsif p_type = 'invite_required' then
    -- "where one" is the only row. Supabase refuses an update without a where.
    update settings set invite_required = (p_action = 'on') where one;
  elsif p_type = 'area' then
    insert into areas (name) values (txt(p_id, 60, 'an area name')) on conflict (city, name) do update set active = true;
  elsif p_type = 'listing' then
    if p_action not in ('approved','rejected') then perform fail('Unknown action.'); end if;
    update listings set status = p_action, checked_at = now(),
      checked_note = case when p_action = 'approved' then txt(p_note, 200, 'what you checked') else txt(p_note, 200) end
      where id = p_id::uuid returning owner_id into o;
    insert into notifications (user_id, kind, listing_id) values (o, 'listing_' || p_action, p_id::uuid);
  elsif p_type = 'spot' then
    if p_action not in ('approved','rejected') then perform fail('Unknown action.'); end if;
    update feeding_spots set status = p_action where id = p_id::uuid;
  elsif p_type like 'report:%' then
    tid := p_id::uuid;
    if p_action = 'remove' then
      case substr(p_type, 8)
        when 'post' then update posts set hidden = true where id = tid;
        when 'comment' then update comments set hidden = true where id = tid;
        when 'pet' then update pets set hidden = true where id = tid;
        when 'listing' then update listings set status = 'rejected' where id = tid;
        when 'spot' then update feeding_spots set status = 'rejected' where id = tid;
        when 'user' then
          if tid = u then perform fail('You cannot suspend yourself.'); end if;
          update profiles set suspended_at = now() where id = tid;
      end case;
    elsif p_action = 'dismiss' then
      if substr(p_type, 8) = 'post' then update posts set hidden = false where id = tid; end if;
    else perform fail('Unknown action.'); end if;
    update reports set status = case when p_action = 'remove' then 'removed' else 'dismissed' end, closed_at = now()
      where target_type = substr(p_type, 8) and target_id = tid and status = 'open';
  else perform fail('Unknown action.'); end if;
  insert into admin_log (admin_id, action, target) values (u, p_type || ' ' || p_action, p_id);
end $$;

-------------------------------------------------------------------------------
-- Service functions (edge function "photos" only)
-------------------------------------------------------------------------------
create function public.svc_cleanup() returns jsonb
language plpgsql security definer set search_path = app, pg_temp as $$
declare n int := purge_accounts();
begin
  return jsonb_build_object('purged', n, 'paths', coalesce((select jsonb_agg(path) from (select path from photo_trash limit 500) s), '[]'));
end $$;
create function public.svc_cleaned(p_paths text[]) returns void
language sql security definer set search_path = app, pg_temp as $$ delete from photo_trash where path = any (p_paths) $$;

-------------------------------------------------------------------------------
-- Who may call what. Nothing is callable unless listed here.
-------------------------------------------------------------------------------
do $$ declare f record; begin
  for f in select p.oid::regprocedure sig, p.proname from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'app' or (n.nspname = 'public' and p.proname in (
      'areas','check_invite','me','join_app','save_profile','set_location','delete_me','feed','post','create_post','delete_post',
      'untag','toggle_like','add_comment','delete_comment','save_pet','delete_pet','pet','tag_options','person','toggle_follow',
      'search','block_user','my_blocks','report','nearby','add_spot','fill_spot','listings','listing','save_listing','delete_listing',
      'enquire','answer_enquiry','activity','admin_home','admin_invite','admin_act','svc_cleanup','svc_cleaned'))
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f.sig);
    if f.sig::text like 'app.%' then continue; end if;
    if f.proname in ('svc_cleanup','svc_cleaned') then
      execute format('grant execute on function %s to service_role', f.sig);
    else
      execute format('grant execute on function %s to authenticated', f.sig);
      if f.proname in ('areas','check_invite','me','feed','post','pet','listings','listing') then
        execute format('grant execute on function %s to anon', f.sig);
      end if;
    end if;
  end loop;
end $$;

-- ===== 0003_storage.sql =====
-- Supabase only: photo bucket. Photos are public to view; only active members may add files, and only to
-- their own folder. app.viewer() is null for people who signed in with Google but never joined, or are suspended.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', true, 2097152, array['image/jpeg','image/webp'])
on conflict (id) do update set public = true, file_size_limit = 2097152, allowed_mime_types = array['image/jpeg','image/webp'];

grant execute on function app.viewer() to authenticated;
create policy "members add their own photos" on storage.objects for insert to authenticated
with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select app.viewer())::text);

commit;

-- Tell the API about the new functions now.
notify pgrst, 'reload schema';

select 'Setup finished' as result,
  (select count(*) from app.areas) as areas,
  (select count(*) from storage.buckets where id = 'photos') as photo_buckets;
