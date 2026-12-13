import type { NextRequest } from 'next/server';
import { updateSession } from '@/lib/supabase/proxy';

export async function proxy(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  // Solo rutas que leen o necesitan la sesión; las páginas públicas siguen estáticas.
  matcher: ['/miembros/:path*', '/entrar', '/auth/:path*'],
};
