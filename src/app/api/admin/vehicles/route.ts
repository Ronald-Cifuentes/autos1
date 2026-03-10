import { NextRequest } from 'next/server';
import { insertVehicleInSupabase, type VehicleInsertPayload } from '@/lib/supabase/vehicles';

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'JSON inválido' }, { status: 400 });
  }

  const slug = typeof body.slug === 'string' ? body.slug : undefined;
  const brand = typeof body.brand === 'string' ? body.brand : undefined;
  const model = typeof body.model === 'string' ? body.model : undefined;
  const year = typeof body.year === 'number' ? body.year : (typeof body.year === 'string' ? parseInt(body.year, 10) : undefined);
  const price = typeof body.price === 'number' ? body.price : (typeof body.price === 'string' ? parseFloat(body.price) : undefined);
  const fuel = typeof body.fuel === 'string' ? body.fuel : undefined;
  const transmission = typeof body.transmission === 'string' ? body.transmission : undefined;

  if (!slug || !brand || !model || year == null || price == null || !fuel || !transmission) {
    return Response.json(
      { error: 'Faltan campos requeridos: slug, brand, model, year, price, fuel, transmission' },
      { status: 400 }
    );
  }

  const payload: VehicleInsertPayload = {
    slug,
    brand,
    model,
    version: body.version === null ? null : (typeof body.version === 'string' ? body.version : undefined),
    year,
    condition: (typeof body.condition === 'string' ? body.condition : 'used_certified') as VehicleInsertPayload['condition'],
    status: (typeof body.status === 'string' ? body.status : 'available') as VehicleInsertPayload['status'],
    price,
    original_price: body.original_price === null ? null : (typeof body.original_price === 'number' ? body.original_price : undefined),
    mileage: body.mileage === null ? null : (typeof body.mileage === 'number' ? body.mileage : undefined),
    fuel: fuel as VehicleInsertPayload['fuel'],
    transmission: transmission as VehicleInsertPayload['transmission'],
    drive: body.drive === null ? null : (typeof body.drive === 'string' ? body.drive : undefined) as VehicleInsertPayload['drive'],
    body_type: body.body_type === null ? null : (typeof body.body_type === 'string' ? body.body_type : undefined) as VehicleInsertPayload['body_type'],
    color: body.color === null ? null : (typeof body.color === 'string' ? body.color : undefined),
    interior_color: body.interior_color === null ? null : (typeof body.interior_color === 'string' ? body.interior_color : undefined),
    doors: body.doors === null ? null : (typeof body.doors === 'number' ? body.doors : undefined),
    seats: body.seats === null ? null : (typeof body.seats === 'number' ? body.seats : undefined),
    engine_displacement: body.engine_displacement === null ? null : (typeof body.engine_displacement === 'number' ? body.engine_displacement : undefined),
    power_hp: body.power_hp === null ? null : (typeof body.power_hp === 'number' ? body.power_hp : undefined),
    description: body.description === null ? null : (typeof body.description === 'string' ? body.description : undefined),
    vin: body.vin === null ? null : (typeof body.vin === 'string' ? body.vin : undefined),
    plate: body.plate === null ? null : (typeof body.plate === 'string' ? body.plate : undefined),
    is_featured: typeof body.is_featured === 'boolean' ? body.is_featured : false,
    is_promotion: typeof body.is_promotion === 'boolean' ? body.is_promotion : false,
    warranty_months: body.warranty_months === null ? null : (typeof body.warranty_months === 'number' ? body.warranty_months : undefined),
    owners_count: typeof body.owners_count === 'number' ? body.owners_count : 1,
  };

  const result = await insertVehicleInSupabase(payload);
  if (!result.success) {
    return Response.json({ error: result.error ?? 'Error al crear' }, { status: 500 });
  }
  return Response.json({ ok: true, id: result.id });
}
