'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, FileText, Calendar, CreditCard } from 'lucide-react';
import { useI18n } from '@/i18n/context';

export default function AccountPage() {
  const { t } = useI18n();

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{t('account.title')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {t('account.subtitle')}
        </p>

        <Card className="mt-8">
          <CardContent className="pt-6">
            <p className="text-slate-600 dark:text-slate-400 mb-6">
              {t('account.loginHint')}
            </p>
            <Button asChild>
              <Link href="/cuenta/login">{t('account.login')}</Link>
            </Button>
          </CardContent>
        </Card>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="pt-6">
              <Heart className="h-8 w-8 text-slate-700 dark:text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('account.favorites')}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t('account.favoritesDesc')}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <FileText className="h-8 w-8 text-slate-700 dark:text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('account.requests')}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t('account.requestsDesc')}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Calendar className="h-8 w-8 text-slate-700 dark:text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('account.testDrives')}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t('account.testDrivesDesc')}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <CreditCard className="h-8 w-8 text-slate-700 dark:text-slate-300 mb-3" />
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{t('account.reservations')}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{t('account.reservationsDesc')}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
