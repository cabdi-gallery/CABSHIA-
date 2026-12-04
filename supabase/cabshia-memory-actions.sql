-- CABSHIA shared Memory Wall likes and saves
-- Run once in Supabase Dashboard > SQL Editor > New query.

create table if not exists public.memory_likes (
  memory_id uuid not null references public.memories(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (memory_id, user_id)
);

create table if not exists public.memory_saves (
  memory_id uuid not null references public.memories(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (memory_id, user_id)
);

create index if not exists memory_likes_memory_id_idx on public.memory_likes(memory_id);
create index if not exists memory_saves_memory_id_idx on public.memory_saves(memory_id);

alter table public.memory_likes enable row level security;
alter table public.memory_saves enable row level security;

grant select, insert, delete on public.memory_likes to authenticated;
grant select, insert, delete on public.memory_saves to authenticated;

drop policy if exists "CABSHIA members can read memory likes" on public.memory_likes;
create policy "CABSHIA members can read memory likes"
on public.memory_likes for select to authenticated
using (public.is_cabshia_user());

drop policy if exists "Users can like memories as themselves" on public.memory_likes;
create policy "Users can like memories as themselves"
on public.memory_likes for insert to authenticated
with check (public.is_cabshia_user() and user_id = auth.uid());

drop policy if exists "Users can remove their own memory likes" on public.memory_likes;
create policy "Users can remove their own memory likes"
on public.memory_likes for delete to authenticated
using (public.is_cabshia_user() and user_id = auth.uid());

drop policy if exists "CABSHIA members can read memory saves" on public.memory_saves;
create policy "CABSHIA members can read memory saves"
on public.memory_saves for select to authenticated
using (public.is_cabshia_user());

drop policy if exists "Users can save memories as themselves" on public.memory_saves;
create policy "Users can save memories as themselves"
on public.memory_saves for insert to authenticated
with check (public.is_cabshia_user() and user_id = auth.uid());

drop policy if exists "Users can remove their own memory saves" on public.memory_saves;
create policy "Users can remove their own memory saves"
on public.memory_saves for delete to authenticated
using (public.is_cabshia_user() and user_id = auth.uid());
