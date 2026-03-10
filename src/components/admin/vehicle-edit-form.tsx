'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Trash2 } from 'lucide-react';
import type { Vehicle } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  FUEL_LABELS,
  TRANSMISSION_LABELS,
  BODY_LABELS,
  CONDITION_LABELS,
  STATUS_LABELS,
  DRIVE_LABELS,
} from '@/lib/utils';
import { useCurrency } from '@/contexts/currency-context';

const schema = z.object({
  slug: z.string().min(1, 'Slug requerido'),
  brand: z.string().min(1, 'Marca requerida'),
  model: z.string().min(1, 'Modelo requerido'),
  version: z.string().nullable(),
  year: z.coerce.number().min(1900).max(2100),
  condition: z.enum(['new', 'used_certified', 'used']),
  status: z.enum(['available', 'reserved', 'sold', 'draft']),
  price: z.coerce.number().min(0),
  original_price: z.coerce.number().min(0).nullable(),
  mileage: z.coerce.number().min(0).nullable(),
  fuel: z.enum(['gasoline', 'diesel', 'hybrid', 'electric', 'flex']),
  transmission: z.enum(['manual', 'automatic', 'cvt', 'dct', 'semi_auto']),
  drive: z.enum(['fwd', 'rwd', 'awd', '4wd']).nullable(),
  body_type: z.enum(['sedan', 'suv', 'hatchback', 'pickup', 'coupe', 'wagon', 'van', 'compact']).nullable(),
  color: z.string().nullable(),
  interior_color: z.string().nullable(),
  doors: z.coerce.number().min(0).nullable(),
  seats: z.coerce.number().min(0).nullable(),
  engine_displacement: z.coerce.number().min(0).nullable(),
  power_hp: z.coerce.number().min(0).nullable(),
  description: z.string().nullable(),
  vin: z.string().nullable(),
  plate: z.string().nullable(),
  is_featured: z.boolean(),
  is_promotion: z.boolean(),
  warranty_months: z.coerce.number().min(0).nullable(),
  owners_count: z.coerce.number().min(1),
});

type FormData = z.infer<typeof schema>;

function toFormData(v: Vehicle): FormData {
  return {
    slug: v.slug,
    brand: v.brand,
    model: v.model,
    version: v.version ?? null,
    year: v.year,
    condition: v.condition,
    status: v.status,
    price: v.price,
    original_price: v.original_price ?? null,
    mileage: v.mileage ?? null,
    fuel: v.fuel,
    transmission: v.transmission,
    drive: v.drive ?? null,
    body_type: v.body_type ?? null,
    color: v.color ?? null,
    interior_color: v.interior_color ?? null,
    doors: v.doors ?? null,
    seats: v.seats ?? null,
    engine_displacement: v.engine_displacement ?? null,
    power_hp: v.power_hp ?? null,
    description: v.description ?? null,
    vin: v.vin ?? null,
    plate: v.plate ?? null,
    is_featured: v.is_featured,
    is_promotion: v.is_promotion,
    warranty_months: v.warranty_months ?? null,
    owners_count: v.owners_count,
  };
}

interface VehicleEditFormProps {
  vehicle: Vehicle;
}

export function VehicleEditForm({ vehicle }: VehicleEditFormProps) {
  const router = useRouter();
  const { currency } = useCurrency();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(schema) as Resolver<FormData>,
    defaultValues: toFormData(vehicle),
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setMessage(null);
    const payload: Record<string, unknown> = { ...data };
    const nullifyIfEmpty = (v: unknown) => (v === '' || v === undefined || (typeof v === 'number' && Number.isNaN(v)) ? null : v);
    payload.original_price = nullifyIfEmpty(data.original_price);
    payload.mileage = nullifyIfEmpty(data.mileage);
    payload.drive = nullifyIfEmpty(data.drive);
    payload.body_type = nullifyIfEmpty(data.body_type);
    payload.color = nullifyIfEmpty(data.color);
    payload.interior_color = nullifyIfEmpty(data.interior_color);
    payload.doors = nullifyIfEmpty(data.doors);
    payload.seats = nullifyIfEmpty(data.seats);
    payload.engine_displacement = nullifyIfEmpty(data.engine_displacement);
    payload.power_hp = nullifyIfEmpty(data.power_hp);
    payload.description = nullifyIfEmpty(data.description);
    payload.vin = nullifyIfEmpty(data.vin);
    payload.plate = nullifyIfEmpty(data.plate);
    payload.warranty_months = nullifyIfEmpty(data.warranty_months);
    try {
      const res = await fetch(`/api/admin/vehicles/${vehicle.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage({ type: 'error', text: json.error ?? 'Error al guardar' });
        return;
      }
      setMessage({ type: 'success', text: 'Cambios guardados correctamente' });
      if (data.slug !== vehicle.slug) {
        router.refresh();
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Error de conexión' });
    }
  });

  const handleDelete = async () => {
    if (!confirm('¿Eliminar este vehículo? Esta acción no se puede deshacer.')) return;
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/vehicles/${vehicle.id}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) {
        setMessage({ type: 'error', text: json.error ?? 'Error al eliminar' });
        return;
      }
      router.push('/admin/vehiculos');
      router.refresh();
    } catch (err) {
      setMessage({ type: 'error', text: 'Error de conexión' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/admin/vehiculos"
          className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
        >
          ← Volver al inventario
        </Link>
        <div className="flex gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href={`/vehiculos/${vehicle.slug}`} target="_blank">
              Ver en sitio
            </Link>
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="text-red-600 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950"
            onClick={handleDelete}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Eliminar
          </Button>
        </div>
      </div>

      {message && (
        <div
          className={`rounded-lg p-4 text-sm ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 dark:bg-green-950 dark:text-green-200'
              : 'bg-red-50 text-red-800 dark:bg-red-950 dark:text-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      <form onSubmit={onSubmit} className="space-y-6">
        <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">Información general</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Label htmlFor="brand">Marca</Label>
              <Input id="brand" {...form.register('brand')} className="mt-1" />
              {form.formState.errors.brand && (
                <p className="mt-1 text-sm text-red-600">{form.formState.errors.brand.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="model">Modelo</Label>
              <Input id="model" {...form.register('model')} className="mt-1" />
              {form.formState.errors.model && (
                <p className="mt-1 text-sm text-red-600">{form.formState.errors.model.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="version">Versión</Label>
              <Input id="version" {...form.register('version')} className="mt-1" placeholder="Opcional" />
            </div>
            <div>
              <Label htmlFor="year">Año</Label>
              <Input id="year" type="number" {...form.register('year')} className="mt-1" />
              {form.formState.errors.year && (
                <p className="mt-1 text-sm text-red-600">{form.formState.errors.year.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="slug">Slug (URL)</Label>
              <Input id="slug" {...form.register('slug')} className="mt-1 font-mono text-sm" />
              {form.formState.errors.slug && (
                <p className="mt-1 text-sm text-red-600">{form.formState.errors.slug.message}</p>
              )}
            </div>
            <div>
              <Label>Condición</Label>
              <Select
                value={form.watch('condition')}
                onValueChange={(v) => form.setValue('condition', v as FormData['condition'])}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(CONDITION_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Estado</Label>
              <Select
                value={form.watch('status')}
                onValueChange={(v) => form.setValue('status', v as FormData['status'])}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">Precio</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="price">Precio ({currency})</Label>
              <Input id="price" type="number" {...form.register('price')} className="mt-1" />
              {form.formState.errors.price && (
                <p className="mt-1 text-sm text-red-600">{form.formState.errors.price.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="original_price">Precio original ({currency})</Label>
              <Input id="original_price" type="number" {...form.register('original_price')} className="mt-1" placeholder="Opcional" />
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">Especificaciones</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <Label htmlFor="mileage">Kilometraje</Label>
              <Input id="mileage" type="number" {...form.register('mileage')} className="mt-1" placeholder="0" />
            </div>
            <div>
              <Label>Combustible</Label>
              <Select
                value={form.watch('fuel')}
                onValueChange={(v) => form.setValue('fuel', v as FormData['fuel'])}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(FUEL_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Transmisión</Label>
              <Select
                value={form.watch('transmission')}
                onValueChange={(v) => form.setValue('transmission', v as FormData['transmission'])}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(TRANSMISSION_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Tracción</Label>
              <Select
                value={form.watch('drive') ?? 'none'}
                onValueChange={(v) => form.setValue('drive', v === 'none' ? null : v as FormData['drive'])}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="—" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">—</SelectItem>
                  {Object.entries(DRIVE_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Carrocería</Label>
              <Select
                value={form.watch('body_type') ?? 'none'}
                onValueChange={(v) => form.setValue('body_type', v === 'none' ? null : v as FormData['body_type'])}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="—" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">—</SelectItem>
                  {Object.entries(BODY_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="color">Color</Label>
              <Input id="color" {...form.register('color')} className="mt-1" placeholder="Opcional" />
            </div>
            <div>
              <Label htmlFor="doors">Puertas</Label>
              <Input id="doors" type="number" {...form.register('doors')} className="mt-1" placeholder="—" />
            </div>
            <div>
              <Label htmlFor="seats">Asientos</Label>
              <Input id="seats" type="number" {...form.register('seats')} className="mt-1" placeholder="—" />
            </div>
            <div>
              <Label htmlFor="engine_displacement">Cilindrada (cc)</Label>
              <Input id="engine_displacement" type="number" {...form.register('engine_displacement')} className="mt-1" placeholder="—" />
            </div>
            <div>
              <Label htmlFor="power_hp">Potencia (HP)</Label>
              <Input id="power_hp" type="number" {...form.register('power_hp')} className="mt-1" placeholder="—" />
            </div>
            <div>
              <Label htmlFor="warranty_months">Garantía (meses)</Label>
              <Input id="warranty_months" type="number" {...form.register('warranty_months')} className="mt-1" placeholder="—" />
            </div>
            <div>
              <Label htmlFor="owners_count">Dueños</Label>
              <Input id="owners_count" type="number" {...form.register('owners_count')} className="mt-1" />
            </div>
          </div>
        </section>

        <section className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
          <h2 className="mb-4 font-semibold text-slate-900 dark:text-slate-100">Otros</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="description">Descripción</Label>
              <textarea
                id="description"
                {...form.register('description')}
                rows={4}
                className="mt-1 flex w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                placeholder="Opcional"
              />
            </div>
            <div>
              <Label htmlFor="vin">VIN</Label>
              <Input id="vin" {...form.register('vin')} className="mt-1" placeholder="Opcional" />
            </div>
            <div>
              <Label htmlFor="plate">Patente</Label>
              <Input id="plate" {...form.register('plate')} className="mt-1" placeholder="Opcional" />
            </div>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.watch('is_featured')}
                  onChange={(e) => form.setValue('is_featured', e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span className="text-sm">Destacado</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.watch('is_promotion')}
                  onChange={(e) => form.setValue('is_promotion', e.target.checked)}
                  className="rounded border-slate-300"
                />
                <span className="text-sm">En promoción</span>
              </label>
            </div>
          </div>
        </section>

        <div className="flex gap-2">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Guardando...' : 'Guardar cambios'}
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href="/admin/vehiculos">Cancelar</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
