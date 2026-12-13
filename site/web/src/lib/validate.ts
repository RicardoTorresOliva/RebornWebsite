export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Texto recortado y acotado; '' si no es string. */
export function clean(v: unknown, max = 200): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

/** Ruta interna segura para redirigir tras el login (evita open redirect). */
export function safeNext(v: unknown, fallback = '/miembros'): string {
  const s = typeof v === 'string' ? v : '';
  return s.startsWith('/') && !s.startsWith('//') && !s.startsWith('/\\') ? s : fallback;
}
