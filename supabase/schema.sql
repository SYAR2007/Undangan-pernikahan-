-- Jalankan sekali di Supabase Dashboard > SQL Editor.
-- Kebijakan ini mengizinkan pengunjung mengirim RSVP/ucapan secara publik.
-- Tabel RSVP tidak memiliki kebijakan SELECT publik; data kehadiran hanya
-- dapat dilihat pemilik project melalui dashboard Supabase.

create table if not exists public.wedding_rsvps (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 70),
  attendance text not null check (attendance in ('Hadir', 'Tidak hadir')),
  guest_count text not null default '1 orang',
  wish text,
  created_at timestamptz not null default now()
);

create table if not exists public.wedding_wishes (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 70),
  wish text not null check (char_length(wish) between 1 and 500),
  created_at timestamptz not null default now()
);

grant usage on schema public to anon, authenticated;

alter table public.wedding_rsvps enable row level security;
alter table public.wedding_wishes enable row level security;

drop policy if exists "Public can submit wedding RSVP" on public.wedding_rsvps;
create policy "Public can submit wedding RSVP"
  on public.wedding_rsvps for insert to anon, authenticated
  with check (char_length(name) between 1 and 70);

drop policy if exists "Public can submit wedding wishes" on public.wedding_wishes;
create policy "Public can submit wedding wishes"
  on public.wedding_wishes for insert to anon, authenticated
  with check (char_length(name) between 1 and 70 and char_length(wish) between 1 and 500);

drop policy if exists "Public can read wedding wishes" on public.wedding_wishes;
create policy "Public can read wedding wishes"
  on public.wedding_wishes for select to anon, authenticated
  using (true);

grant insert on public.wedding_rsvps to anon, authenticated;
grant insert, select on public.wedding_wishes to anon, authenticated;
