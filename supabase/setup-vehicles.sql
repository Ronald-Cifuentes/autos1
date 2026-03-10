-- Setup mínimo para vehículos en Supabase
-- Copia y pega TODO este archivo en: Supabase Dashboard → SQL Editor → New query

-- 1. Extensión
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. ENUMs necesarios
DO $$ BEGIN
  CREATE TYPE vehicle_condition AS ENUM ('new', 'used_certified', 'used');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE vehicle_status AS ENUM ('available', 'reserved', 'sold', 'draft');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE fuel_type AS ENUM ('gasoline', 'diesel', 'hybrid', 'electric', 'flex');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE transmission_type AS ENUM ('manual', 'automatic', 'cvt', 'dct', 'semi_auto');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE drive_type AS ENUM ('fwd', 'rwd', 'awd', '4wd');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;
DO $$ BEGIN
  CREATE TYPE body_type AS ENUM ('sedan', 'suv', 'hatchback', 'pickup', 'coupe', 'wagon', 'van', 'compact');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

-- 3. Tabla sedes (si no existe)
CREATE TABLE IF NOT EXISTS dealership_locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  city TEXT NOT NULL,
  phone TEXT,
  whatsapp TEXT,
  latitude DECIMAL,
  longitude DECIMAL,
  opening_hours JSONB,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabla vehicles
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  version TEXT,
  year INTEGER NOT NULL,
  condition vehicle_condition NOT NULL DEFAULT 'used_certified',
  status vehicle_status NOT NULL DEFAULT 'available',
  price DECIMAL(12,2) NOT NULL,
  original_price DECIMAL(12,2),
  mileage INTEGER,
  fuel fuel_type NOT NULL,
  transmission transmission_type NOT NULL,
  drive drive_type,
  body_type body_type,
  color TEXT,
  interior_color TEXT,
  doors INTEGER,
  seats INTEGER,
  engine_displacement INTEGER,
  power_hp INTEGER,
  description TEXT,
  features JSONB DEFAULT '[]',
  location_id UUID REFERENCES dealership_locations(id),
  vin TEXT,
  plate TEXT,
  is_featured BOOLEAN DEFAULT false,
  is_promotion BOOLEAN DEFAULT false,
  promotion_ends_at TIMESTAMPTZ,
  warranty_months INTEGER,
  owners_count INTEGER DEFAULT 1,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Tabla imágenes
CREATE TABLE IF NOT EXISTS vehicle_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt TEXT,
  sort_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. RLS
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_images ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Vehicles are viewable by everyone" ON vehicles;
CREATE POLICY "Vehicles are viewable by everyone" ON vehicles FOR SELECT USING (true);

DROP POLICY IF EXISTS "Vehicles are insertable by admin" ON vehicles;
CREATE POLICY "Vehicles are insertable by admin" ON vehicles FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Vehicles are updatable by admin" ON vehicles;
CREATE POLICY "Vehicles are updatable by admin" ON vehicles FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Vehicles are deletable by admin" ON vehicles;
CREATE POLICY "Vehicles are deletable by admin" ON vehicles FOR DELETE USING (true);

DROP POLICY IF EXISTS "Vehicle images are viewable by everyone" ON vehicle_images;
CREATE POLICY "Vehicle images are viewable by everyone" ON vehicle_images FOR SELECT USING (true);

-- 7. Índices
CREATE INDEX IF NOT EXISTS idx_vehicles_status ON vehicles(status);
CREATE INDEX IF NOT EXISTS idx_vehicle_images_vehicle ON vehicle_images(vehicle_id);

-- 8. Trigger updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS vehicles_updated_at ON vehicles;
CREATE TRIGGER vehicles_updated_at BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- 9. REFRESCAR SCHEMA CACHE (crítico - sin esto PostgREST no verá la tabla)
SELECT pg_notification_queue_usage();
NOTIFY pgrst, 'reload schema';
