import { VehicleCreateForm } from '@/components/admin/vehicle-create-form';

export default function AdminVehicleNewPage() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-slate-900 dark:text-slate-100">
        Agregar vehículo
      </h1>
      <VehicleCreateForm />
    </div>
  );
}
