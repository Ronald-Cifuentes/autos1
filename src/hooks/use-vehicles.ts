'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Vehicle } from '@/types/database';

interface UseVehiclesParams {
  brand?: string;
  condition?: string;
  fuel?: string;
  transmission?: string;
  body_type?: string;
  priceMin?: number;
  priceMax?: number;
  sort?: string;
}

export function useVehicles(params: UseVehiclesParams = {}) {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [brands, setBrands] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    try {
      const searchParams = new URLSearchParams();
      if (params.brand) searchParams.set('brand', params.brand);
      if (params.condition) searchParams.set('condition', params.condition);
      if (params.fuel) searchParams.set('fuel', params.fuel);
      if (params.transmission) searchParams.set('transmission', params.transmission);
      if (params.body_type) searchParams.set('body_type', params.body_type);
      if (params.priceMin != null) searchParams.set('priceMin', String(params.priceMin));
      if (params.priceMax != null) searchParams.set('priceMax', String(params.priceMax));
      if (params.sort) searchParams.set('sort', params.sort);

      const [vehiclesRes, brandsRes] = await Promise.all([
        fetch(`/api/vehicles?${searchParams.toString()}`),
        fetch('/api/vehicles/brands'),
      ]);

      const [vehiclesData, brandsData] = await Promise.all([
        vehiclesRes.json(),
        brandsRes.json(),
      ]);

      setVehicles(Array.isArray(vehiclesData) ? vehiclesData : []);
      setBrands(Array.isArray(brandsData) ? brandsData : []);
    } catch (err) {
      console.error('[useVehicles] error:', err);
      setVehicles([]);
      setBrands([]);
    } finally {
      setIsLoading(false);
    }
  }, [params.brand, params.condition, params.fuel, params.transmission, params.body_type, params.priceMin, params.priceMax, params.sort]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { vehicles, brands, isLoading, refetch: fetchData };
}

export function useVehicleBySlug(slug: string | null) {
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [isLoading, setIsLoading] = useState(!!slug);

  useEffect(() => {
    if (!slug) {
      setVehicle(null);
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    fetch(`/api/vehicles/${encodeURIComponent(slug)}`)
      .then((r) => (r.ok ? r.json() : null))
      .then(setVehicle)
      .catch(() => setVehicle(null))
      .finally(() => setIsLoading(false));
  }, [slug]);

  return { vehicle, isLoading };
}
