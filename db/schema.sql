-- Default durable store for K-AARB submission intake.
-- Apply this in Supabase SQL editor or any Postgres database.
-- The public site never reads pending submissions.

create table if not exists kaarb_submissions (
  id uuid primary key,
  status text not null default 'pending' check (status = 'pending'),
  created_at timestamptz not null default now(),
  edition_id text not null,
  model_name text not null,
  model_vendor text,
  contact_email text not null,
  notes text,
  answers jsonb not null,
  client_key_hash text not null
);

create index if not exists kaarb_submissions_client_created_idx
  on kaarb_submissions (client_key_hash, created_at desc);

alter table kaarb_submissions enable row level security;

-- No public policies: the serverless function uses the database URL
-- with a privileged role. Do not expose this table through the anon key.
