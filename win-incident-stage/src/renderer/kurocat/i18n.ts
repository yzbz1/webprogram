/** Minimal Chinese i18n shim for embedded KuroCat 2D canvas. */

export function t(key: string, fallback?: string): string {
  if (key.includes('privacy')) return '隐私保护';
  return fallback ?? key;
}
