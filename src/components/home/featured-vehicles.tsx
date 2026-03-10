'use client';

import Link from 'next/link';
import { VehicleCard } from '@/components/vehicles/vehicle-card';
import { Button } from '@/components/ui/button';
import type { Vehicle } from '@/types/database';
import { useI18n } from '@/i18n/context';

interface FeaturedVehiclesProps {
  vehicles: Vehicle[];
}

export function FeaturedVehicles({ vehicles }: FeaturedVehiclesProps) {
  const { t } = useI18n();
  const featured = vehicles;

  return (
    <section className="py-16 md:py-24 bg-slate-50 dark:bg-slate-900">
      <div className="container mx-auto px-4">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 md:text-3xl">
              {t('home.featured')}
            </h2>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              {t('home.featuredSubtitle')}
            </p>
          </div>
          <Button asChild>
            <Link href="/vehiculos">{t('home.fullInventory')}</Link>
          </Button>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
