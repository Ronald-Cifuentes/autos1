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

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s\-\+\(\)]{8,20}$/;

export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(sanitizeString(email));
}

export function isValidPhone(phone: string): boolean {
  return PHONE_REGEX.test(sanitizeString(phone));
}
