'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Heart, ShoppingCart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatMileage, FUEL_LABELS, TRANSMISSION_LABELS, CONDITION_LABELS } from '@/lib/utils';
import { useCurrency } from '@/contexts/currency-context';
import type { Vehicle } from '@/types/database';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/i18n/context';
import { useCart } from '@/contexts/cart-context';

interface VehicleCardProps {
  vehicle: Vehicle;
  isFavorite?: boolean;
  onFavoriteToggle?: (vehicleId: string) => void;
}

export function VehicleCard({ vehicle, isFavorite, onFavoriteToggle }: VehicleCardProps) {
  const { t } = useI18n();
  const { formatPrice } = useCurrency();
  const { addItem } = useCart();
  const primaryImage = vehicle.images?.find((i) => i.is_primary) || vehicle.images?.[0];
  const imgUrl = primaryImage?.url || 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800';
  const monthlyEstimate = Math.round(vehicle.price / 48);

  return (
    <Card className="group overflow-hidden transition-shadow hover:shadow-md">
      <Link href={`/vehiculos/${vehicle.slug}`} className="block" onClick={() => trackEvent('vehicle_view', { vehicle_id: vehicle.id })}>
        <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
          <Image
            src={imgUrl}
            alt={`${vehicle.brand} ${vehicle.model} ${vehicle.year}`}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            <Badge variant="secondary">{CONDITION_LABELS[vehicle.condition]}</Badge>
            {vehicle.is_promotion && <Badge variant="destructive">Oferta</Badge>}
            {vehicle.status === 'available' && <Badge variant="success">Disponible</Badge>}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-2 right-2 h-10 w-10 rounded-full bg-white/90 hover:bg-white"
            onClick={(e) => {
              e.preventDefault();
              onFavoriteToggle?.(vehicle.id);
              trackEvent('favorite_toggled', { vehicle_id: vehicle.id });
            }}
            aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            <Heart className={cn('h-5 w-5', isFavorite && 'fill-red-500 text-red-500')} />
          </Button>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
            {vehicle.brand} {vehicle.model} {vehicle.version && ` ${vehicle.version}`}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            {vehicle.year} • {vehicle.mileage != null ? formatMileage(vehicle.mileage) : '0 km'} • {FUEL_LABELS[vehicle.fuel]} • {TRANSMISSION_LABELS[vehicle.transmission]}
          </p>
          <div className="mt-3 flex items-baseline justify-between gap-2">
            <span className="text-lg font-bold text-slate-900 dark:text-slate-100">{formatPrice(vehicle.price)}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{t('catalog.from')} {formatPrice(monthlyEstimate)}/mes</span>
          </div>
          <div className="mt-3 flex gap-2">
            <span className="flex-1 flex h-11 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 font-medium text-white dark:border-slate-200 dark:bg-slate-100 dark:text-slate-900">
              {t('catalog.viewDetail')}
            </span>
            <Button
              variant="outline"
              size="icon"
              className="h-11 w-11 shrink-0"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addItem(vehicle);
                trackEvent('cart_added', { vehicle_id: vehicle.id });
              }}
              aria-label={t('catalog.addToCart')}
            >
              <ShoppingCart className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Link>
    </Card>
  );
}
