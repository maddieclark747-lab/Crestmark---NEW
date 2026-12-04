import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type SubmissionStatus = "idle" | "sending" | "sent" | "error";

export async function submitForm(
  formType: "contact" | "opportunity" | "partnership",
  payload: Record<string, string | boolean | string[]>,
): Promise<void> {
  const { error } = await supabase.from("form_submissions").insert({
    form_type: formType,
    payload,
  });
  if (error) throw new Error(error.message);
}
