/**
 * Simple DI container - SOLID Dependency Inversion
 */
import { VehicleService } from '@/application/services/vehicle.service';
import { VehicleMockRepository } from '@/infrastructure/repositories/vehicle-mock.repository';

const vehicleRepo = new VehicleMockRepository();
export const vehicleService = new VehicleService(vehicleRepo);
