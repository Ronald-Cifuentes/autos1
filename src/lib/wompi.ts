import { createHash } from 'crypto';

const WOMPI_CHECKOUT_URL = 'https://checkout.wompi.co/p';
const WOMPI_CURRENCY = 'COP';

export interface WompiCheckoutParams {
  amountInCents: number;
  reference: string;
  customerEmail?: string;
  customerName?: string;
  redirectUrl?: string;
}

/**
 * Genera la firma de integridad requerida por Wompi.
 * Fórmula: SHA256(reference + amountInCents + currency + integritySecret)
 * @see https://docs.wompi.co/en/docs/colombia/widget-checkout-web/#step-3-generate-an-integrity-signature
 */
export function generateWompiSignature(
  reference: string,
  amountInCents: number,
  currency: string,
  integritySecret: string,
  expirationTime?: string
): string {
  const parts = expirationTime
    ? [reference, String(amountInCents), currency, expirationTime, integritySecret]
    : [reference, String(amountInCents), currency, integritySecret];
  const concatenated = parts.join('');
  return createHash('sha256').update(concatenated).digest('hex');
}

/**
 * Genera una referencia única para la transacción.
 */
export function generatePaymentReference(prefix = 'ord'): string {
  const timestamp = Date.now().toString(36);
  const random = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Convierte precio en COP a centavos (Wompi usa centavos).
 * Ej: 95000 COP -> 9500000 centavos
 */
export function toWompiCents(amountCop: number): number {
  return Math.round(amountCop * 100);
}

/**
 * Construye la URL de redirección al Web Checkout de Wompi.
 */
export function buildWompiCheckoutUrl(params: WompiCheckoutParams): string {
  const publicKey = process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY;
  const integritySecret = process.env.WOMPI_INTEGRITY_SECRET;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  if (!publicKey || !integritySecret) {
    throw new Error('Wompi no está configurado. Añade NEXT_PUBLIC_WOMPI_PUBLIC_KEY y WOMPI_INTEGRITY_SECRET en .env');
  }

  const signature = generateWompiSignature(
    params.reference,
    params.amountInCents,
    WOMPI_CURRENCY,
    integritySecret
  );

  const searchParams = new URLSearchParams({
    'public-key': publicKey,
    currency: WOMPI_CURRENCY,
    'amount-in-cents': String(params.amountInCents),
    reference: params.reference,
    'signature:integrity': signature,
    'redirect-url': params.redirectUrl || `${siteUrl}/carrito?success=1`,
  });

  if (params.customerEmail) {
    searchParams.set('customer-data:email', params.customerEmail);
  }
  if (params.customerName) {
    searchParams.set('customer-data:full-name', params.customerName);
  }

  return `${WOMPI_CHECKOUT_URL}?${searchParams.toString()}`;
}

export function isWompiConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_WOMPI_PUBLIC_KEY &&
    process.env.WOMPI_INTEGRITY_SECRET
  );
}
