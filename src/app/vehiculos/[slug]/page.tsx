import { notFound } from 'next/navigation';
import { VehicleDetail } from '@/components/vehicles/vehicle-detail';
import { MOCK_VEHICLES } from '@/lib/data/vehicles';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = MOCK_VEHICLES.find((v) => v.slug === slug);
  if (!vehicle) return { title: 'Vehículo no encontrado' };
  return {
    title: `${vehicle.brand} ${vehicle.model} ${vehicle.year}`,
    description: vehicle.description || `Vehículo ${vehicle.brand} ${vehicle.model} ${vehicle.year} - ${vehicle.condition}`,
    openGraph: {
      title: `${vehicle.brand} ${vehicle.model} ${vehicle.year}`,
      images: vehicle.images?.[0]?.url ? [vehicle.images[0].url] : [],
    },
  };
}

export default async function VehiclePage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = MOCK_VEHICLES.find((v) => v.slug === slug);
  if (!vehicle) notFound();
  return <VehicleDetail vehicle={vehicle} />;
}
