'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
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
import { Card, CardContent } from '@/components/ui/card';
import { MOCK_VEHICLES } from '@/lib/data/vehicles';
import { trackEvent } from '@/lib/analytics';

const LOCATIONS = [
  { id: '1', name: 'Sede Principal', address: 'Av. Principal 1234' },
  { id: '2', name: 'Sede Norte', address: 'Av. Norte 567' },
];

const schema = z.object({
  vehicleSlug: z.string().optional(),
  locationId: z.string().min(1, 'Selecciona una sede'),
  date: z.string().min(1, 'Fecha requerida'),
  time: z.string().min(1, 'Hora requerida'),
  name: z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(8, 'Teléfono requerido'),
});

type FormData = z.infer<typeof schema>;

function TestDriveContent() {
  const searchParams = useSearchParams();
  const vehicleSlug = searchParams.get('vehiculo') || '';
  const [isSubmitted, setIsSubmitted] = useState(false);

  const vehicle = vehicleSlug ? MOCK_VEHICLES.find((v) => v.slug === vehicleSlug) : null;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      vehicleSlug: vehicleSlug || undefined,
      locationId: '',
      date: '',
      time: '',
      name: '',
      email: '',
      phone: '',
    },
  });

  const onSubmit = form.handleSubmit(async () => {
    trackEvent('test_drive_booked', { vehicle_id: vehicleSlug });
    await new Promise((r) => setTimeout(r, 1000));
    setIsSubmitted(true);
  });

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Prueba de manejo agendada</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Recibirás un correo de confirmación. Si necesitas cambiar la fecha, contáctanos por WhatsApp.
          </p>
          <Button className="mt-8" asChild>
            <Link href="/vehiculos">Ver inventario</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Agendar prueba de manejo</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Elige sede, fecha y hora. Te confirmaremos por correo.
        </p>

        {vehicle && (
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Vehículo: {vehicle.brand} {vehicle.model} {vehicle.year}
          </p>
        )}

        <form onSubmit={onSubmit} className="mt-8 space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <div>
                <Label>Sede</Label>
                <Select
                  value={form.watch('locationId')}
                  onValueChange={(v) => form.setValue('locationId', v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Seleccionar sede" />
                  </SelectTrigger>
                  <SelectContent>
                    {LOCATIONS.map((loc) => (
                      <SelectItem key={loc.id} value={loc.id}>
                        {loc.name} - {loc.address}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {form.formState.errors.locationId && (
                  <p className="mt-1 text-sm text-red-600">{form.formState.errors.locationId.message}</p>
                )}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="date">Fecha</Label>
                  <Input
                    id="date"
                    type="date"
                    min={minDate}
                    {...form.register('date')}
                    className="mt-1"
                  />
                  {form.formState.errors.date && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.date.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="time">Hora preferida</Label>
                  <Select
                    value={form.watch('time')}
                    onValueChange={(v) => form.setValue('time', v)}
                  >
                    <SelectTrigger id="time" className="mt-1">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      {['09:00', '10:00', '11:00', '12:00', '15:00', '16:00', '17:00'].map((t) => (
                        <SelectItem key={t} value={t}>
                          {t}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.time && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.time.message}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <h2 className="font-semibold text-slate-900 dark:text-slate-100">Datos de contacto</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">Nombre</Label>
                  <Input id="name" {...form.register('name')} className="mt-1" />
                  {form.formState.errors.name && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" {...form.register('email')} className="mt-1" />
                  {form.formState.errors.email && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input id="phone" type="tel" {...form.register('phone')} className="mt-1" />
                  {form.formState.errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.phone.message}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" size="lg" className="w-full">
            Confirmar cita
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function TestDrivePage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-12">Cargando...</div>}>
      <TestDriveContent />
    </Suspense>
  );
}
