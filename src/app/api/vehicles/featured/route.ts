import { NextRequest } from 'next/server';
import { getFeaturedVehicles } from '@/lib/data/vehicle-source';

export async function GET(request: NextRequest) {
  const limit = Number(request.nextUrl.searchParams.get('limit') || 6);
  const vehicles = await getFeaturedVehicles(limit);
  return Response.json(vehicles);
}
