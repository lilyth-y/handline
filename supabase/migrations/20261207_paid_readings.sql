-- Paid detailed palm readings (orders + server-confirmed Toss Payments).
-- Does NOT touch palm_features. Apply manually in Supabase SQL editor when ENABLE_PAID_READING is turned on.
-- Service role only for reads/writes; web app uses Vercel serverless with SUPABASE_SERVICE_ROLE_KEY.

create table public.paid_readings (
  id uuid primary key default gen_random_uuid(),
  order_id text not null unique check (char_length(order_id) between 6 and 64),
  amount integer not null check (amount > 0 and amount <= 1000000),
  currency text not null default 'KRW' check (currency = 'KRW'),
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed', 'cancelled')),
  toss_payment_key text check (toss_payment_key is null or char_length(toss_payment_key) <= 200),
  toss_order_id text check (toss_order_id is null or char_length(toss_order_id) <= 64),
  type_id text not null check (type_id in (
    'gold','fire','moon','star','wind','sun','cloud','flower','rock','wave','lightning','galaxy'
  )),
  analysis_snapshot jsonb not null check (
    jsonb_typeof(analysis_snapshot) = 'object'
    and pg_column_size(analysis_snapshot) <= 16384
  ),
  detailed_reading jsonb check (detailed_reading is null or pg_column_size(detailed_reading) <= 65536),
  paid_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  is_test boolean not null default false
);

create index paid_readings_status_created_idx on public.paid_readings (status, created_at desc);
create index paid_readings_order_id_idx on public.paid_readings (order_id);

alter table public.paid_readings enable row level security;
-- No policies for anon/authenticated: all access via service role from Vercel API only.
revoke all on table public.paid_readings from anon, authenticated, public;

create or replace function public.paid_readings_touch_updated_at() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.updated_at = now();
  return new;
end $$;

create trigger paid_readings_updated_at before update on public.paid_readings
  for each row execute function public.paid_readings_touch_updated_at();