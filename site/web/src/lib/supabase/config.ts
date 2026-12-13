/** El sitio funciona sin Supabase (páginas públicas); el acceso de miembros se activa al definir estas variables. */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
export const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? '';
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);
