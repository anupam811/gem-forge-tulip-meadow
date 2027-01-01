-- Bench log: stills, films, and notes filed onto the public site.
-- Rows are unowned (no accounts). No bulk-delete statement lives in the app.

create table if not exists media (
  id text primary key,
  kind text not null check (kind in ('image', 'video', 'note')),
  slot text not null check (slot in ('home', 'crds', 'lif', 'flows')),
  title text not null,
  caption text not null default '',
  body text not null default '',
  src text not null default '',
  mime text not null default '',
  created_at text not null
);

create index if not exists media_slot_created_idx on media (slot, created_at);
