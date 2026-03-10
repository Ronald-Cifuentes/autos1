'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, CreditCard, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/i18n/context';
import { useAuth } from '@/contexts/auth-context';
import { createClient } from '@/lib/supabase/client';

export default function MyDataPage() {
  const { t } = useI18n();
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<{ full_name: string; phone: string } | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<Array<{ brand: string; last4: string }>>([]);

  useEffect(() => {
    if (!user) {
      router.push('/cuenta/login');
      return;
    }
    const loadProfile = async () => {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        setProfile({ full_name: user.user_metadata?.full_name || '', phone: user.user_metadata?.phone || '' });
        return;
      }
      try {
        const supabase = createClient();
        const { data } = await supabase.from('profiles').select('full_name, phone').eq('id', user.id).single();
        if (data) setProfile(data);
        else setProfile({ full_name: user.user_metadata?.full_name || '', phone: user.user_metadata?.phone || '' });
      } catch {
        setProfile({ full_name: user.user_metadata?.full_name || '', phone: user.user_metadata?.phone || '' });
      }
    };
    loadProfile();
    // Payment methods: en producción se obtendrían de Stripe API (Customer Payment Methods)
    // Por ahora mostramos placeholder
    setPaymentMethods([]);
  }, [user, router]);

  if (isLoading || !user) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto animate-pulse">
          <div className="h-6 w-48 bg-slate-200 dark:bg-slate-700 rounded mb-8" />
          <div className="h-64 bg-slate-200 dark:bg-slate-700 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-xl mx-auto">
        <Link
          href="/cuenta"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('account.backToAccount')}
        </Link>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{t('nav.myData')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Tus datos personales. Solo tú puedes ver esta información.
        </p>

        <Card className="mt-8">
          <CardContent className="pt-6 space-y-4">
            <div>
              <Label>{t('common.name')}</Label>
              <Input
                value={profile?.full_name || user.user_metadata?.full_name || ''}
                readOnly
                className="mt-1 bg-slate-50 dark:bg-slate-900"
              />
            </div>
            <div>
              <Label>{t('common.email')}</Label>
              <Input value={user.email || ''} readOnly className="mt-1 bg-slate-50 dark:bg-slate-900" />
            </div>
            <div>
              <Label>{t('common.phone')}</Label>
              <Input value={profile?.phone || user.user_metadata?.phone || ''} readOnly className="mt-1 bg-slate-50 dark:bg-slate-900" />
            </div>
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="h-5 w-5 text-slate-600 dark:text-slate-400" />
              <h2 className="font-semibold text-slate-900 dark:text-slate-100">{t('account.paymentMethods')}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{t('account.paymentMethodsDesc')}</p>
            {paymentMethods.length === 0 ? (
              <div className="rounded-lg border border-dashed border-slate-200 dark:border-slate-700 p-6 text-center">
                <Shield className="h-10 w-10 mx-auto text-slate-300 dark:text-slate-600" />
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">No tienes tarjetas guardadas</p>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  Al realizar tu primera compra podrás guardar tu tarjeta de forma segura con Stripe.
                </p>
              </div>
            ) : (
              <ul className="space-y-2">
                {paymentMethods.map((pm, i) => (
                  <li key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-900">
                    <CreditCard className="h-5 w-5" />
                    <span className="capitalize">{pm.brand}</span>
                    <span>•••• {pm.last4}</span>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
