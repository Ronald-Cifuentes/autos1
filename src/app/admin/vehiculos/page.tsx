import Link from 'next/link';
import { MOCK_VEHICLES } from '@/lib/data/vehicles';
import { formatPrice } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function AdminVehiclesPage() {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Inventario</h1>
        <Button>Agregar vehículo</Button>
      </div>
      <div className="mt-6 overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-4 py-3 font-medium text-slate-900">Vehículo</th>
              <th className="px-4 py-3 font-medium text-slate-900">Año</th>
              <th className="px-4 py-3 font-medium text-slate-900">Precio</th>
              <th className="px-4 py-3 font-medium text-slate-900">Estado</th>
              <th className="px-4 py-3 font-medium text-slate-900">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_VEHICLES.map((v) => (
              <tr key={v.id} className="border-b border-slate-100">
                <td className="px-4 py-3">
                  {v.brand} {v.model} {v.version}
                </td>
                <td className="px-4 py-3">{v.year}</td>
                <td className="px-4 py-3">{formatPrice(v.price)}</td>
                <td className="px-4 py-3">
                  <Badge variant={v.status === 'available' ? 'success' : 'secondary'}>
                    {v.status}
                  </Badge>
                </td>
                <td className="px-4 py-3">
                  <Link href={`/admin/vehiculos/${v.id}`} className="text-sm text-slate-600 hover:text-slate-900">
                    Editar
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
