import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://ddsjbebufjaktbycepfs.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRkc2piZWJ1Zmpha3RieWNlcGZzIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MTIyNzM1OCwiZXhwIjoyMDk2ODAzMzU4fQ.79norhCGKqzjKq4Aojq5wbxc262EBVl6L_6IaWSyVtQ";

export const supabase = createClient(supabaseUrl, supabaseKey);