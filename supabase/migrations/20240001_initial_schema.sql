-- Enable required extensions
create extension if not exists "uuid-ossp";
create extension if not exists "pgcrypto";

-- ============================================
-- PROFILES
-- ============================================
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  display_name text not null,
  username text unique,
  bukoline_id text unique,
  avatar_url text,
  status text default 'Hey, I am on Bukoline!',
  presence text default 'offline' check (presence in ('online', 'offline', 'away')),
  role text default 'user' check (role in ('user', 'admin')),
  is_suspended boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can view any profile"
  on public.profiles for select
  using (true);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- ============================================
-- USER SETTINGS
-- ============================================
create table public.user_settings (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null unique,
  show_online_status boolean default true,
  allow_calls_from text default 'contacts' check (allow_calls_from in ('everyone', 'contacts', 'nobody')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.user_settings enable row level security;

create policy "Users can manage own settings"
  on public.user_settings for all
  using (auth.uid() = user_id);

-- ============================================
-- BLOCKED USERS
-- ============================================
create table public.blocked_users (
  id uuid primary key default uuid_generate_v4(),
  blocker_id uuid references public.profiles(id) on delete cascade not null,
  blocked_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique(blocker_id, blocked_id),
  check (blocker_id != blocked_id)
);

alter table public.blocked_users enable row level security;

create policy "Users can manage own block list"
  on public.blocked_users for all
  using (auth.uid() = blocker_id);

-- ============================================
-- CONTACT REQUESTS
-- ============================================
create table public.contact_requests (
  id uuid primary key default uuid_generate_v4(),
  sender_id uuid references public.profiles(id) on delete cascade not null,
  receiver_id uuid references public.profiles(id) on delete cascade not null,
  status text default 'pending' check (status in ('pending', 'accepted', 'rejected', 'cancelled')),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  unique(sender_id, receiver_id),
  check (sender_id != receiver_id)
);

alter table public.contact_requests enable row level security;

create policy "Users can view own contact requests"
  on public.contact_requests for select
  using (auth.uid() = sender_id or auth.uid() = receiver_id);

create policy "Users can send contact requests"
  on public.contact_requests for insert
  with check (auth.uid() = sender_id);

create policy "Users can update requests they are part of"
  on public.contact_requests for update
  using (auth.uid() = sender_id or auth.uid() = receiver_id);

-- ============================================
-- CONTACTS
-- ============================================
create table public.contacts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  contact_id uuid references public.profiles(id) on delete cascade not null,
  created_at timestamptz default now(),
  unique(user_id, contact_id),
  check (user_id != contact_id)
);

alter table public.contacts enable row level security;

create policy "Users can view own contacts"
  on public.contacts for select
  using (auth.uid() = user_id);

create policy "Users can manage own contacts"
  on public.contacts for all
  using (auth.uid() = user_id);

-- ============================================
-- CALLS
-- ============================================
create table public.calls (
  id uuid primary key default uuid_generate_v4(),
  caller_id uuid references public.profiles(id) on delete set null,
  receiver_id uuid references public.profiles(id) on delete set null,
  media_type text not null check (media_type in ('audio', 'video')),
  status text not null default 'ringing' check (
    status in ('ringing', 'accepted', 'rejected', 'missed', 'cancelled', 'ended', 'failed')
  ),
  started_at timestamptz,
  ended_at timestamptz,
  duration_seconds integer,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.calls enable row level security;

create policy "Call participants can view their calls"
  on public.calls for select
  using (auth.uid() = caller_id or auth.uid() = receiver_id);

create policy "Caller can create a call"
  on public.calls for insert
  with check (auth.uid() = caller_id);

create policy "Participants can update call status"
  on public.calls for update
  using (auth.uid() = caller_id or auth.uid() = receiver_id);

-- ============================================
-- CALL PARTICIPANTS
-- ============================================
create table public.call_participants (
  id uuid primary key default uuid_generate_v4(),
  call_id uuid references public.calls(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  joined_at timestamptz,
  left_at timestamptz,
  unique(call_id, user_id)
);

alter table public.call_participants enable row level security;

create policy "Participants can view own call records"
  on public.call_participants for select
  using (auth.uid() = user_id);

create policy "System can insert call participants"
  on public.call_participants for insert
  with check (auth.uid() = user_id);

-- ============================================
-- NOTIFICATIONS
-- ============================================
create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade not null,
  type text not null check (type in ('missed_call', 'contact_request', 'contact_accepted', 'system')),
  title text not null,
  body text,
  read boolean default false,
  metadata jsonb default '{}',
  created_at timestamptz default now()
);

alter table public.notifications enable row level security;

create policy "Users can manage own notifications"
  on public.notifications for all
  using (auth.uid() = user_id);

-- ============================================
-- REPORTS
-- ============================================
create table public.reports (
  id uuid primary key default uuid_generate_v4(),
  reporter_id uuid references public.profiles(id) on delete set null,
  reported_id uuid references public.profiles(id) on delete set null,
  reason text not null,
  details text,
  status text default 'pending' check (status in ('pending', 'reviewed', 'dismissed', 'actioned')),
  created_at timestamptz default now()
);

alter table public.reports enable row level security;

create policy "Users can submit reports"
  on public.reports for insert
  with check (auth.uid() = reporter_id);

create policy "Users can view own reports"
  on public.reports for select
  using (auth.uid() = reporter_id);

-- ============================================
-- INDEXES
-- ============================================
create index idx_profiles_username on public.profiles(username);
create index idx_profiles_bukoline_id on public.profiles(bukoline_id);
create index idx_contacts_user_id on public.contacts(user_id);
create index idx_contact_requests_receiver on public.contact_requests(receiver_id);
create index idx_calls_caller on public.calls(caller_id);
create index idx_calls_receiver on public.calls(receiver_id);
create index idx_calls_status on public.calls(status);
create index idx_notifications_user on public.notifications(user_id, read);

-- ============================================
-- AUTO-UPDATE updated_at
-- ============================================
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at
  before update on public.profiles
  for each row execute function public.handle_updated_at();

create trigger calls_updated_at
  before update on public.calls
  for each row execute function public.handle_updated_at();

create trigger contact_requests_updated_at
  before update on public.contact_requests
  for each row execute function public.handle_updated_at();

create trigger user_settings_updated_at
  before update on public.user_settings
  for each row execute function public.handle_updated_at();

-- ============================================
-- AUTO-CREATE PROFILE ON SIGNUP
-- ============================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, display_name, bukoline_id)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)),
    'BKL-' || upper(substring(replace(new.id::text, '-', ''), 1, 8))
  );

  insert into public.user_settings (user_id)
  values (new.id);

  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
