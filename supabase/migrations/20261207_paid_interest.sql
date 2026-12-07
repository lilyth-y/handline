-- Paid detailed reading demand test (impressions + notify-me clicks). No PII.
-- Does NOT touch palm_features. Anon clients INSERT only via publishable key + RLS.

create table public.paid_interest_events (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  event text not null check (event in ('impression', 'click')),
  type_id text check (type_id is null or char_length(type_id) <= 32),
  lang text check (lang is null or char_length(lang) <= 16),
  in_play_app boolean,
  anon_id text check (anon_id is null or char_length(anon_id) <= 64),
  referrer_host text check (referrer_host is null or char_length(referrer_host) <= 253),
  is_test boolean not null default false
);

create index paid_interest_events_created_idx on public.paid_interest_events (created_at desc);
create index paid_interest_events_event_created_idx on public.paid_interest_events (event, created_at desc);

alter table public.paid_interest_events enable row level security;

create policy paid_interest_events_anon_insert
  on public.paid_interest_events
  for insert
  to anon
  with check (true);

revoke all on table public.paid_interest_events from anon, authenticated, public;
grant insert on table public.paid_interest_events to anon;