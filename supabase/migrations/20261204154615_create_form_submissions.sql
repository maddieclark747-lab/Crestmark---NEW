/*
# Store website form submissions

1. New Tables
- `form_submissions` — one row per website form submission (contact form, opportunity form, partnerships quick form).
  - `id` (uuid, primary key, auto-generated)
  - `form_type` (text, not null) — which form was submitted: "contact", "opportunity", or "partnership"
  - `payload` (jsonb, not null) — the full set of fields the visitor filled in (name, email, phone, message details, etc.), stored flexibly because each form has different fields
  - `created_at` (timestamp, defaults to now)

2. Security
- RLS enabled on `form_submissions`.
- Grant INSERT to `anon` and `authenticated` (visitors submit forms without signing in).
- Insert-only policy: website visitors may create submissions, but nothing can be read, changed, or deleted through the public site — submitted inquiries stay private.
- Grant service_role full access implicitly (server-side admin bypasses RLS).
*/

CREATE TABLE IF NOT EXISTS form_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  form_type text NOT NULL,
  payload jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE form_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT ON form_submissions TO anon, authenticated;

DROP POLICY IF EXISTS "Visitors can submit forms" ON form_submissions;
CREATE POLICY "Visitors can submit forms"
ON form_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (true);
