/*
  # Restrict form_submissions privileges to insert-only

  1. Security
     - Revoke SELECT, UPDATE and DELETE on public.form_submissions from anon and authenticated.
     - Keep INSERT so the public contact and opportunity forms keep working.
*/

REVOKE SELECT, UPDATE, DELETE ON public.form_submissions FROM anon, authenticated;
GRANT INSERT ON public.form_submissions TO anon, authenticated;
