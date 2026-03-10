import { NextRequest } from 'next/server';
import { getVehicleBySlug } from '@/lib/data/vehicle-source';

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);
  if (!vehicle) return Response.json({ error: 'Not found' }, { status: 404 });
  return Response.json(vehicle);
}
