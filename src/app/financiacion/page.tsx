'use client';

import { FinancingSimulator } from '@/components/financing/financing-simulator';
import { Card, CardContent } from '@/components/ui/card';
import { CreditCard, Shield, FileCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n/context';

export default function FinancingPage() {
  const { t } = useI18n();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{t('financing.title')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {t('financing.subtitle')}
        </p>

        <div className="mt-8">
          <FinancingSimulator vehiclePrice={25000000} />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <Shield className="h-8 w-8 text-slate-700 dark:text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('financing.transparent')}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t('financing.transparentDesc')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <FileCheck className="h-8 w-8 text-slate-700 dark:text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('financing.fastResponse')}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t('financing.fastResponseDesc')}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <CreditCard className="h-8 w-8 text-slate-700 dark:text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('financing.flexibleTerms')}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                {t('financing.flexibleTermsDesc')}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <Link href="/preaprobacion">{t('financing.requestPreapproval')}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
