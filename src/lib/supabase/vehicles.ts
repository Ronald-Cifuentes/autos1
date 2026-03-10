/**
 * Supabase queries for vehicles - single source of truth from DB
 */
import type { Vehicle } from '@/types/database';
import { createClient } from './client';
import { createAdminClient } from './admin';

function mapDbToVehicle(row: Record<string, unknown>, images: Array<Record<string, unknown>> = []): Vehicle {
  const features = row.features as string[] | null;
  return {
    id: String(row.id),
    slug: String(row.slug),
    brand: String(row.brand),
    model: String(row.model),
    version: row.version ? String(row.version) : null,
    year: Number(row.year),
    condition: row.condition as Vehicle['condition'],
    status: row.status as Vehicle['status'],
    price: Number(row.price),
    original_price: row.original_price != null ? Number(row.original_price) : null,
    mileage: row.mileage != null ? Number(row.mileage) : null,
    fuel: row.fuel as Vehicle['fuel'],
    transmission: row.transmission as Vehicle['transmission'],
    drive: row.drive as Vehicle['drive'],
    body_type: row.body_type as Vehicle['body_type'],
    color: row.color ? String(row.color) : null,
    interior_color: row.interior_color ? String(row.interior_color) : null,
    doors: row.doors != null ? Number(row.doors) : null,
    seats: row.seats != null ? Number(row.seats) : null,
    engine_displacement: row.engine_displacement != null ? Number(row.engine_displacement) : null,
    power_hp: row.power_hp != null ? Number(row.power_hp) : null,
    description: row.description ? String(row.description) : null,
    features: Array.isArray(features) ? features : [],
    location_id: row.location_id ? String(row.location_id) : null,
    vin: row.vin ? String(row.vin) : null,
    plate: row.plate ? String(row.plate) : null,
    is_featured: Boolean(row.is_featured),
    is_promotion: Boolean(row.is_promotion),
    promotion_ends_at: row.promotion_ends_at ? String(row.promotion_ends_at) : null,
    warranty_months: row.warranty_months != null ? Number(row.warranty_months) : null,
    owners_count: Number(row.owners_count ?? 1),
    created_at: String(row.created_at ?? new Date().toISOString()),
    updated_at: String(row.updated_at ?? new Date().toISOString()),
    images: images.map((img) => ({
      id: String(img.id),
      vehicle_id: String(img.vehicle_id),
      url: String(img.url),
      alt: img.alt ? String(img.alt) : null,
      sort_order: Number(img.sort_order ?? 0),
      is_primary: Boolean(img.is_primary),
    })),
  };
}

export interface VehicleFilters {
  brand?: string;
  condition?: string;
  fuel?: string;
  transmission?: string;
  body_type?: string;
  priceMin?: number;
  priceMax?: number;
  sort?: string;
}

export async function fetchVehiclesFromSupabase(filters?: VehicleFilters): Promise<Vehicle[]> {
  try {
    const supabase = createClient();
    let query = supabase
      .from('vehicles')
      .select('*')
      .eq('status', 'available');

    if (filters?.brand) query = query.eq('brand', filters.brand);
    if (filters?.condition) query = query.eq('condition', filters.condition);
    if (filters?.fuel) query = query.eq('fuel', filters.fuel);
    if (filters?.transmission) query = query.eq('transmission', filters.transmission);
    if (filters?.body_type) query = query.eq('body_type', filters.body_type);
    if (filters?.priceMin != null) query = query.gte('price', filters.priceMin);
    if (filters?.priceMax != null) query = query.lte('price', filters.priceMax);

    if (filters?.sort === 'price_asc') query = query.order('price', { ascending: true });
    else if (filters?.sort === 'price_desc') query = query.order('price', { ascending: false });
    else if (filters?.sort === 'year_desc') query = query.order('year', { ascending: false });
    else if (filters?.sort === 'mileage_asc') query = query.order('mileage', { ascending: true });
    else query = query.order('created_at', { ascending: false });

    const { data: vehicles, error } = await query;

    if (error) {
      console.error('[vehicles] Supabase error:', error);
      return [];
    }
    if (!vehicles?.length) return [];

    const ids = vehicles.map((v) => v.id);
    const { data: images } = await supabase
      .from('vehicle_images')
      .select('*')
      .in('vehicle_id', ids)
      .order('sort_order', { ascending: true });

    const imagesByVehicle = (images || []).reduce<Record<string, typeof images>>((acc, img) => {
      const vid = img.vehicle_id as string;
      if (!acc[vid]) acc[vid] = [];
      acc[vid].push(img);
      return acc;
    }, {});

    return vehicles.map((v) => mapDbToVehicle(v as Record<string, unknown>, imagesByVehicle[v.id] || []));
  } catch (err) {
    console.error('[vehicles] fetchVehiclesFromSupabase error:', err);
    return [];
  }
}

export async function fetchVehicleByIdFromSupabase(id: string): Promise<Vehicle | null> {
  try {
    const supabase = createClient();
    const { data: vehicle, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !vehicle) return null;

    const { data: images } = await supabase
      .from('vehicle_images')
      .select('*')
      .eq('vehicle_id', vehicle.id)
      .order('sort_order', { ascending: true });

    return mapDbToVehicle(vehicle as Record<string, unknown>, images || []);
  } catch (err) {
    console.error('[vehicles] fetchVehicleByIdFromSupabase error:', err);
    return null;
  }
}

export async function fetchVehicleBySlugFromSupabase(slug: string): Promise<Vehicle | null> {
  try {
    const supabase = createClient();
    const { data: vehicle, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('slug', slug)
      .single();

    if (error || !vehicle) return null;

    const { data: images } = await supabase
      .from('vehicle_images')
      .select('*')
      .eq('vehicle_id', vehicle.id)
      .order('sort_order', { ascending: true });

    return mapDbToVehicle(vehicle as Record<string, unknown>, images || []);
  } catch (err) {
    console.error('[vehicles] fetchVehicleBySlugFromSupabase error:', err);
    return null;
  }
}

export async function fetchFeaturedVehiclesFromSupabase(limit = 6): Promise<Vehicle[]> {
  try {
    const supabase = createClient();
    const { data: vehicles, error } = await supabase
      .from('vehicles')
      .select('*')
      .eq('status', 'available')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !vehicles?.length) return [];

    const ids = vehicles.map((v) => v.id);
    const { data: images } = await supabase
      .from('vehicle_images')
      .select('*')
      .in('vehicle_id', ids)
      .order('sort_order', { ascending: true });

    const imagesByVehicle = (images || []).reduce<Record<string, typeof images>>((acc, img) => {
      const vid = img.vehicle_id as string;
      if (!acc[vid]) acc[vid] = [];
      acc[vid].push(img);
      return acc;
    }, {});

    return vehicles.map((v) => mapDbToVehicle(v as Record<string, unknown>, imagesByVehicle[v.id] || []));
  } catch (err) {
    console.error('[vehicles] fetchFeaturedVehiclesFromSupabase error:', err);
    return [];
  }
}

export async function fetchBrandsFromSupabase(): Promise<string[]> {
  try {
    const supabase = createClient();
    const { data, error } = await supabase
      .from('vehicles')
      .select('brand')
      .eq('status', 'available');

    if (error || !data?.length) return [];

    const brands = [...new Set(data.map((r) => r.brand).filter(Boolean))] as string[];
    return brands.sort();
  } catch (err) {
    console.error('[vehicles] fetchBrandsFromSupabase error:', err);
    return [];
  }
}

export interface VehicleInsertPayload {
  slug: string;
  brand: string;
  model: string;
  version?: string | null;
  year: number;
  condition: Vehicle['condition'];
  status: Vehicle['status'];
  price: number;
  original_price?: number | null;
  mileage?: number | null;
  fuel: Vehicle['fuel'];
  transmission: Vehicle['transmission'];
  drive?: Vehicle['drive'] | null;
  body_type?: Vehicle['body_type'] | null;
  color?: string | null;
  interior_color?: string | null;
  doors?: number | null;
  seats?: number | null;
  engine_displacement?: number | null;
  power_hp?: number | null;
  description?: string | null;
  features?: string[];
  location_id?: string | null;
  vin?: string | null;
  plate?: string | null;
  is_featured?: boolean;
  is_promotion?: boolean;
  promotion_ends_at?: string | null;
  warranty_months?: number | null;
  owners_count?: number;
}

export async function insertVehicleInSupabase(payload: VehicleInsertPayload): Promise<{ success: boolean; id?: string; error?: string }> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('vehicles')
      .insert({
        slug: payload.slug,
        brand: payload.brand,
        model: payload.model,
        version: payload.version ?? null,
        year: payload.year,
        condition: payload.condition,
        status: payload.status,
        price: payload.price,
        original_price: payload.original_price ?? null,
        mileage: payload.mileage ?? null,
        fuel: payload.fuel,
        transmission: payload.transmission,
        drive: payload.drive ?? null,
        body_type: payload.body_type ?? null,
        color: payload.color ?? null,
        interior_color: payload.interior_color ?? null,
        doors: payload.doors ?? null,
        seats: payload.seats ?? null,
        engine_displacement: payload.engine_displacement ?? null,
        power_hp: payload.power_hp ?? null,
        description: payload.description ?? null,
        features: payload.features ?? [],
        location_id: payload.location_id ?? null,
        vin: payload.vin ?? null,
        plate: payload.plate ?? null,
        is_featured: payload.is_featured ?? false,
        is_promotion: payload.is_promotion ?? false,
        promotion_ends_at: payload.promotion_ends_at ?? null,
        warranty_months: payload.warranty_months ?? null,
        owners_count: payload.owners_count ?? 1,
      })
      .select('id')
      .single();

    if (error) {
      console.error('[vehicles] insertVehicleInSupabase error:', error);
      const isSchemaError = error.message.includes('schema cache') ||
        error.message.includes('Could not find') ||
        error.message.includes('relation') ||
        error.message.includes('does not exist') ||
        error.message.includes('PGRST');
      const msg = isSchemaError
        ? `Tabla vehicles no encontrada. Ejecuta supabase/setup-vehicles.sql en Supabase SQL Editor. (${error.message})`
        : error.message;
      return { success: false, error: msg };
    }
    return { success: true, id: data?.id };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error desconocido';
    console.error('[vehicles] insertVehicleInSupabase error:', err);
    return { success: false, error: msg };
  }
}

export interface VehicleUpdatePayload {
  slug?: string;
  brand?: string;
  model?: string;
  version?: string | null;
  year?: number;
  condition?: Vehicle['condition'];
  status?: Vehicle['status'];
  price?: number;
  original_price?: number | null;
  mileage?: number | null;
  fuel?: Vehicle['fuel'];
  transmission?: Vehicle['transmission'];
  drive?: Vehicle['drive'];
  body_type?: Vehicle['body_type'] | null;
  color?: string | null;
  interior_color?: string | null;
  doors?: number | null;
  seats?: number | null;
  engine_displacement?: number | null;
  power_hp?: number | null;
  description?: string | null;
  features?: string[];
  location_id?: string | null;
  vin?: string | null;
  plate?: string | null;
  is_featured?: boolean;
  is_promotion?: boolean;
  promotion_ends_at?: string | null;
  warranty_months?: number | null;
  owners_count?: number;
}

export async function updateVehicleInSupabase(id: string, payload: VehicleUpdatePayload): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('vehicles')
      .update(payload)
      .eq('id', id)
      .select('id')
      .maybeSingle();

    if (error) {
      console.error('[vehicles] updateVehicleInSupabase error:', error);
      const msg = error.message.includes('schema cache') || error.message.includes('Could not find')
        ? 'La tabla vehicles no existe o el schema cache está desactualizado. Ejecuta supabase/setup-vehicles.sql en Supabase SQL Editor. Luego ejecuta supabase/reload-schema.sql y, si persiste, pausa y reanuda el proyecto.'
        : error.message;
      return { success: false, error: msg };
    }
    if (!data) {
      return { success: false, error: 'Vehículo no encontrado en la base de datos' };
    }
    return { success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error desconocido';
    console.error('[vehicles] updateVehicleInSupabase error:', err);
    return { success: false, error: msg };
  }
}

export async function deleteVehicleFromSupabase(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('vehicles')
      .delete()
      .eq('id', id)
      .select('id')
      .maybeSingle();

    if (error) {
      console.error('[vehicles] deleteVehicleFromSupabase error:', error);
      const msg = error.message.includes('schema cache') || error.message.includes('Could not find')
        ? 'La tabla vehicles no existe o el schema cache está desactualizado. Ejecuta supabase/setup-vehicles.sql en Supabase SQL Editor. Luego ejecuta supabase/reload-schema.sql y, si persiste, pausa y reanuda el proyecto.'
        : error.message;
      return { success: false, error: msg };
    }
    if (!data) {
      return { success: false, error: 'Vehículo no encontrado en la base de datos' };
    }
    return { success: true };
  } catch (err) {
    const msg = err instanceof Error ? err.message : 'Error desconocido';
    console.error('[vehicles] deleteVehicleFromSupabase error:', err);
    return { success: false, error: msg };
  }
}
