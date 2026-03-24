import { createClient } from '@supabase/supabase-js';
import { Database } from '@/types/database';

// As variáveis de ambiente serão preenchidas automaticamente após clicar em "Add Supabase"
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://placeholder.supabase.co";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "placeholder";

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);