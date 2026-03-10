import { NextRequest } from 'next/server';
import { getVehicles } from '@/lib/data/vehicle-source';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const filters = {
    brand: searchParams.get('brand') || undefined,
    condition: searchParams.get('condition') || undefined,
    fuel: searchParams.get('fuel') || undefined,
    transmission: searchParams.get('transmission') || undefined,
    body_type: searchParams.get('body_type') || undefined,
    priceMin: searchParams.get('priceMin') ? Number(searchParams.get('priceMin')) : undefined,
    priceMax: searchParams.get('priceMax') ? Number(searchParams.get('priceMax')) : undefined,
    sort: searchParams.get('sort') || undefined,
  };

  const vehicles = await getVehicles(filters);
  return Response.json(vehicles);
}
