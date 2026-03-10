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
import { useVehicles } from '@/hooks/use-vehicles';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/i18n/context';

type FormData = {
  brand: string;
  model: string;
  year: string;
  mileage: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  name: string;
  email: string;
  phone: string;
};

export default function TradeInPage() {
  const { t } = useI18n();
  const { brands } = useVehicles({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const schema = z.object({
    brand: z.string().min(1, t('common.brandRequired')),
    model: z.string().min(1, t('common.modelRequired')),
    year: z.string().min(4, t('common.yearRequired')),
    mileage: z.string().min(1, t('common.mileageRequired')),
    condition: z.enum(['excellent', 'good', 'fair', 'poor']),
    name: z.string().min(2, t('common.nameRequired')),
    email: z.string().email(t('common.emailInvalid')),
    phone: z.string().min(8, t('common.phoneRequired')),
  });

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
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t('tradeIn.successTitle')}</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-400">
            {t('tradeIn.successMessage')}
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {t('tradeIn.successHint')}
          </p>
          <Button className="mt-8" asChild>
            <Link href="/vehiculos">{t('common.viewInventory')}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{t('tradeIn.title')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {t('tradeIn.subtitle')}
        </p>

        <form onSubmit={onSubmit} className="mt-8 space-y-6">
          <Card>
            <CardContent className="pt-6 space-y-4">
              <h2 className="font-semibold text-slate-900 dark:text-slate-100">{t('tradeIn.vehicleData')}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>{t('home.brand')}</Label>
                  <Select
                    value={form.watch('brand')}
                    onValueChange={(v) => form.setValue('brand', v)}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder={t('common.select')} />
                    </SelectTrigger>
                    <SelectContent>
                      {brands.map((b) => (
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
                  <Label htmlFor="model">{t('home.model')}</Label>
                  <Input id="model" {...form.register('model')} className="mt-1" placeholder={t('tradeIn.modelPlaceholder')} />
                  {form.formState.errors.model && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.model.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="year">{t('vehicle.year')}</Label>
                  <Input id="year" type="number" {...form.register('year')} className="mt-1" placeholder={t('tradeIn.yearPlaceholder')} />
                  {form.formState.errors.year && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.year.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="mileage">{t('vehicle.mileage')}</Label>
                  <Input id="mileage" type="number" {...form.register('mileage')} className="mt-1" placeholder={t('tradeIn.mileagePlaceholder')} />
                  {form.formState.errors.mileage && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.mileage.message}</p>
                  )}
                </div>
                <div className="sm:col-span-2">
                  <Label>{t('tradeIn.condition')}</Label>
                  <Select
                    value={form.watch('condition')}
                    onValueChange={(v) => form.setValue('condition', v as FormData['condition'])}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="excellent">{t('tradeIn.excellent')}</SelectItem>
                      <SelectItem value="good">{t('tradeIn.good')}</SelectItem>
                      <SelectItem value="fair">{t('tradeIn.fair')}</SelectItem>
                      <SelectItem value="poor">{t('tradeIn.poor')}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 space-y-4">
              <h2 className="font-semibold text-slate-900 dark:text-slate-100">{t('tradeIn.contactData')}</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="name">{t('common.name')}</Label>
                  <Input id="name" {...form.register('name')} className="mt-1" />
                  {form.formState.errors.name && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.name.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">{t('common.email')}</Label>
                  <Input id="email" type="email" {...form.register('email')} className="mt-1" />
                  {form.formState.errors.email && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone">{t('common.phone')}</Label>
                  <Input id="phone" type="tel" {...form.register('phone')} className="mt-1" />
                  {form.formState.errors.phone && (
                    <p className="mt-1 text-sm text-red-600">{form.formState.errors.phone.message}</p>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          <Button type="submit" size="lg" className="w-full">
            {t('tradeIn.submit')}
          </Button>
        </form>
      </div>
    </div>
  );
}
