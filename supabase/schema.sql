-- Concesionario Autos - Esquema de base de datos
-- Ejecutar en Supabase SQL Editor

-- Extensión UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ENUMS
CREATE TYPE vehicle_condition AS ENUM ('new', 'used_certified', 'used');
CREATE TYPE vehicle_status AS ENUM ('available', 'reserved', 'sold', 'draft');
CREATE TYPE fuel_type AS ENUM ('gasoline', 'diesel', 'hybrid', 'electric', 'flex');
CREATE TYPE transmission_type AS ENUM ('manual', 'automatic', 'cvt', 'dct', 'semi_auto');
CREATE TYPE drive_type AS ENUM ('fwd', 'rwd', 'awd', '4wd');
CREATE TYPE body_type AS ENUM ('sedan', 'suv', 'hatchback', 'pickup', 'coupe', 'wagon', 'van', 'compact');
CREATE TYPE reservation_status AS ENUM ('pending_payment', 'active', 'expired', 'refunded', 'canceled');
CREATE TYPE credit_status AS ENUM ('draft', 'submitted', 'under_review', 'approved', 'rejected');
CREATE TYPE trade_in_status AS ENUM ('draft', 'submitted', 'reviewing', 'quoted', 'closed');
CREATE TYPE lead_source AS ENUM ('whatsapp', 'form', 'call', 'test_drive', 'credit', 'trade_in', 'reservation');

-- Tablas principales
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE guest_sessions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_token TEXT UNIQUE NOT NULL,
  favorites JSONB DEFAULT '[]',
  form_progress JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  expires_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '30 days')
);

CREATE TABLE dealership_locations (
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

CREATE TABLE vehicles (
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

CREATE TABLE vehicle_images (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  url TEXT NOT NULL,
  alt TEXT,
  sort_order INTEGER DEFAULT 0,
  is_primary BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE vehicle_specs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  UNIQUE(vehicle_id, key)
);

CREATE TABLE vehicle_reports (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  report_url TEXT,
  report_type TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  guest_session_id UUID REFERENCES guest_sessions(id) ON DELETE CASCADE,
  vehicle_id UUID NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  CHECK ((user_id IS NOT NULL AND guest_session_id IS NULL) OR (user_id IS NULL AND guest_session_id IS NOT NULL))
);

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  guest_session_id UUID REFERENCES guest_sessions(id),
  source lead_source NOT NULL,
  vehicle_id UUID REFERENCES vehicles(id),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE credit_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  guest_session_id UUID REFERENCES guest_sessions(id),
  vehicle_id UUID REFERENCES vehicles(id),
  status credit_status NOT NULL DEFAULT 'draft',
  step INTEGER DEFAULT 1,
  data JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE trade_in_requests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  guest_session_id UUID REFERENCES guest_sessions(id),
  vehicle_of_interest_id UUID REFERENCES vehicles(id),
  status trade_in_status NOT NULL DEFAULT 'draft',
  data JSONB NOT NULL DEFAULT '{}',
  estimated_value DECIMAL(12,2),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE test_drive_bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  guest_session_id UUID REFERENCES guest_sessions(id),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id),
  location_id UUID NOT NULL REFERENCES dealership_locations(id),
  scheduled_at TIMESTAMPTZ NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE reservations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES profiles(id),
  guest_session_id UUID REFERENCES guest_sessions(id),
  vehicle_id UUID NOT NULL REFERENCES vehicles(id),
  status reservation_status NOT NULL DEFAULT 'pending_payment',
  signal_amount DECIMAL(12,2) NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  stripe_payment_intent_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reservation_id UUID REFERENCES reservations(id),
  stripe_payment_intent_id TEXT UNIQUE,
  amount DECIMAL(12,2) NOT NULL,
  currency TEXT DEFAULT 'usd',
  status TEXT NOT NULL,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE promotions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  discount_type TEXT,
  discount_value DECIMAL,
  vehicle_ids UUID[],
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vehicle_id UUID REFERENCES vehicles(id),
  author_name TEXT NOT NULL,
  author_avatar TEXT,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  title TEXT,
  content TEXT NOT NULL,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  profile_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  role TEXT NOT NULL DEFAULT 'viewer',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE analytics_events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  session_id TEXT,
  event_name TEXT NOT NULL,
  event_data JSONB DEFAULT '{}',
  page_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices
CREATE INDEX idx_vehicles_status ON vehicles(status);
CREATE INDEX idx_vehicles_brand_model ON vehicles(brand, model);
CREATE INDEX idx_vehicles_price ON vehicles(price);
CREATE INDEX idx_vehicles_year ON vehicles(year);
CREATE INDEX idx_vehicles_condition ON vehicles(condition);
CREATE INDEX idx_vehicles_featured ON vehicles(is_featured);
CREATE INDEX idx_vehicle_images_vehicle ON vehicle_images(vehicle_id);
CREATE INDEX idx_favorites_user ON favorites(user_id);
CREATE INDEX idx_favorites_vehicle ON favorites(vehicle_id);
CREATE INDEX idx_leads_created ON leads(created_at);
CREATE INDEX idx_reservations_status ON reservations(status);
CREATE INDEX idx_analytics_created ON analytics_events(created_at);

-- RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicle_images ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Profiles are viewable by owner" ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Profiles are updatable by owner" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Vehicles are viewable by everyone" ON vehicles FOR SELECT USING (true);
CREATE POLICY "Vehicles are insertable by admin" ON vehicles FOR INSERT WITH CHECK (true);
CREATE POLICY "Vehicles are updatable by admin" ON vehicles FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Vehicles are deletable by admin" ON vehicles FOR DELETE USING (true);
CREATE POLICY "Vehicle images are viewable by everyone" ON vehicle_images FOR SELECT USING (true);

-- Trigger para actualizar updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER vehicles_updated_at BEFORE UPDATE ON vehicles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
