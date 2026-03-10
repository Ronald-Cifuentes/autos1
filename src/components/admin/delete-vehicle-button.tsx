'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface DeleteVehicleButtonProps {
  vehicleId: string;
  vehicleName?: string;
}

export function DeleteVehicleButton({ vehicleId, vehicleName }: DeleteVehicleButtonProps) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`¿Eliminar ${vehicleName ? `"${vehicleName}"` : 'este vehículo'}? Esta acción no se puede deshacer.`)) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/vehicles/${vehicleId}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) {
        alert(json.error ?? 'Error al eliminar');
        return;
      }
      router.refresh();
    } catch {
      alert('Error de conexión');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      className="h-8 w-8 text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950"
      onClick={handleDelete}
      disabled={isDeleting}
      title="Eliminar"
      aria-label="Eliminar vehículo"
    >
      <Trash2 className="h-4 w-4" />
    </Button>
  );
}
