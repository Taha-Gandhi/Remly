create extension if not exists "pgcrypto";
create extension if not exists "postgis";

create type memory_mood as enum (
  'happy',
  'nostalgic',
  'romantic',
  'peaceful',
  'heartbreaking',
  'funny',
  'inspirational',
  'grateful',
  'excited',
  'adventurous',
  'hopeful',
  'proud'
);

create type memory_visibility as enum ('public', 'friends', 'private');
create type media_type as enum ('photo', 'video', 'audio');
create type reaction_type as enum ('like', 'love', 'wow', 'cry', 'inspire');
create type capsule_visibility as enum ('private', 'public', 'friends', 'location');
create type notification_type as enum (
  'memory_like',
  'memory_comment',
  'location_follow',
  'capsule_open',
  'hidden_memory_discovered',
  'memory_trending'
);
create type report_status as enum ('open', 'reviewing', 'resolved', 'dismissed');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (username ~ '^[a-zA-Z0-9_]{3,30}$'),
  display_name text not null,
  avatar_url text,
  bio text,
  country text,
  joined_at timestamptz not null default now(),
  total_memories integer not null default 0,
  countries_visited integer not null default 0,
  cities_visited integer not null default 0,
  locations_followed integer not null default 0,
  is_banned boolean not null default false,
  updated_at timestamptz not null default now()
);

create table public.locations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  category text not null default 'place',
  address text,
  city text,
  country text,
  latitude double precision not null,
  longitude double precision not null,
  geom geography(point, 4326) generated always as (st_setsrid(st_makepoint(longitude, latitude), 4326)::geography) stored,
  cover_image_url text,
  memory_count integer not null default 0,
  follower_count integer not null default 0,
  visitor_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index locations_geom_idx on public.locations using gist (geom);
create index locations_city_country_idx on public.locations (city, country);

create table public.memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  location_id uuid not null references public.locations(id) on delete cascade,
  title text not null,
  description text,
  mood memory_mood not null,
  tags text[] not null default '{}',
  visibility memory_visibility not null default 'public',
  is_anonymous boolean not null default false,
  is_hidden boolean not null default false,
  unlock_radius_meters integer check (unlock_radius_meters in (10, 25, 50, 100)),
  latitude double precision not null,
  longitude double precision not null,
  geom geography(point, 4326) generated always as (st_setsrid(st_makepoint(longitude, latitude), 4326)::geography) stored,
  view_count integer not null default 0,
  like_count integer not null default 0,
  comment_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index memories_location_created_idx on public.memories (location_id, created_at desc);
create index memories_user_created_idx on public.memories (user_id, created_at desc);
create index memories_geom_idx on public.memories using gist (geom);
create index memories_tags_idx on public.memories using gin (tags);

create table public.media (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  type media_type not null,
  storage_path text not null,
  public_url text,
  width integer,
  height integer,
  duration_seconds integer,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  parent_comment_id uuid references public.comments(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 2000),
  like_count integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index comments_memory_created_idx on public.comments (memory_id, created_at asc);

create table public.reactions (
  id uuid primary key default gen_random_uuid(),
  memory_id uuid not null references public.memories(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  type reaction_type not null,
  created_at timestamptz not null default now(),
  unique (memory_id, user_id)
);

create table public.followers (
  follower_id uuid not null references public.profiles(id) on delete cascade,
  following_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (follower_id, following_id),
  check (follower_id <> following_id)
);

create table public.location_followers (
  location_id uuid not null references public.locations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (location_id, user_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type notification_type not null,
  title text not null,
  body text,
  data jsonb not null default '{}',
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.time_capsules (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  location_id uuid not null references public.locations(id) on delete cascade,
  title text not null,
  body text,
  visibility capsule_visibility not null default 'public',
  open_at timestamptz,
  open_after_visitors integer,
  open_when_visited boolean not null default false,
  is_open boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (open_at is not null or open_after_visitors is not null or open_when_visited = true)
);

create table public.capsule_unlocks (
  capsule_id uuid not null references public.time_capsules(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  unlocked_at timestamptz not null default now(),
  primary key (capsule_id, user_id)
);

create table public.achievements (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null,
  description text not null,
  icon text,
  created_at timestamptz not null default now()
);

create table public.badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  achievement_id uuid not null references public.achievements(id) on delete cascade,
  earned_at timestamptz not null default now(),
  unique (user_id, achievement_id)
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid references public.profiles(id) on delete set null,
  memory_id uuid references public.memories(id) on delete cascade,
  comment_id uuid references public.comments(id) on delete cascade,
  reason text not null,
  status report_status not null default 'open',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (memory_id is not null or comment_id is not null)
);

create table public.admins (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  role text not null default 'moderator',
  created_at timestamptz not null default now()
);

create table public.mood_analytics (
  location_id uuid not null references public.locations(id) on delete cascade,
  mood memory_mood not null,
  memory_count integer not null default 0,
  updated_at timestamptz not null default now(),
  primary key (location_id, mood)
);

create table public.user_visits (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  location_id uuid not null references public.locations(id) on delete cascade,
  visited_at timestamptz not null default now(),
  latitude double precision,
  longitude double precision
);

create table public.location_statistics (
  location_id uuid primary key references public.locations(id) on delete cascade,
  total_memories integer not null default 0,
  total_views integer not null default 0,
  total_reactions integer not null default 0,
  hidden_memories integer not null default 0,
  capsules integer not null default 0,
  updated_at timestamptz not null default now()
);

create table public.search_history (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id) on delete cascade,
  query text not null,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    'user_' || substr(replace(new.id::text, '-', ''), 1, 12),
    coalesce(new.raw_user_meta_data->>'display_name', 'New Remly User')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.locations enable row level security;
alter table public.memories enable row level security;
alter table public.media enable row level security;
alter table public.comments enable row level security;
alter table public.reactions enable row level security;
alter table public.followers enable row level security;
alter table public.location_followers enable row level security;
alter table public.notifications enable row level security;
alter table public.time_capsules enable row level security;
alter table public.capsule_unlocks enable row level security;
alter table public.badges enable row level security;
alter table public.reports enable row level security;
alter table public.user_visits enable row level security;
alter table public.search_history enable row level security;

create policy "Profiles are public" on public.profiles for select using (is_banned = false);
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

create policy "Locations are public" on public.locations for select using (true);
create policy "Authenticated users create locations" on public.locations for insert with check (auth.role() = 'authenticated');

create policy "Public memories are readable" on public.memories for select using (visibility = 'public' and is_hidden = false);
create policy "Users read own memories" on public.memories for select using (auth.uid() = user_id);
create policy "Users create own memories" on public.memories for insert with check (auth.uid() = user_id);
create policy "Users update own memories" on public.memories for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users delete own memories" on public.memories for delete using (auth.uid() = user_id);

create policy "Media follows readable memories" on public.media for select using (
  exists (
    select 1 from public.memories
    where memories.id = media.memory_id
    and (memories.visibility = 'public' or memories.user_id = auth.uid())
  )
);
create policy "Memory owners create media" on public.media for insert with check (
  exists (select 1 from public.memories where memories.id = media.memory_id and memories.user_id = auth.uid())
);

create policy "Comments are public on readable memories" on public.comments for select using (
  exists (select 1 from public.memories where memories.id = comments.memory_id and memories.visibility = 'public')
);
create policy "Users create own comments" on public.comments for insert with check (auth.uid() = user_id);
create policy "Users delete own comments" on public.comments for delete using (auth.uid() = user_id);

create policy "Users manage own reactions" on public.reactions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "Users manage own follows" on public.followers for all using (auth.uid() = follower_id) with check (auth.uid() = follower_id);
create policy "Users manage own location follows" on public.location_followers for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users read own notifications" on public.notifications for select using (auth.uid() = user_id);
create policy "Users update own notifications" on public.notifications for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Public capsules are readable" on public.time_capsules for select using (visibility = 'public' or user_id = auth.uid());
create policy "Users create own capsules" on public.time_capsules for insert with check (auth.uid() = user_id);
create policy "Users update own capsules" on public.time_capsules for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users read own unlocks" on public.capsule_unlocks for select using (auth.uid() = user_id);
create policy "Users create own unlocks" on public.capsule_unlocks for insert with check (auth.uid() = user_id);

create policy "Badges are public" on public.badges for select using (true);
create policy "Users create reports" on public.reports for insert with check (auth.uid() = reporter_id);
create policy "Users read own visits" on public.user_visits for select using (auth.uid() = user_id);
create policy "Users create own visits" on public.user_visits for insert with check (auth.uid() = user_id);
create policy "Users manage own search history" on public.search_history for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
