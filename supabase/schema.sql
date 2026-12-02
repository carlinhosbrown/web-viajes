-- Tabla de escapadas de Findeando.
-- Ejecuta esto en Supabase → SQL Editor, y después `npm run seed`.

create table if not exists public.escapadas (
  slug          text primary key,
  ciudad        text not null,
  emoji         text not null default '',
  pais          text not null,
  iata          text not null,
  precio_total  numeric(8,2) not null,
  gancho        text not null,
  fecha_ida     date not null,
  fecha_vuelta  date not null,
  ida           jsonb not null,
  vuelta        jsonb not null,
  precio_vuelos numeric(8,2) not null,
  alojamiento   jsonb not null,
  plan          jsonb not null,
  pregunta      text not null default '',
  hashtags      text[] not null default '{}',
  consultado    date not null default current_date,
  publicada     boolean not null default true,
  creada        timestamptz not null default now()
);

create index if not exists escapadas_fecha_ida_idx on public.escapadas (fecha_ida);

-- Lectura pública solo de las escapadas publicadas. Escribir requiere la service key.
alter table public.escapadas enable row level security;

drop policy if exists "Lectura pública de escapadas publicadas" on public.escapadas;
create policy "Lectura pública de escapadas publicadas"
  on public.escapadas for select
  using (publicada = true);

-- Foto de portada de cada escapada: { "url": "...", "autor": "...", "pie": "..." }
alter table public.escapadas add column if not exists foto jsonb;

-- Excursiones y avisos (diciembre 2026). La habitación individual puede quedar sin precio.
alter table public.escapadas add column if not exists actividades jsonb not null default '[]';
alter table public.escapadas add column if not exists notas text[] not null default '{}';
alter table public.escapadas alter column precio_total drop not null;
