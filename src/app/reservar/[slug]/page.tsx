'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useVehicleBySlug } from '@/hooks/use-vehicles';
import { useCurrency } from '@/contexts/currency-context';
import { trackEvent } from '@/lib/analytics';

const SIGNAL_PERCENT = 0.05; // 5% señal
const RESERVATION_DAYS = 5;

const schema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(8, 'Teléfono requerido'),
});

type FormData = z.infer<typeof schema>;

export default function ReservePage() {
  const params = useParams();
  const slug = params.slug as string;
  const { formatPrice } = useCurrency();
  const { vehicle, isLoading } = useVehicleBySlug(slug);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const signalAmount = vehicle ? Math.round(vehicle.price * SIGNAL_PERCENT) : 0;

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '' },
  });

  const onSubmit = form.handleSubmit(async () => {
    trackEvent('reservation_started', { vehicle_id: vehicle?.id });
    // En producción: crear sesión Wompi para la señal, redirigir a checkout
    await new Promise((r) => setTimeout(r, 1500));
    trackEvent('reservation_paid', { vehicle_id: vehicle?.id });
    setIsSubmitted(true);
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-slate-600 dark:text-slate-400">Cargando...</p>
      </div>
    );
  }
  if (!vehicle) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Vehículo no encontrado</h1>
        <Button className="mt-4" asChild>
          <Link href="/vehiculos">Ver inventario</Link>
        </Button>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Reserva confirmada</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            Tu vehículo {vehicle.brand} {vehicle.model} {vehicle.year} está reservado por {RESERVATION_DAYS} días.
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Recibirás un correo con los detalles. La señal es reembolsable si no concretas la compra.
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
        <nav className="mb-6 text-sm text-slate-600 dark:text-slate-400">
          <Link href={`/vehiculos/${vehicle.slug}`} className="hover:text-slate-900 dark:hover:text-slate-100">
            ← Volver al vehículo
          </Link>
        </nav>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Reservar vehículo</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {vehicle.brand} {vehicle.model} {vehicle.year}
        </p>

        <Card className="mt-8">
          <CardContent className="pt-6">
            <h2 className="font-semibold text-slate-900 dark:text-slate-100">Condiciones de la reserva</h2>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>• Señal: {formatPrice(signalAmount)} (5% del valor)</li>
              <li>• Duración: {RESERVATION_DAYS} días hábiles</li>
              <li>• La señal es reembolsable si no concretas la compra</li>
              <li>• Al completar el pago, el vehículo quedará apartado para ti</li>
            </ul>
          </CardContent>
        </Card>

        <form onSubmit={onSubmit} className="mt-8 space-y-4">
          <div>
            <Label htmlFor="name">Nombre completo</Label>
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
          <div className="rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">Total a pagar ahora</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{formatPrice(signalAmount)}</p>
          </div>
          <Button type="submit" size="lg" className="w-full">
            Pagar señal y reservar
          </Button>
        </form>
      </div>
    </div>
  );
}
