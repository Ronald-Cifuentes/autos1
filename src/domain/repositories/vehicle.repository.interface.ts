/**
 * Domain layer - Repository interface
 * SOLID: Dependency Inversion - depend on abstraction
 */
import type { IVehicle } from '../entities/vehicle.interface';

export interface VehicleFilter {
  brand?: string;
  condition?: string;
  fuel?: string;
  transmission?: string;
  body_type?: string;
  priceMin?: number;
  priceMax?: number;
  sort?: string;
}

export interface IVehicleRepository {
  findAll(filters?: VehicleFilter): Promise<IVehicle[]>;
  findBySlug(slug: string): Promise<IVehicle | null>;
  findFeatured(limit?: number): Promise<IVehicle[]>;
}
