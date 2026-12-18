-- Ejecuta este script una vez en Supabase: SQL Editor > New query > Run.
create table if not exists public.choco_players (
  id uuid primary key,
  nickname text not null check (char_length(nickname) between 3 and 16),
  completed text[] not null default '{}',
  score integer not null default 0 check (score between 0 and 600),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Un apodo no se puede repetir (sin distinguir mayúsculas).
create unique index if not exists choco_players_nickname_key on public.choco_players (lower(nickname));
create index if not exists choco_players_score_idx on public.choco_players (score desc, updated_at asc);

-- RLS activado y SIN políticas: el navegador no puede leer ni escribir directo.
-- Solo el servidor de la app (clave service_role) accede a esta tabla.
alter table public.choco_players enable row level security;
