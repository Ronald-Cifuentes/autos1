'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/i18n/context';
import { useAuth } from '@/contexts/auth-context';
import { createClient } from '@/lib/supabase/client';
import { ArrowLeft } from 'lucide-react';

type FormData = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const { t, isLoading } = useI18n();
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && user) {
      router.replace('/cuenta');
    }
  }, [user, authLoading, router]);

  const schema = z.object({
    email: z.string().min(1, t('common.emailRequired')).email(t('common.emailInvalid')),
    password: z.string().min(6, t('account.passwordMinLength')),
  });

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit = form.handleSubmit(async (data) => {
    setAuthError(null);

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      setAuthError(t('account.authNotConfigured'));
      return;
    }

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) {
        setAuthError(t('account.invalidCredentials'));
        return;
      }

      router.push('/cuenta');
      router.refresh();
    } catch {
      setAuthError(t('account.authNotConfigured'));
    }
  });

  const isAuthConfigured =
    typeof process.env.NEXT_PUBLIC_SUPABASE_URL === 'string' &&
    process.env.NEXT_PUBLIC_SUPABASE_URL.length > 0 &&
    typeof process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === 'string' &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY.length > 0;

  if (isLoading || authLoading || user) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-md mx-auto animate-pulse">
          <div className="h-5 w-48 bg-slate-200 dark:bg-slate-700 rounded mb-6" />
          <div className="h-9 w-64 bg-slate-200 dark:bg-slate-700 rounded mb-2" />
          <div className="h-5 w-full bg-slate-200 dark:bg-slate-700 rounded mb-8" />
          <div className="h-48 bg-slate-200 dark:bg-slate-700 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-md mx-auto">
        <Link
          href="/cuenta"
          className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          {t('account.backToAccount')}
        </Link>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
          {t('account.loginTitle')}
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {t('account.loginSubtitle')}
        </p>

        <Card className="mt-8">
          <CardContent className="pt-6">
            {!isAuthConfigured ? (
              <div className="space-y-4">
                <p className="text-sm text-amber-600 dark:text-amber-500">
                  {t('account.authNotConfigured')}
                </p>
                <Button variant="outline" asChild>
                  <Link href="/cuenta">{t('account.backToAccount')}</Link>
                </Button>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4">
                {authError && (
                  <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 px-4 py-2 rounded-lg">
                    {authError}
                  </p>
                )}
                <div>
                  <Label htmlFor="email">{t('account.emailLabel')}</Label>
                  <Input
                    id="email"
                    type="email"
                    autoComplete="email"
                    {...form.register('email')}
                    className="mt-1"
                  />
                  {form.formState.errors.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {form.formState.errors.email.message}
                    </p>
                  )}
                </div>
                <div>
                  <Label htmlFor="password">{t('account.passwordLabel')}</Label>
                  <Input
                    id="password"
                    type="password"
                    autoComplete="current-password"
                    {...form.register('password')}
                    className="mt-1"
                  />
                  {form.formState.errors.password && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {form.formState.errors.password.message}
                    </p>
                  )}
                </div>
                <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                  {form.formState.isSubmitting ? '...' : t('account.loginButton')}
                </Button>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
