create extension if not exists "uuid-ossp";

create table if not exists public.leave_requests (
  id uuid primary key default gen_random_uuid(),
  leave_type text not null,
  start_date date not null,
  end_date date not null,
  duration_days integer not null,
  reason text not null,
  supporting_documents_url text,
  handover_to text,
  status text not null default 'Pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.leave_requests disable row level security;

-- Uncomment below to enable RLS once auth is wired up:
-- alter table public.leave_requests enable row level security;
-- create policy "Allow public read" on public.leave_requests for select using (true);
-- create policy "Allow public insert" on public.leave_requests for insert with check (true);
-- create policy "Allow public update" on public.leave_requests for update using (true);
