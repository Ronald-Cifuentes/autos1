/**
 * Single source for vehicle data: Supabase first, fallback to mock when DB empty/unconfigured
 */
import type { Vehicle } from '@/types/database';
import {
  fetchVehiclesFromSupabase,
  fetchVehicleByIdFromSupabase,
  fetchVehicleBySlugFromSupabase,
  fetchFeaturedVehiclesFromSupabase,
  fetchBrandsFromSupabase,
  type VehicleFilters,
} from '@/lib/supabase/vehicles';
import { MOCK_VEHICLES, MOCK_BRANDS } from './vehicles';

function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getVehicles(filters?: VehicleFilters): Promise<Vehicle[]> {
  if (!isSupabaseConfigured()) return [...MOCK_VEHICLES];

  const fromDb = await fetchVehiclesFromSupabase(filters);
  if (fromDb.length > 0) return fromDb;

  // Fallback to mock when DB is empty (e.g. schema not run yet)
  let result = [...MOCK_VEHICLES];
  if (filters?.brand) result = result.filter((v) => v.brand === filters.brand);
  if (filters?.condition) result = result.filter((v) => v.condition === filters.condition);
  if (filters?.fuel) result = result.filter((v) => v.fuel === filters.fuel);
  if (filters?.transmission) result = result.filter((v) => v.transmission === filters.transmission);
  if (filters?.body_type) result = result.filter((v) => v.body_type === filters.body_type);
  if (filters?.priceMin != null) result = result.filter((v) => v.price >= filters.priceMin!);
  if (filters?.priceMax != null) result = result.filter((v) => v.price <= filters.priceMax!);
  if (filters?.sort === 'price_asc') result.sort((a, b) => a.price - b.price);
  else if (filters?.sort === 'price_desc') result.sort((a, b) => b.price - a.price);
  else if (filters?.sort === 'year_desc') result.sort((a, b) => b.year - a.year);
  else if (filters?.sort === 'mileage_asc') result.sort((a, b) => (a.mileage ?? 999999) - (b.mileage ?? 999999));
  return result;
}

export async function getVehicleById(id: string): Promise<Vehicle | null> {
  if (!isSupabaseConfigured()) return MOCK_VEHICLES.find((v) => v.id === id) ?? null;

  const fromDb = await fetchVehicleByIdFromSupabase(id);
  if (fromDb) return fromDb;

  return MOCK_VEHICLES.find((v) => v.id === id) ?? null;
}

export async function getVehicleBySlug(slug: string): Promise<Vehicle | null> {
  if (!isSupabaseConfigured()) return MOCK_VEHICLES.find((v) => v.slug === slug) ?? null;

  const fromDb = await fetchVehicleBySlugFromSupabase(slug);
  if (fromDb) return fromDb;

  return MOCK_VEHICLES.find((v) => v.slug === slug) ?? null;
}

export async function getFeaturedVehicles(limit = 6): Promise<Vehicle[]> {
  if (!isSupabaseConfigured()) return MOCK_VEHICLES.filter((v) => v.is_featured).slice(0, limit);

  const fromDb = await fetchFeaturedVehiclesFromSupabase(limit);
  if (fromDb.length > 0) return fromDb;

  return MOCK_VEHICLES.filter((v) => v.is_featured).slice(0, limit);
}

export async function getBrands(): Promise<string[]> {
  if (!isSupabaseConfigured()) return MOCK_BRANDS;

  const fromDb = await fetchBrandsFromSupabase();
  if (fromDb.length > 0) return fromDb;

  return MOCK_BRANDS;
}

export async function getSimilarVehicles(vehicle: Vehicle, limit = 3): Promise<Vehicle[]> {
  const all = await getVehicles();
  return all
    .filter((v) => v.id !== vehicle.id && (v.brand === vehicle.brand || v.body_type === vehicle.body_type))
    .slice(0, limit);
}
