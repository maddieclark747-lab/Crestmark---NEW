/*
  # Validate the submission category server-side

  1. Constraints
     - form_type must be one of contact, opportunity, partnership.
  2. Security
     - Insert policy also enforces the category, so the browser cannot store
       submissions outside the categories the operator reviews.
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'form_submissions_form_type_valid'
  ) THEN
    ALTER TABLE public.form_submissions
      ADD CONSTRAINT form_submissions_form_type_valid
      CHECK (form_type IN ('contact', 'opportunity', 'partnership'));
  END IF;
END $$;

DROP POLICY IF EXISTS "Visitors can submit forms" ON public.form_submissions;
CREATE POLICY "Visitors can submit forms"
ON public.form_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (
  form_type IN ('contact', 'opportunity', 'partnership')
  AND jsonb_typeof(payload) = 'object'
  AND pg_column_size(payload) <= 65536
);
