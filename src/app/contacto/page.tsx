'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, Phone, MapPin } from 'lucide-react';

const schema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(8, 'Teléfono requerido'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', phone: '', message: '' },
  });

  const onSubmit = form.handleSubmit(async () => {
    await new Promise((r) => setTimeout(r, 500));
    form.reset();
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900">Contacto</h1>
        <p className="mt-2 text-slate-600">
          Estamos para ayudarte. Escríbenos o llámanos.
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={onSubmit} className="space-y-4">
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
                  </div>
                  <div>
                    <Label htmlFor="phone">Teléfono</Label>
                    <Input id="phone" type="tel" {...form.register('phone')} className="mt-1" />
                    {form.formState.errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="message">Mensaje (opcional)</Label>
                    <textarea
                      id="message"
                      {...form.register('message')}
                      className="mt-1 flex min-h-[100px] w-full rounded-lg border border-slate-200 px-4 py-2"
                      placeholder="¿En qué podemos ayudarte?"
                    />
                  </div>
                  <Button type="submit">Enviar mensaje</Button>
                </form>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-6">
            <Card>
              <CardContent className="pt-6">
                <a
                  href="https://wa.me/56912345678"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-700 hover:text-slate-900"
                >
                  <MessageCircle className="h-6 w-6 text-[#25D366]" />
                  <div>
                    <p className="font-medium">WhatsApp</p>
                    <p className="text-sm text-slate-500">+56 9 1234 5678</p>
                  </div>
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <a href="tel:+56912345678" className="flex items-center gap-3 text-slate-700 hover:text-slate-900">
                  <Phone className="h-6 w-6" />
                  <div>
                    <p className="font-medium">Llamar</p>
                    <p className="text-sm text-slate-500">+56 9 1234 5678</p>
                  </div>
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 text-slate-700">
                  <MapPin className="h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-medium">Sede Principal</p>
                    <p className="text-sm text-slate-500">Av. Principal 1234, Ciudad</p>
                    <p className="text-sm text-slate-500 mt-1">Lun-Vie 9:00-19:00, Sáb 10:00-14:00</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
