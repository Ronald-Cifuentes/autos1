import Link from 'next/link';
import { getVehicles } from '@/lib/data/vehicle-source';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DeleteVehicleButton } from '@/components/admin/delete-vehicle-button';

export default async function AdminVehiclesPage() {
  const vehicles = await getVehicles();
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Inventario</h1>
        <Button asChild>
          <Link href="/admin/vehiculos/nuevo">Agregar vehículo</Link>
        </Button>
      </div>
        <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
              <th className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Vehículo</th>
              <th className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Año</th>
              <th className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Precio</th>
              <th className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Estado</th>
              <th className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map((v) => (
              <tr key={v.id} className="border-b border-slate-100 dark:border-slate-800">
                <td className="px-4 py-3 text-slate-900 dark:text-slate-100">
                  {v.brand} {v.model} {v.version}
                </td>
                <td className="px-4 py-3 text-slate-900 dark:text-slate-100">{v.year}</td>
                <td className="px-4 py-3 text-slate-900 dark:text-slate-100">{formatPrice(v.price)}</td>
                <td className="px-4 py-3">
                  <Badge variant={v.status === 'available' ? 'success' : 'secondary'}>
                    {v.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Link href={`/admin/vehiculos/${v.id}`} className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                      Editar
                    </Link>
                    <DeleteVehicleButton vehicleId={v.id} vehicleName={`${v.brand} ${v.model}`} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
