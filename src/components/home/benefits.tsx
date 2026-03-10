'use client';

import { Shield, CreditCard, Car, Clock, RefreshCw, FileCheck } from 'lucide-react';
import { useI18n } from '@/i18n/context';

export function Benefits() {
  const { t } = useI18n();
  const benefits = [
    { icon: CreditCard, titleKey: 'home.benefit1Title', descKey: 'home.benefit1Desc' },
    { icon: Shield, titleKey: 'home.benefit2Title', descKey: 'home.benefit2Desc' },
    { icon: FileCheck, titleKey: 'home.benefit3Title', descKey: 'home.benefit3Desc' },
    { icon: Clock, titleKey: 'home.benefit4Title', descKey: 'home.benefit4Desc' },
    { icon: RefreshCw, titleKey: 'home.benefit5Title', descKey: 'home.benefit5Desc' },
    { icon: Car, titleKey: 'home.benefit6Title', descKey: 'home.benefit6Desc' },
  ];

  return (
    <section className="py-16 md:py-24 bg-white dark:bg-slate-950">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 md:text-3xl text-center">
          {t('home.benefits')}
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400 text-center max-w-2xl mx-auto">
          {t('home.benefitsSubtitle')}
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.titleKey}
              className="flex gap-4 rounded-xl border border-slate-200 dark:border-slate-800 p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800">
                <b.icon className="h-6 w-6 text-slate-700 dark:text-slate-300" aria-hidden />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t(b.titleKey)}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t(b.descKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
