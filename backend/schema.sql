CREATE TABLE IF NOT EXISTS courses (
  slug text PRIMARY KEY, title text NOT NULL, topic text NOT NULL, level text NOT NULL,
  summary text NOT NULL, project text NOT NULL, image text NOT NULL, outcomes jsonb NOT NULL,
  modules jsonb NOT NULL, position int NOT NULL
);
CREATE TABLE IF NOT EXISTS accounts (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY, email text UNIQUE NOT NULL, name text NOT NULL,
  password_hash text NOT NULL, role text NOT NULL DEFAULT 'student' CHECK (role IN ('student','mentor','admin'))
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash text PRIMARY KEY, account_id bigint NOT NULL REFERENCES accounts ON DELETE CASCADE,
  expires_at timestamptz NOT NULL
);
CREATE TABLE IF NOT EXISTS course_interest (
  account_id bigint REFERENCES accounts ON DELETE CASCADE, course_slug text REFERENCES courses,
  created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(account_id,course_slug)
);
CREATE TABLE IF NOT EXISTS login_attempts (
  key text PRIMARY KEY, failures integer NOT NULL, since timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS mentor_courses (
  account_id bigint REFERENCES accounts ON DELETE CASCADE, course_slug text REFERENCES courses,
  PRIMARY KEY(account_id,course_slug)
);
CREATE TABLE IF NOT EXISTS enquiries (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL, email text NOT NULL, topic text NOT NULL, message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS phone text;
ALTER TABLE enquiries ADD COLUMN IF NOT EXISTS course_slug text REFERENCES courses(slug);
