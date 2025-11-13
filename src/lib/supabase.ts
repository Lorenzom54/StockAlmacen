import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database';

// Configuración - Edita estos valores con tus credenciales de Supabase
// Obtén estos valores en: Supabase Dashboard → Settings → API
const SUPABASE_CONFIG = {
  url: 'https://tsomvuzwgyphizrtlkod.supabase.co', // Tu Project URL de Supabase
  anonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRzb212dXp3Z3lwaGl6cnRsa29kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5MjY0NzMsImV4cCI6MjA3ODUwMjQ3M30.vKo2snQWy2aKVI4w11N8NqhV-8ULhBh33D8pP-xN7H0', // Tu anon/public key de Supabase
};

// Intentar usar variables de entorno primero, si no existen usar configuración directa
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || SUPABASE_CONFIG.url;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || SUPABASE_CONFIG.anonKey;

if (!supabaseUrl || !supabaseAnonKey || supabaseAnonKey === 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRzb212dXp3Z3lwaGl6cnRsa29kIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI5MjY0NzMsImV4cCI6MjA3ODUwMjQ3M30.vKo2snQWy2aKVI4w11N8NqhV-8ULhBh33D8pP-xN7H0') {
  throw new Error('Missing Supabase environment variables. Por favor, edita src/lib/supabase.ts y agrega tu anonKey en SUPABASE_CONFIG');
}

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);
