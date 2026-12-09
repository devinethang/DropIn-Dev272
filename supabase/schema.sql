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
  user_id uuid not null references auth.users(id),
  primary key (game_id, user_id)
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  avatar_url text,
  bio text
);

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

alter table public.messages enable row level security;
grant select, insert on public.messages to authenticated;

create policy "Users read their own messages"
on public.messages for select to authenticated
using (auth.uid() = sender_id or auth.uid() = receiver_id);

create policy "Users send as themselves"
on public.messages for insert to authenticated
with check (auth.uid() = sender_id);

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

create unique index if not exists profiles_username_lower_unique
on public.profiles (lower(username));

grant select, insert, update on public.profiles to authenticated;

alter table public.profiles enable row level security;

create policy "Anyone signed in can search profiles"
on public.profiles for select to authenticated
using (true);

create policy "Users can create their own profile"
on public.profiles for insert to authenticated
with check (auth.uid() = id);

create policy "Users can update their own profile"
on public.profiles for update to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'avatars',
  'avatars',
  false,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
);

create policy "Authenticated users can view profile photos"
on storage.objects for select to authenticated
using (bucket_id = 'avatars');

create policy "Users can upload their own profile photos"
on storage.objects for insert to authenticated
with check (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can update their own profile photos"
on storage.objects for update to authenticated
using (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);

create policy "Users can delete their own profile photos"
on storage.objects for delete to authenticated
using (
  bucket_id = 'avatars'
  and (storage.foldername(name))[1] = auth.uid()::text
);