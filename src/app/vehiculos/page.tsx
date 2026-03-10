'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useMemo, useState, Suspense, useCallback } from 'react';
import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react';
import { VehicleCard } from '@/components/vehicles/vehicle-card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useVehicles } from '@/hooks/use-vehicles';
import { FUEL_LABELS, TRANSMISSION_LABELS, BODY_LABELS, CONDITION_LABELS } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/i18n/context';

function CatalogContent() {
  const { t } = useI18n();
  const SORT_OPTIONS = [
    { value: 'relevance', label: t('catalog.sortRelevance') },
    { value: 'price_asc', label: t('catalog.sortPriceAsc') },
    { value: 'price_desc', label: t('catalog.sortPriceDesc') },
    { value: 'year_desc', label: t('catalog.sortYear') },
    { value: 'mileage_asc', label: t('catalog.sortMileage') },
  ];
  const searchParams = useSearchParams();
  const router = useRouter();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [sort, setSort] = useState('relevance');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const marca = searchParams.get('marca') || '';
  const precioMin = searchParams.get('precio_min');
  const precioMax = searchParams.get('precio_max');
  const cuotaMax = searchParams.get('cuota_max');
  const condicion = searchParams.get('condicion') || '';
  const combustible = searchParams.get('combustible') || '';
  const transmision = searchParams.get('transmision') || '';
  const body = searchParams.get('body') || '';

  const { vehicles: allVehicles, brands: allBrands, isLoading } = useVehicles({
    brand: marca || undefined,
    condition: condicion || undefined,
    fuel: combustible || undefined,
    transmission: transmision || undefined,
    body_type: body || undefined,
    priceMin: precioMin ? Number(precioMin) : undefined,
    priceMax: precioMax ? Number(precioMax) : undefined,
    sort: sort === 'relevance' ? undefined : sort,
  });

  const filteredVehicles = useMemo(() => {
    let result = [...allVehicles];
    if (cuotaMax) {
      const maxMonthly = Number(cuotaMax);
      result = result.filter((v) => v.price / 48 <= maxMonthly);
    }
    if (sort === 'price_asc') result.sort((a, b) => a.price - b.price);
    else if (sort === 'price_desc') result.sort((a, b) => b.price - a.price);
    else if (sort === 'year_desc') result.sort((a, b) => b.year - a.year);
    else if (sort === 'mileage_asc')
      result.sort((a, b) => (a.mileage ?? 999999) - (b.mileage ?? 999999));
    return result;
  }, [allVehicles, cuotaMax, sort]);

  const activeFiltersCount = [marca, precioMin, precioMax, condicion, combustible, transmision, body].filter(Boolean).length;

  const updateFilter = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value && value !== 'all') params.set(key, value);
      else params.delete(key);
      router.push(`/vehiculos?${params.toString()}`);
    },
    [searchParams, router]
  );

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t('catalog.title')}</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            className="md:hidden"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filtros {activeFiltersCount > 0 && `(${activeFiltersCount})`}
          </Button>
          <Select value={sort} onValueChange={(v) => { setSort(v); trackEvent('filter_used', { sort: v }); }}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {SORT_OPTIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="hidden sm:flex gap-1">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('grid')}
              aria-label="Vista grid"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('list')}
              aria-label="Vista lista"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex gap-8">
        <aside
          className={`w-full md:w-64 shrink-0 space-y-4 ${filtersOpen ? 'block' : 'hidden md:block'}`}
        >
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('catalog.filters')}</h3>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Marca</label>
              <Select value={marca || 'all'} onValueChange={(v) => updateFilter('marca', v === 'all' ? null : v)}>
                <SelectTrigger id="filter-marca">
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {allBrands.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Condición</label>
              <Select value={condicion || 'all'} onValueChange={(v) => updateFilter('condicion', v === 'all' ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {Object.entries(CONDITION_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Combustible</label>
              <Select value={combustible || 'all'} onValueChange={(v) => updateFilter('combustible', v === 'all' ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Todos" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos</SelectItem>
                  {Object.entries(FUEL_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Transmisión</label>
              <Select value={transmision || 'all'} onValueChange={(v) => updateFilter('transmision', v === 'all' ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {Object.entries(TRANSMISSION_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Carrocería</label>
              <Select value={body || 'all'} onValueChange={(v) => updateFilter('body', v === 'all' ? null : v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {Object.entries(BODY_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>
                      {v}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            {isLoading ? '...' : filteredVehicles.length} {t('catalog.results')}
          </p>
          {isLoading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="aspect-[4/3] rounded-xl" />
              ))}
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-12 text-center">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('catalog.noResults')}</h3>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                {t('catalog.noResultsHint')}
              </p>
              <Button className="mt-4" asChild>
                <a href="/vehiculos">Ver todo el inventario</a>
              </Button>
            </div>
          ) : (
            <div
              className={
                viewMode === 'grid'
                  ? 'grid gap-6 sm:grid-cols-2 lg:grid-cols-3'
                  : 'flex flex-col gap-4'
              }
            >
              {filteredVehicles.map((vehicle) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  isFavorite={favorites.has(vehicle.id)}
                  onFavoriteToggle={toggleFavorite}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-48 mb-6" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="aspect-[4/3] rounded-xl" />
            ))}
          </div>
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
