'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, type Resolver } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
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

const defaultValues: FormData = {
  slug: '',
  brand: '',
  model: '',
  version: null,
  year: new Date().getFullYear(),
  condition: 'used_certified',
  status: 'available',
  price: 0,
  original_price: null,
  mileage: null,
  fuel: 'gasoline',
  transmission: 'automatic',
  drive: null,
  body_type: null,
  color: null,
  interior_color: null,
  doors: null,
  seats: null,
  engine_displacement: null,
  power_hp: null,
  description: null,
  vin: null,
  plate: null,
  is_featured: false,
  is_promotion: false,
  warranty_months: null,
  owners_count: 1,
};

export function VehicleCreateForm() {
  const router = useRouter();
  const { currency } = useCurrency();
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const form = useForm<FormData>({
    resolver: zodResolver(schema) as Resolver<FormData>,
    defaultValues,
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
      const res = await fetch('/api/admin/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        setMessage({ type: 'error', text: json.error ?? 'Error al crear' });
        return;
      }
      setMessage({ type: 'success', text: 'Vehículo creado correctamente' });
      if (json.id) {
        router.push(`/admin/vehiculos/${json.id}`);
        router.refresh();
      }
    } catch (err) {
      setMessage({ type: 'error', text: 'Error de conexión' });
    }
  });

  return (
    <div className="space-y-6">
      <Link
        href="/admin/vehiculos"
        className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
      >
        ← Volver al inventario
      </Link>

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
              <Input id="slug" {...form.register('slug')} className="mt-1 font-mono text-sm" placeholder="marca-modelo-2024" />
              {form.formState.errors.slug && (
                <p className="mt-1 text-sm text-red-600">{form.formState.errors.slug.message}</p>
              )}
            </div>
            <div>
              <Label>Condición</Label>
              <Select value={form.watch('condition')} onValueChange={(v) => form.setValue('condition', v as FormData['condition'])}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(CONDITION_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Estado</Label>
              <Select value={form.watch('status')} onValueChange={(v) => form.setValue('status', v as FormData['status'])}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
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
              <Select value={form.watch('fuel')} onValueChange={(v) => form.setValue('fuel', v as FormData['fuel'])}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(FUEL_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Transmisión</Label>
              <Select value={form.watch('transmission')} onValueChange={(v) => form.setValue('transmission', v as FormData['transmission'])}>
                <SelectTrigger className="mt-1"><SelectValue /></SelectTrigger>
                <SelectContent>
                  {Object.entries(TRANSMISSION_LABELS).map(([k, v]) => (
                    <SelectItem key={k} value={k}>{v}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Tracción</Label>
              <Select value={form.watch('drive') ?? 'none'} onValueChange={(v) => form.setValue('drive', v === 'none' ? null : v as FormData['drive'])}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="—" /></SelectTrigger>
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
              <Select value={form.watch('body_type') ?? 'none'} onValueChange={(v) => form.setValue('body_type', v === 'none' ? null : v as FormData['body_type'])}>
                <SelectTrigger className="mt-1"><SelectValue placeholder="—" /></SelectTrigger>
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
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.watch('is_featured')} onChange={(e) => form.setValue('is_featured', e.target.checked)} className="rounded border-slate-300" />
              <span className="text-sm">Destacado</span>
            </label>
          </div>
        </section>

        <div className="flex gap-2">
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Creando...' : 'Crear vehículo'}
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href="/admin/vehiculos">Cancelar</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
