create extension if not exists "pgcrypto";

create table if not exists events (
  id text primary key,
  name text not null,
  theme text not null,
  city text not null,
  venue text not null,
  start_at timestamptz not null,
  end_at timestamptz not null,
  status text not null default 'active',
  created_at timestamptz not null default now()
);

create table if not exists users (
  id text primary key,
  mock_login_key text unique,
  phone text,
  ticket_no text,
  nickname text,
  avatar_url text,
  created_at timestamptz not null default now()
);

create table if not exists event_registrations (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  checked_in boolean not null default false,
  checked_in_at timestamptz,
  ticket_no text,
  created_at timestamptz not null default now(),
  unique (event_id, user_id)
);

create table if not exists profiles (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  event_id text not null references events(id) on delete cascade,
  name text not null,
  role_type text not null,
  institution text not null,
  position text not null,
  city text not null,
  contact text,
  avatar_initials text,
  avatar_gradient text,
  privacy_contact_visible boolean not null default true,
  privacy_profile_visible boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, user_id)
);

create table if not exists attendee_profiles (
  id text primary key,
  user_id text not null references users(id) on delete cascade,
  event_id text not null references events(id) on delete cascade,
  design_directions jsonb not null default '[]'::jsonb,
  interest_tags jsonb not null default '[]'::jsonb,
  goals jsonb not null default '[]'::jsonb,
  want_to_meet text,
  questions text,
  resources text,
  social_preference text,
  social_role text not null default '观察者',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, user_id)
);

create table if not exists sessions (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  title text not null,
  speaker text not null,
  venue text not null,
  start_at timestamptz not null,
  end_at timestamptz not null,
  type text not null,
  tags jsonb not null default '[]'::jsonb,
  hot_score integer not null default 0
);

create table if not exists session_subscriptions (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  session_id text not null references sessions(id) on delete cascade,
  reminder_enabled boolean not null default true,
  created_at timestamptz not null default now(),
  unique (event_id, user_id, session_id)
);

create table if not exists match_recommendations (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  target_user_id text not null references users(id) on delete cascade,
  score integer not null,
  reasons jsonb not null default '[]'::jsonb,
  icebreaker text not null,
  status text not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (event_id, user_id, target_user_id)
);

create table if not exists connection_events (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  from_user_id text not null references users(id) on delete cascade,
  to_user_id text not null references users(id) on delete cascade,
  status text not null,
  note text,
  meeting_time text,
  meeting_location text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists interaction_posts (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  type text not null,
  content text not null,
  session_id text references sessions(id) on delete set null,
  topic text,
  anonymous boolean not null default false,
  likes integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists interaction_replies (
  id text primary key,
  post_id text not null references interaction_posts(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists polls (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  session_id text references sessions(id) on delete set null,
  question text not null,
  options jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists poll_votes (
  id text primary key,
  poll_id text not null references polls(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  option_key text not null,
  created_at timestamptz not null default now(),
  unique (poll_id, user_id)
);

create table if not exists topic_groups (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  name text not null,
  description text not null,
  tags jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists topic_group_members (
  id text primary key,
  group_id text not null references topic_groups(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (group_id, user_id)
);

create table if not exists topic_group_messages (
  id text primary key,
  group_id text not null references topic_groups(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists feedback (
  id text primary key,
  event_id text not null references events(id) on delete cascade,
  user_id text not null references users(id) on delete cascade,
  rating integer not null check (rating between 1 and 5),
  topic_feedback text,
  feature_feedback text,
  created_at timestamptz not null default now()
);
