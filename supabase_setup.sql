-- Supabase SQL Editorで実行
create table if not exists public.player_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  save_data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.player_saves enable row level security;
drop policy if exists "Players can read own save" on public.player_saves;
create policy "Players can read own save" on public.player_saves for select using (auth.uid() = user_id);
drop policy if exists "Players can insert own save" on public.player_saves;
create policy "Players can insert own save" on public.player_saves for insert with check (auth.uid() = user_id);
drop policy if exists "Players can update own save" on public.player_saves;
create policy "Players can update own save" on public.player_saves for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
