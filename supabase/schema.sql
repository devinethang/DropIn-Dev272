-- contains instructions to create the tables from scratch. don’t need to run it because the tables already exist. 
-- Development policies allow anyone with the public keyto read, create and delete games and participants. Rfor real use we will need stricter policies
create table public.games (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  sport text not null,
  description text,
  event_date timestamptz not null,
  location text not null,
  capacity integer not null check (capacity > 0),
  created_by uuid not null references auth.users(id)
);

create table public.participants (
  game_id uuid not null references public.games(id) on delete cascade,
  user_id uuid not null references auth.users(id)
  primary key (game_id, user_id)
);

create table public.profiles (
  id uuid not null,
  avatar_url text null,
  bio text null,
  username text null,
  constraint profiles_pkey primary key (id),
  constraint profiles_id_fkey foreign KEY (id) references auth.users (id) on delete CASCADE
) TABLESPACE pg_default;

create table public.messages (
  id uuid not null default gen_random_uuid (),
  sender_id uuid not null default auth.uid (),
  receiver_id uuid not null,
  content text not null,
  created_at timestamp with time zone not null default now(),
  constraint messages_pkey primary key (id),
  constraint messages_receiver_id_fkey foreign KEY (receiver_id) references profiles (id),
  constraint messages_sender_id_fkey foreign KEY (sender_id) references profiles (id)
) TABLESPACE pg_default;

grant select, insert, update, delete on public.games, public.participants to anon, authenticated;

alter table public.games enable row level security;
alter table public.participants enable row level security;
alter table public.participants
add constraint participants_game_user_unique unique (game_id, user_id);

create policy "dev: read games" on public.games for select to anon, authenticated using (true);
create policy "Users can create games as themselves" on public.games for insert to authenticated with check (auth.uid() = created_by);
create policy "Hosts can cancel their games" on public.games for delete to authenticated using (auth.uid() = created_by);
create policy "Signed-in users can view participants" on public.participants for select to authenticated using (true);
create policy "Users join as themselves" on public.participants for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can leave their games" on public.participants for delete to authenticated using (auth.uid() = user_id);

create function public.add_game_host() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  insert into public.participants (game_id, user_id)
  values (new.id, new.created_by);
  return new;
end;
$$;

create trigger add_game_host
after insert on public.games
for each row execute function public.add_game_host();
