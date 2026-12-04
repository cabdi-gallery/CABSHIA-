-- CABSHIA Night & Morning Messages
-- Private drafts; recipient can read only after release_at.
-- Initial version stores text and emoji. Media support will be added separately.

create table if not exists public.friendship_messages (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  message_date date not null,
  message_text text not null check (char_length(message_text) between 1 and 3000),
  release_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint friendship_messages_not_self check (sender_id <> recipient_id),
  constraint friendship_messages_one_per_sender_per_day unique (sender_id, message_date)
);

create index if not exists friendship_messages_recipient_release_idx
  on public.friendship_messages(recipient_id, release_at desc);

alter table public.friendship_messages enable row level security;

grant select, insert, update on public.friendship_messages to authenticated;

drop policy if exists "CABSHIA users can read own drafts and released messages" on public.friendship_messages;
create policy "CABSHIA users can read own drafts and released messages"
on public.friendship_messages for select to authenticated
using (
  public.is_cabshia_user()
  and (
    sender_id = auth.uid()
    or (recipient_id = auth.uid() and release_at <= now())
  )
);

drop policy if exists "CABSHIA users can create messages as themselves" on public.friendship_messages;
create policy "CABSHIA users can create messages as themselves"
on public.friendship_messages for insert to authenticated
with check (
  public.is_cabshia_user()
  and sender_id = auth.uid()
  and recipient_id <> auth.uid()
);

drop policy if exists "CABSHIA users can update their own messages" on public.friendship_messages;
create policy "CABSHIA users can update their own messages"
on public.friendship_messages for update to authenticated
using (
  public.is_cabshia_user()
  and sender_id = auth.uid()
)
with check (
  public.is_cabshia_user()
  and sender_id = auth.uid()
  and recipient_id <> auth.uid()
);
