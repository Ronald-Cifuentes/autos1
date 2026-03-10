/**
 * Application layer - Vehicle use case
 * SOLID: Single Responsibility - orchestration only
 * Dependency Inversion - depends on IVehicleRepository
 */
import type { IVehicleRepository } from '@/domain/repositories/vehicle.repository.interface';
import type { IVehicle } from '@/domain/entities/vehicle.interface';

export class VehicleService {
  constructor(private readonly repository: IVehicleRepository) {}

  async getCatalog(filters?: Parameters<IVehicleRepository['findAll']>[0]): Promise<IVehicle[]> {
    return this.repository.findAll(filters);
  }

  async getBySlug(slug: string): Promise<IVehicle | null> {
    return this.repository.findBySlug(slug);
  }

  async getFeatured(limit?: number): Promise<IVehicle[]> {
    return this.repository.findFeatured(limit);
  }
}
