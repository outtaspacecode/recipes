CREATE TYPE family_roles AS ENUM (
  'member',
  'head',
  'child'
);

CREATE TABLE households (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  surname VARCHAR(255) NOT NULL,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

  household_id UUID NOT NULL REFERENCES households(id),
  first_name VARCHAR(255) NOT NULL,
  nickname VARCHAR(255),
  middle_name VARCHAR(255),

  birthdate DATE NOT NULL,

  email VARCHAR(255),
  role family_roles NOT NULL DEFAULT 'member',
  password_hash TEXT,

  is_admin BOOLEAN NOT NULL DEFAULT FALSE,
  is_revoked BOOLEAN NOT NULL DEFAULT FALSE,

  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

  CONSTRAINT members_role_credentials CHECK (
    (
      role = 'child'
      AND email IS NULL
      AND password_hash IS NULL
      AND is_admin = FALSE
    ) OR (
      role IN ('member', 'head')
      AND email IS NOT NULL
      AND password_hash IS NOT NULL
    )
  ),

  CONSTRAINT members_email_format
    CHECK (email ~ '^[^\s@]+@[^\s@]+\.[^\s@]+$'),

  CONSTRAINT members_email_len
    CHECK (CHAR_LENGTH(email) <= 254)
);

CREATE UNIQUE INDEX members_email_lower_idx
  ON members (LOWER(email));

CREATE INDEX members_household_id_idx
  ON members (household_id);

CREATE FUNCTION set_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER households_set_updated_at
  BEFORE UPDATE ON households
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();

CREATE TRIGGER members_set_updated_at
  BEFORE UPDATE ON members
  FOR EACH ROW EXECUTE FUNCTION set_updated_at();
