-- Create the parking_locations table
create table if not exists parking_locations (
  id          uuid primary key default gen_random_uuid(),
  name        text not null unique,
  type        text not null check (type in ('garage', 'parking_lot')),
  free_spaces integer not null default 0,
  updated_at  timestamptz not null default now()
);

-- Enable RLS with public read access (anon key can read, only service role can write)
alter table parking_locations enable row level security;

create policy "Public read access"
  on parking_locations
  for select
  using (true);
