import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// Para componentes servidor: usa moneda por defecto (NEXT_PUBLIC_DEFAULT_CURRENCY)
import { formatPrice as formatPriceCurrency, getDefaultCurrency } from './currency';
export function formatPrice(price: number): string {
  return formatPriceCurrency(price, getDefaultCurrency());
}

export function formatMileage(mileage: number): string {
  return new Intl.NumberFormat('es-CL').format(mileage) + ' km';
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('es-CL', {
    dateStyle: 'long',
  }).format(new Date(date));
}

export const FUEL_LABELS: Record<string, string> = {
  gasoline: 'Bencina',
  diesel: 'Diésel',
  hybrid: 'Híbrido',
  electric: 'Eléctrico',
  flex: 'Flex',
};

export const TRANSMISSION_LABELS: Record<string, string> = {
  manual: 'Manual',
  automatic: 'Automática',
  cvt: 'CVT',
  dct: 'DCT',
  semi_auto: 'Semi-automática',
};

export const DRIVE_LABELS: Record<string, string> = {
  fwd: 'Tracción delantera',
  rwd: 'Tracción trasera',
  awd: 'Tracción integral',
  '4wd': '4x4',
};

export const BODY_LABELS: Record<string, string> = {
  sedan: 'Sedán',
  suv: 'SUV',
  hatchback: 'Hatchback',
  pickup: 'Pickup',
  coupe: 'Coupé',
  wagon: 'Station wagon',
  van: 'Van',
  compact: 'Compacto',
};

export const CONDITION_LABELS: Record<string, string> = {
  new: 'Nuevo',
  used_certified: 'Usado certificado',
  used: 'Usado',
};

export const STATUS_LABELS: Record<string, string> = {
  available: 'Disponible',
  reserved: 'Reservado',
  sold: 'Vendido',
  draft: 'Borrador',
};
