import { notFound } from 'next/navigation';
import { getVehicleById } from '@/lib/data/vehicle-source';
import { VehicleEditForm } from '@/components/admin/vehicle-edit-form';

export default async function AdminVehicleEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = await getVehicleById(id);

  if (!vehicle) notFound();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
        Editar: {vehicle.brand} {vehicle.model} {vehicle.version && ` ${vehicle.version}`} {vehicle.year}
      </h1>
      <VehicleEditForm vehicle={vehicle} />
    </div>
  );
}
