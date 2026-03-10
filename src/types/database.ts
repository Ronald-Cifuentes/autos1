export type VehicleCondition = 'new' | 'used_certified' | 'used';
export type VehicleStatus = 'available' | 'reserved' | 'sold' | 'draft';
export type FuelType = 'gasoline' | 'diesel' | 'hybrid' | 'electric' | 'flex';
export type TransmissionType = 'manual' | 'automatic' | 'cvt' | 'dct' | 'semi_auto';
export type DriveType = 'fwd' | 'rwd' | 'awd' | '4wd';
export type BodyType = 'sedan' | 'suv' | 'hatchback' | 'pickup' | 'coupe' | 'wagon' | 'van' | 'compact';
export type ReservationStatus = 'pending_payment' | 'active' | 'expired' | 'refunded' | 'canceled';
export type CreditStatus = 'draft' | 'submitted' | 'under_review' | 'approved' | 'rejected';
export type TradeInStatus = 'draft' | 'submitted' | 'reviewing' | 'quoted' | 'closed';

export interface Vehicle {
  id: string;
  slug: string;
  brand: string;
  model: string;
  version: string | null;
  year: number;
  condition: VehicleCondition;
  status: VehicleStatus;
  price: number;
  original_price: number | null;
  mileage: number | null;
  fuel: FuelType;
  transmission: TransmissionType;
  drive: DriveType | null;
  body_type: BodyType | null;
  color: string | null;
  interior_color: string | null;
  doors: number | null;
  seats: number | null;
  engine_displacement: number | null;
  power_hp: number | null;
  description: string | null;
  features: string[];
  location_id: string | null;
  vin: string | null;
  plate: string | null;
  is_featured: boolean;
  is_promotion: boolean;
  promotion_ends_at: string | null;
  warranty_months: number | null;
  owners_count: number;
  created_at: string;
  updated_at: string;
  images?: VehicleImage[];
  location?: DealershipLocation;
}

export interface VehicleImage {
  id: string;
  vehicle_id: string;
  url: string;
  alt: string | null;
  sort_order: number;
  is_primary: boolean;
}

export interface DealershipLocation {
  id: string;
  name: string;
  address: string;
  city: string;
  phone: string | null;
  whatsapp: string | null;
  opening_hours: Record<string, string> | null;
}

export interface CreditApplication {
  id: string;
  status: CreditStatus;
  step: number;
  data: Record<string, unknown>;
}

export interface Reservation {
  id: string;
  vehicle_id: string;
  status: ReservationStatus;
  signal_amount: number;
  expires_at: string;
}
