/**
 * Domain layer - Vehicle entity interface
 * SOLID: Interface Segregation - define only what's needed
 */
export interface IVehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  version: string | null;
  year: number;
  condition: 'new' | 'used_certified' | 'used';
  status: 'available' | 'reserved' | 'sold' | 'draft';
  price: number;
  original_price: number | null;
  mileage: number | null;
  fuel: string;
  transmission: string;
  drive: string | null;
  body_type: string | null;
  color: string | null;
  description: string | null;
  features: string[];
  is_featured: boolean;
  is_promotion: boolean;
  warranty_months: number | null;
  owners_count: number;
  images?: Array<{ id: string; url: string; alt: string | null; is_primary: boolean }>;
}
