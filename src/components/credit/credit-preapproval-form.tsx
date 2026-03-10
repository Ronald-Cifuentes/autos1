'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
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
import * as Progress from '@radix-ui/react-progress';
import { Card, CardContent } from '@/components/ui/card';
import { trackEvent } from '@/lib/analytics';

const step1Schema = z.object({
  name: z.string().min(2, 'Nombre requerido'),
  email: z.string().email('Email inválido'),
  phone: z.string().min(8, 'Teléfono requerido'),
});

const step2Schema = z.object({
  employment: z.enum(['employed', 'self_employed', 'retired', 'other']),
  income: z.string().min(1, 'Ingresos requeridos'),
  company: z.string().optional(),
});

const step3Schema = z.object({
  downPayment: z.string().min(1, 'Entrada estimada requerida'),
  acceptTerms: z.boolean().refine((v) => v === true, 'Debes aceptar los términos'),
});

type Step1Data = z.infer<typeof step1Schema>;
type Step2Data = z.infer<typeof step2Schema>;
type Step3Data = z.infer<typeof step3Schema>;

interface CreditPreapprovalFormProps {
  vehicleSlug?: string;
  estimatedMonthly?: string;
}

export function CreditPreapprovalForm({ vehicleSlug, estimatedMonthly }: CreditPreapprovalFormProps) {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form1 = useForm<Step1Data>({
    resolver: zodResolver(step1Schema),
    defaultValues: { name: '', email: '', phone: '' },
  });

  const form2 = useForm<Step2Data>({
    resolver: zodResolver(step2Schema),
    defaultValues: { employment: 'employed', income: '', company: '' },
  });

  const form3 = useForm<Step3Data>({
    resolver: zodResolver(step3Schema),
    defaultValues: { downPayment: '', acceptTerms: false },
  });

  const onStep1 = form1.handleSubmit((data) => {
    trackEvent('credit_application_started', { vehicle_id: vehicleSlug });
    setStep(2);
  });

  const onStep2 = form2.handleSubmit(() => setStep(3));

  const onStep3 = form3.handleSubmit(async () => {
    setIsSubmitting(true);
    trackEvent('credit_application_submitted', { vehicle_id: vehicleSlug });
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setIsSuccess(true);
  });

  if (isSuccess) {
    return (
      <Card className="mt-8">
        <CardContent className="pt-6 text-center">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-100">Solicitud enviada</h2>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Recibirás un correo de confirmación. Un asesor se pondrá en contacto en 24-48 horas hábiles.
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Documentos que podrías necesitar: cédula de identidad, últimos 3 liquidaciones de sueldo, certificado de antigüedad laboral.
          </p>
          <Button className="mt-6" asChild>
            <Link href="/vehiculos">Ver inventario</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="mt-8">
      <Progress.Root value={(step / 3) * 100} className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
        <Progress.Indicator
          className="h-full bg-slate-900 transition-transform"
          style={{ transform: `translateX(-${100 - (step / 3) * 100}%)` }}
        />
      </Progress.Root>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Paso {step} de 3</p>

      {step === 1 && (
        <form onSubmit={onStep1} className="mt-8 space-y-4">
          <div>
            <Label htmlFor="name">Nombre completo</Label>
            <Input id="name" {...form1.register('name')} className="mt-1" />
            {form1.formState.errors.name && (
              <p className="mt-1 text-sm text-red-600">{form1.formState.errors.name.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...form1.register('email')} className="mt-1" />
            {form1.formState.errors.email && (
              <p className="mt-1 text-sm text-red-600">{form1.formState.errors.email.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="phone">Teléfono</Label>
            <Input id="phone" type="tel" {...form1.register('phone')} className="mt-1" />
            {form1.formState.errors.phone && (
              <p className="mt-1 text-sm text-red-600">{form1.formState.errors.phone.message}</p>
            )}
          </div>
          <Button type="submit" className="w-full">Continuar</Button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={onStep2} className="mt-8 space-y-4">
          <div>
            <Label>Situación laboral</Label>
            <Select
              value={form2.watch('employment')}
              onValueChange={(v) => form2.setValue('employment', v as Step2Data['employment'])}
            >
              <SelectTrigger className="mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="employed">Empleado</SelectItem>
                <SelectItem value="self_employed">Independiente</SelectItem>
                <SelectItem value="retired">Jubilado</SelectItem>
                <SelectItem value="other">Otro</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="income">Ingresos mensuales líquidos (aprox.)</Label>
            <Input
              id="income"
              type="number"
              placeholder="Ej: 800000"
              {...form2.register('income')}
              className="mt-1"
            />
            {form2.formState.errors.income && (
              <p className="mt-1 text-sm text-red-600">{form2.formState.errors.income.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="company">Empresa (opcional)</Label>
            <Input id="company" {...form2.register('company')} className="mt-1" />
          </div>
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setStep(1)}>
              Atrás
            </Button>
            <Button type="submit" className="flex-1">Continuar</Button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={onStep3} className="mt-8 space-y-4">
          <div>
            <Label htmlFor="downPayment">Entrada estimada que puedes dar</Label>
            <Input
              id="downPayment"
              type="number"
              placeholder="Ej: 5000000"
              {...form3.register('downPayment')}
              className="mt-1"
            />
            {form3.formState.errors.downPayment && (
              <p className="mt-1 text-sm text-red-600">{form3.formState.errors.downPayment.message}</p>
            )}
          </div>
          <div className="flex items-start gap-2">
            <input
              type="checkbox"
              id="acceptTerms"
              {...form3.register('acceptTerms')}
              className="mt-1 h-4 w-4 rounded border-slate-300"
            />
            <Label htmlFor="acceptTerms" className="text-sm font-normal">
              Acepto que mis datos sean usados para evaluar mi solicitud de crédito y que un asesor me contacte.
            </Label>
          </div>
          {form3.formState.errors.acceptTerms && (
            <p className="text-sm text-red-600">{form3.formState.errors.acceptTerms.message}</p>
          )}
          <div className="flex gap-2">
            <Button type="button" variant="outline" onClick={() => setStep(2)}>
              Atrás
            </Button>
            <Button type="submit" className="flex-1" disabled={isSubmitting}>
              {isSubmitting ? 'Enviando...' : 'Enviar solicitud'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
