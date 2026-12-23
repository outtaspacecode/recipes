CREATE TABLE sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  member_id UUID NOT NULL REFERENCES members(id),

  token_hash CHAR(64) UNIQUE NOT NULL,

  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT sessions_token_hash_format
    CHECK (token_hash ~ '^[0-9a-f]{64}$')
);

CREATE INDEX sessions_member_id_idx
  ON sessions (member_id);

CREATE INDEX sessions_expires_at_idx
  ON sessions (expires_at);
