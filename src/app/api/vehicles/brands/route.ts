import { getBrands } from '@/lib/data/vehicle-source';

export async function GET() {
  const brands = await getBrands();
  return Response.json(brands);
}
