-- Lughati: tabel untuk menyimpan riwayat latihan pengguna anonim.
-- Jalankan melalui Supabase Dashboard > SQL Editor.

create table if not exists public.learning_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  module text not null check (module in ('mufradat', 'nahwu', 'shorof', 'kalimat')),
  lesson_id text not null,
  score integer not null check (score >= 0),
  total_questions integer not null check (total_questions > 0),
  answers jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists learning_attempts_user_created_idx
  on public.learning_attempts (user_id, created_at desc);

alter table public.learning_attempts enable row level security;

-- Pengguna hanya dapat membaca riwayat miliknya sendiri.
create policy "Users can read their own attempts"
  on public.learning_attempts
  for select
  to authenticated
  using (auth.uid() = user_id);

-- Pengguna anonim yang sudah memperoleh session hanya dapat menambahkan data miliknya.
create policy "Users can insert their own attempts"
  on public.learning_attempts
  for insert
  to authenticated
  with check (auth.uid() = user_id);

create policy "Users can delete their own attempts"
  on public.learning_attempts
  for delete
  to authenticated
  using (auth.uid() = user_id);

grant select, insert, delete on public.learning_attempts to authenticated;
