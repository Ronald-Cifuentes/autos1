'use client';

import Link from 'next/link';
import { Car, CreditCard, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/context';

export function CtaSection() {
  const { t } = useI18n();
  const actions = [
    { href: '/vehiculos', icon: Car, titleKey: 'home.ctaInventory', descKey: 'home.ctaInventoryDesc' },
    { href: '/financiacion', icon: CreditCard, titleKey: 'home.ctaFinancing', descKey: 'home.ctaFinancingDesc' },
    { href: '/agendar-prueba', icon: Calendar, titleKey: 'home.ctaTestDrive', descKey: 'home.ctaTestDriveDesc' },
  ];

  return (
    <section className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold md:text-3xl text-center">
          {t('home.ctaTitle')}
        </h2>
        <p className="mt-2 text-slate-300 text-center max-w-2xl mx-auto">
          {t('home.ctaSubtitle')}
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex flex-col items-center rounded-xl border border-slate-700 bg-slate-800/50 p-8 text-center transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-700 transition-colors group-hover:bg-slate-600">
                <action.icon className="h-7 w-7" aria-hidden />
              </div>
              <h3 className="mt-4 font-semibold">{t(action.titleKey)}</h3>
              <p className="mt-1 text-sm text-slate-400">{t(action.descKey)}</p>
              <Button variant="outline" className="mt-4 border-slate-500 bg-slate-800/90 text-white hover:border-slate-400 hover:bg-slate-700 dark:border-slate-500 dark:bg-slate-800/90 dark:text-white dark:hover:bg-slate-700">
                {t(action.titleKey)}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
