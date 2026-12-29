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
