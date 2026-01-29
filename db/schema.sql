-- Simple schema for the Shoutboard

CREATE TABLE IF NOT EXISTS shouts (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS shouts_created_at_idx ON shouts (created_at DESC);
