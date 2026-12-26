create extension if not exists vector;
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'citizen' check (role in ('citizen','moderator','admin')),
  preferred_lang text not null default 'en' check (preferred_lang in ('en','hi','te','bn')),
  credits int not null default 3,
  created_at timestamptz not null default now()
);
create table if not exists public.knowledge_cache (
  id uuid primary key default gen_random_uuid(),
  lang text not null check (lang in ('en','hi','te','bn')),
  law_regime text not null check (law_regime in ('BNS_2023','IPC_1860','CIVIL_STATUTE')),
  question_hash text not null,
  question_text text not null,
  answer_text text not null,
  citations jsonb not null default '[]',
  embedding vector(1536),
  verified boolean not null default false,
  hit_count int not null default 1,
  created_at timestamptz not null default now(),
  unique (lang, law_regime, question_hash)
);
create table if not exists public.cashfree_orders (
  order_id text primary key,
  user_id uuid references auth.users(id) on delete set null,
  plan_code text not null,
  amount_inr numeric(10,2) not null,
  status text not null default 'PENDING' check (status in ('PENDING','PAID','FAILED')),
  cf_payment_id text unique,
  webhook_payload jsonb,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);
alter table public.profiles enable row level security;
alter table public.knowledge_cache enable row level security;
alter table public.cashfree_orders enable row level security;
create policy "users_read_own_profile" on public.profiles for select using (auth.uid() = id);
create policy "users_update_own_profile" on public.profiles for update using (auth.uid() = id);
create policy "public_read_verified_cache" on public.knowledge_cache for select using (verified = true);
create policy "users_read_own_orders" on public.cashfree_orders for select using (auth.uid() = user_id);
