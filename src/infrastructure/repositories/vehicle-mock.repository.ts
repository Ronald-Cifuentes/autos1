/**
 * Infrastructure layer - Mock implementation of VehicleRepository
 * SOLID: Single Responsibility - only data access
 */
import type { IVehicleRepository, VehicleFilter } from '@/domain/repositories/vehicle.repository.interface';
import type { IVehicle } from '@/domain/entities/vehicle.interface';
import { MOCK_VEHICLES } from '@/lib/data/vehicles';

export class VehicleMockRepository implements IVehicleRepository {
  async findAll(filters?: VehicleFilter): Promise<IVehicle[]> {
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
    else if (filters?.sort === 'mileage_asc') {
      result.sort((a, b) => (a.mileage ?? 999999) - (b.mileage ?? 999999));
    }

    return result as IVehicle[];
  }

  async findBySlug(slug: string): Promise<IVehicle | null> {
    const v = MOCK_VEHICLES.find((x) => x.slug === slug);
    return (v as IVehicle) ?? null;
  }

  async findFeatured(limit = 6): Promise<IVehicle[]> {
    return MOCK_VEHICLES.filter((v) => v.is_featured).slice(0, limit) as IVehicle[];
  }
}
