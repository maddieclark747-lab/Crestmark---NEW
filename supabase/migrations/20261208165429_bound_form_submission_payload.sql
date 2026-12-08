/*
  # Bound the size and shape of public form submissions

  1. Constraints
     - payload must be a JSON object and at most 64 KB.
  2. Security
     - Replace the always-true insert policy with one enforcing the same bound,
       so an anonymous caller cannot store unbounded data through the Data API.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'form_submissions_payload_bounded'
  ) THEN
    ALTER TABLE public.form_submissions
      ADD CONSTRAINT form_submissions_payload_bounded
      CHECK (jsonb_typeof(payload) = 'object' AND pg_column_size(payload) <= 65536);
  END IF;
END $$;

DROP POLICY IF EXISTS "Visitors can submit forms" ON public.form_submissions;
CREATE POLICY "Visitors can submit forms"
ON public.form_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (
  jsonb_typeof(payload) = 'object'
  AND pg_column_size(payload) <= 65536
);
