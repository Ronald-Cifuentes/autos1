'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { MessageCircle, Phone, MapPin } from 'lucide-react';
import { useI18n } from '@/i18n/context';

type FormData = {
  name: string;
  email: string;
  phone: string;
  message?: string;
};

export default function ContactPage() {
  const { t } = useI18n();

  const schema = z.object({
    name: z.string().min(2, t('common.nameRequired')),
    email: z.string().email(t('common.emailInvalid')),
    phone: z.string().min(8, t('common.phoneRequired')),
    message: z.string().optional(),
  });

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
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{t('contact.title')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {t('contact.subtitle')}
        </p>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="pt-6">
                <form onSubmit={onSubmit} className="space-y-4">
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
                  </div>
                  <div>
                    <Label htmlFor="phone">{t('common.phone')}</Label>
                    <Input id="phone" type="tel" {...form.register('phone')} className="mt-1" />
                    {form.formState.errors.phone && (
                      <p className="mt-1 text-sm text-red-600">{form.formState.errors.phone.message}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="message">{t('common.messageOptional')}</Label>
                    <textarea
                      id="message"
                      {...form.register('message')}
                      className="mt-1 flex min-h-[100px] w-full rounded-lg border border-slate-200 px-4 py-2"
                      placeholder={t('contact.messagePlaceholder')}
                    />
                  </div>
                  <Button type="submit">{t('contact.sendMessage')}</Button>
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
                  className="flex items-center gap-3 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100"
                >
                  <MessageCircle className="h-6 w-6 text-[#25D366]" />
                  <div>
                    <p className="font-medium">{t('common.whatsapp')}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">+56 9 1234 5678</p>
                  </div>
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <a href="tel:+56912345678" className="flex items-center gap-3 text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100">
                  <Phone className="h-6 w-6" />
                  <div>
                    <p className="font-medium">{t('common.call')}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">+56 9 1234 5678</p>
                  </div>
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 text-slate-700 dark:text-slate-300">
                  <MapPin className="h-6 w-6 shrink-0" />
                  <div>
                    <p className="font-medium">{t('contact.mainOffice')}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{t('contact.address')}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{t('contact.hours')}</p>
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
