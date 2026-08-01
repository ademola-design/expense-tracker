import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseKey = process.env.REACT_APP_SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Missing REACT_APP_SUPABASE_URL / REACT_APP_SUPABASE_KEY. " +
      "Set them in .env.local, then restart `npm start` (CRA only reads env files at startup)."
  );
}

export const supabase = createClient(supabaseUrl, supabaseKey);
