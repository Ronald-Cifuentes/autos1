/**
 * Sanitización de inputs para prevenir XSS e inyección
 * Principio: Single Responsibility - solo sanitización
 */
const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#x27;',
  '/': '&#x2F;',
  '`': '&#x60;',
  '=': '&#x3D;',
};

export function sanitizeString(input: unknown): string {
  if (input == null) return '';
  const str = String(input);
  return str.replace(/[&<>"'`=/]/g, (char) => HTML_ENTITIES[char] ?? char);
}

export function sanitizeForDisplay(input: unknown): string {
  return sanitizeString(input).slice(0, 10000);
}
