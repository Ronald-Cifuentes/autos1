'use client';

import { useState } from 'react';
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
import { MOCK_BRANDS } from '@/lib/data/vehicles';
import { trackEvent } from '@/lib/analytics';

const schema = z.object({
  brand: z.string().min(1, 'Marca requerida'),
  model: z.string().min(1, 'Modelo requerido'),
  year: z.string().min(4, 'Año requerido'),
  mileage: z.string().min(1, 'Kilometraje requerido'),
  condition: z.enum(['excellent', 'good', 'fair', 'poor']),
  name: z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(8, 'Teléfono requerido'),
});

type FormData = z.infer<typeof schema>;

export default function TradeInPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      brand: '',
      model: '',
      year: '',
      mileage: '',
      condition: 'good',
      name: '',
      email: '',
      phone: '',
    },
  });

  const onSubmit = form.handleSubmit(async () => {
    trackEvent('trade_in_submitted');
    await new Promise((r) => setTimeout(r, 1000));
    setIsSubmitted(true);
  });

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <h1 className="text-2xl font-bold text-slate-900">Solicitud recibida</h1>
          <p className="mt-4 text-slate-600">
            Un asesor revisará los datos de tu vehículo y te contactará en las próximas 24 horas con una estimación preliminar.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            La valoración no es vinculante. La oferta final dependerá de una inspección presencial.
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
        <h1 className="text-3xl font-bold text-slate-900">Valorar mi usado</h1>
        <p className="mt-2 text-slate-600">
          Cuéntanos sobre tu vehículo. Te daremos una estimación preliminar sin compromiso.
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <h2 className="font-semibold text-slate-900">Datos del vehículo</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Marca</Label>
                  <Select
                    value={form.watch('brand')}
                    onValueChange={(v) => form.setValue('brand', v)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Seleccionar" />
                    </SelectTrigger>
                    <SelectContent>
                      {MOCK_BRANDS.map((b) => (
                        <SelectItem key={b} value={b}>
                          {b}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {form.formState.errors.brand && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.brand.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="model">Modelo</Label>
                  <Input id="model" {...form.register('model')} className="mt-1" placeholder="Ej: Corolla" />
                  {form.formState.errors.model && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.model.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="year">Año</Label>
                  <Input id="year" type="number" {...form.register('year')} className="mt-1" placeholder="2020" />
                  {form.formState.errors.year && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.year.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="mileage">Kilometraje</Label>
                  <Input id="mileage" type="number" {...form.register('mileage')} className="mt-1" placeholder="50000" />
                  {form.formState.errors.mileage && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.mileage.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <Label>Estado general</Label>
                  <Select
                    value={form.watch('condition')}
                    onValueChange={(v) => form.setValue('condition', v as FormData['condition'])}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">Excelente</SelectItem>
                      <SelectItem value="good">Bueno</SelectItem>
                      <SelectItem value="fair">Regular</SelectItem>
                      <SelectItem value="poor">A mejorar</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <h2 className="font-semibold text-slate-900">Datos de contacto</h2>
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
            Enviar para valoración
          </Button>
        </form>
      </div>
    </div>
  );
}
