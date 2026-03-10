import { NextRequest } from 'next/server';
import {
  updateVehicleInSupabase,
  deleteVehicleFromSupabase,
  type VehicleUpdatePayload,
} from '@/lib/supabase/vehicles';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'JSON inválido' }, { status: 400 });
  }

  const payload: VehicleUpdatePayload = {};
  const str = (v: unknown) => (typeof v === 'string' ? v : undefined);
  const num = (v: unknown) => (typeof v === 'number' && !Number.isNaN(v) ? v : undefined);
  const bool = (v: unknown) => (typeof v === 'boolean' ? v : undefined);

  if (body.slug !== undefined) payload.slug = str(body.slug) ?? '';
  if (body.brand !== undefined) payload.brand = str(body.brand) ?? '';
  if (body.model !== undefined) payload.model = str(body.model) ?? '';
  if (body.version !== undefined) payload.version = body.version === null ? null : str(body.version) ?? null;
  if (body.year !== undefined) payload.year = num(body.year);
  if (body.condition !== undefined) payload.condition = str(body.condition) as VehicleUpdatePayload['condition'];
  if (body.status !== undefined) payload.status = str(body.status) as VehicleUpdatePayload['status'];
  if (body.price !== undefined) payload.price = num(body.price);
  if (body.original_price !== undefined) payload.original_price = body.original_price === null ? null : num(body.original_price) ?? null;
  if (body.mileage !== undefined) payload.mileage = body.mileage === null ? null : num(body.mileage) ?? null;
  if (body.fuel !== undefined) payload.fuel = str(body.fuel) as VehicleUpdatePayload['fuel'];
  if (body.transmission !== undefined) payload.transmission = str(body.transmission) as VehicleUpdatePayload['transmission'];
  if (body.drive !== undefined) payload.drive = body.drive === null ? null : (str(body.drive) as VehicleUpdatePayload['drive']) ?? null;
  if (body.body_type !== undefined) payload.body_type = body.body_type === null ? null : (str(body.body_type) as VehicleUpdatePayload['body_type']) ?? null;
  if (body.color !== undefined) payload.color = body.color === null ? null : str(body.color) ?? null;
  if (body.interior_color !== undefined) payload.interior_color = body.interior_color === null ? null : str(body.interior_color) ?? null;
  if (body.doors !== undefined) payload.doors = body.doors === null ? null : num(body.doors) ?? null;
  if (body.seats !== undefined) payload.seats = body.seats === null ? null : num(body.seats) ?? null;
  if (body.engine_displacement !== undefined) payload.engine_displacement = body.engine_displacement === null ? null : num(body.engine_displacement) ?? null;
  if (body.power_hp !== undefined) payload.power_hp = body.power_hp === null ? null : num(body.power_hp) ?? null;
  if (body.description !== undefined) payload.description = body.description === null ? null : str(body.description) ?? null;
  if (body.features !== undefined) payload.features = Array.isArray(body.features) ? body.features.map(String) : [];
  if (body.location_id !== undefined) payload.location_id = body.location_id === null ? null : str(body.location_id) ?? null;
  if (body.vin !== undefined) payload.vin = body.vin === null ? null : str(body.vin) ?? null;
  if (body.plate !== undefined) payload.plate = body.plate === null ? null : str(body.plate) ?? null;
  if (body.is_featured !== undefined) payload.is_featured = bool(body.is_featured);
  if (body.is_promotion !== undefined) payload.is_promotion = bool(body.is_promotion);
  if (body.promotion_ends_at !== undefined) payload.promotion_ends_at = body.promotion_ends_at === null ? null : str(body.promotion_ends_at) ?? null;
  if (body.warranty_months !== undefined) payload.warranty_months = body.warranty_months === null ? null : num(body.warranty_months) ?? null;
  if (body.owners_count !== undefined) payload.owners_count = num(body.owners_count);

  const result = await updateVehicleInSupabase(id, payload);
  if (!result.success) {
    return Response.json({ error: result.error ?? 'Error al actualizar' }, { status: 500 });
  }
  return Response.json({ ok: true });
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const result = await deleteVehicleFromSupabase(id);
  if (!result.success) {
    return Response.json({ error: result.error ?? 'Error al eliminar' }, { status: 500 });
  }
  return Response.json({ ok: true });
}
