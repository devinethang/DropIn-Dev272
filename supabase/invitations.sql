-- Email invitations (#60)
-- Run once in the Supabase SQL Editor (project dropin-dev272).

create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  game_id uuid not null references public.games(id) on delete cascade,
  sender_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  recipient_email text not null
    check (recipient_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  status text not null default 'pending'
    check (status in ('pending', 'sent', 'failed', 'accepted', 'declined')),
  created_at timestamptz not null default now()
);

-- Only one open invite per game and email address.
create unique index if not exists invitations_one_open_invite
  on public.invitations (game_id, lower(recipient_email))
  where status in ('pending', 'sent');

grant select, insert, update on public.invitations to authenticated;

alter table public.invitations enable row level security;

-- Invites need a signed-in user (sign-in from #36).
-- Senders see invites they sent; recipients see invites sent to their email.
create policy "read own invitations" on public.invitations
  for select to authenticated
  using (
    sender_id = auth.uid()
    or lower(recipient_email) = lower(auth.jwt() ->> 'email')
  );

create policy "send invitations" on public.invitations
  for insert to authenticated
  with check (sender_id = auth.uid());

-- Recipients accept or decline; senders can mark a failed send.
create policy "update own invitations" on public.invitations
  for update to authenticated
  using (
    sender_id = auth.uid()
    or lower(recipient_email) = lower(auth.jwt() ->> 'email')
  );
