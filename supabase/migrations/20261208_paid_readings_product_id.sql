-- Optional column for paid product catalog (apply manually with paid_readings table).
alter table public.paid_readings
  add column if not exists product_id text not null default 'detailed_reading'
  check (product_id in ('detailed_reading', 'bundle_compatibility'));

create index if not exists paid_readings_product_id_idx on public.paid_readings (product_id);