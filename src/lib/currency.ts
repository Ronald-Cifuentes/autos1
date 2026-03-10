/**
 * Configuración de monedas y formato de precios
 */

export const CURRENCIES = ['COP', 'USD', 'CLP'] as const;
export type Currency = (typeof CURRENCIES)[number];

export const CURRENCY_NAMES: Record<Currency, string> = {
  COP: 'Peso colombiano',
  USD: 'Dólar estadounidense',
  CLP: 'Peso chileno',
};

export const CURRENCY_LOCALES: Record<Currency, string> = {
  COP: 'es-CO',
  USD: 'en-US',
  CLP: 'es-CL',
};

// Tasas de conversión desde la moneda base (1 base = rate)
// La moneda base es donde se almacenan los precios en DB
function getBaseCurrency(): Currency {
  if (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_BASE_CURRENCY) {
    const c = process.env.NEXT_PUBLIC_BASE_CURRENCY as Currency;
    if (CURRENCIES.includes(c)) return c;
  }
  return 'COP';
}

// Tasas: 1 COP = rate en la moneda destino
const RATES_FROM_COP: Record<Currency, number> = {
  COP: 1,
  USD: 0.00025, // 1 COP ≈ 0.00025 USD (~4000 COP = 1 USD)
  CLP: 0.225,   // 1 COP ≈ 0.225 CLP (~1 USD = 4000 COP = 900 CLP)
};

export function convertToCurrency(amount: number, toCurrency: Currency): number {
  const base = getBaseCurrency();
  if (toCurrency === base) return amount;
  // Convertir desde base (asumimos COP si no está definido) hacia toCurrency
  const fromBase = base === 'COP' ? 1 : 1 / (RATES_FROM_COP[base] || 1);
  const toRate = RATES_FROM_COP[toCurrency] ?? 1;
  return amount * fromBase * toRate;
}

export function formatPrice(price: number, currency: Currency = 'COP'): string {
  const amount = convertToCurrency(price, currency);
  const locale = CURRENCY_LOCALES[currency];
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency,
    minimumFractionDigits: currency === 'USD' ? 2 : 0,
    maximumFractionDigits: currency === 'USD' ? 2 : 0,
  };
  return new Intl.NumberFormat(locale, options).format(amount);
}

export function getDefaultCurrency(): Currency {
  if (typeof process !== 'undefined' && process.env?.NEXT_PUBLIC_DEFAULT_CURRENCY) {
    const c = process.env.NEXT_PUBLIC_DEFAULT_CURRENCY as Currency;
    if (CURRENCIES.includes(c)) return c;
  }
  return 'COP';
}
