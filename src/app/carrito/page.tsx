'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense, useEffect } from 'react';
import Image from 'next/image';
import { ShoppingCart, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/i18n/context';
import { useAuth } from '@/contexts/auth-context';
import { useCart } from '@/contexts/cart-context';
import { useCurrency } from '@/contexts/currency-context';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '56912345678';

function CartContent() {
  const { t } = useI18n();
  const { formatPrice } = useCurrency();
  const { user } = useAuth();
  const { items, removeItem, totalAmount, totalItems, clearCart } = useCart();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (searchParams.get('success') === '1') {
      clearCart();
      router.replace('/carrito');
    }
  }, [searchParams, clearCart, router]);

  const buildWhatsAppOrderMessage = () => {
    const lines = ['*Orden de compra - AutoPremium*', '', 'Vehículos seleccionados:', ''];
    items.forEach((item, i) => {
      const v = item.vehicle;
      lines.push(`${i + 1}. ${v.brand} ${v.model} ${v.version || ''} ${v.year} - ${formatPrice(v.price)}`);
    });
    lines.push('', `*Total: ${formatPrice(totalAmount)}*`);
    return encodeURIComponent(lines.join('\n'));
  };

  const handleCreateOrder = () => {
    const msg = buildWhatsAppOrderMessage();
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    clearCart();
    router.push('/vehiculos');
  };

  const handleCheckout = () => {
    // TODO: Integrar con Stripe - crear PaymentIntent, redirigir a checkout
    router.push('/checkout');
  };

  if (totalItems === 0) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto text-center">
          <ShoppingCart className="h-16 w-16 mx-auto text-slate-300 dark:text-slate-600" />
          <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-4">{t('cart.title')}</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{t('cart.empty')}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t('cart.emptyHint')}</p>
          <Button className="mt-8" asChild>
            <Link href="/vehiculos">{t('common.viewInventory')}</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">{t('cart.title')}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {totalItems} {totalItems === 1 ? 'vehículo' : 'vehículos'} seleccionado{totalItems > 1 ? 's' : ''}
        </p>

        <div className="mt-8 space-y-4">
          {items.map((item) => {
            const v = item.vehicle;
            const img = v.images?.find((i) => i.is_primary) || v.images?.[0];
            const imgUrl = img?.url || 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=400';
            return (
              <Card key={v.id}>
                <CardContent className="p-4 flex gap-4">
                  <div className="relative w-24 h-20 shrink-0 rounded-lg overflow-hidden bg-slate-100">
                    <Image src={imgUrl} alt={`${v.brand} ${v.model}`} fill className="object-cover" sizes="96px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/vehiculos/${v.slug}`} className="font-semibold text-slate-900 dark:text-slate-100 hover:underline">
                      {v.brand} {v.model} {v.version && ` ${v.version}`} {v.year}
                    </Link>
                    <p className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-1">{formatPrice(v.price)}</p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeItem(v.id)} aria-label={t('cart.remove')}>
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-8">
          <CardContent className="p-6">
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">{t('cart.total')}</span>
              <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">{formatPrice(totalAmount)}</span>
            </div>
            {user ? (
              <div className="space-y-3">
                <Button size="lg" className="w-full" onClick={handleCheckout}>
                  {t('cart.checkout')}
                </Button>
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                  Pagarás con Stripe usando tus medios de pago guardados o una tarjeta nueva.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <Button size="lg" variant="whatsapp" className="w-full" onClick={handleCreateOrder}>
                  {t('cart.createOrder')}
                </Button>
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                  {t('cart.createOrderHint')}
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-400 text-center">
                  <Link href="/cuenta/login" className="underline hover:no-underline">
                    {t('nav.login')}
                  </Link>
                  {' '}para pagar directamente con tarjeta.
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button variant="outline" asChild>
            <Link href="/vehiculos">{t('common.viewInventory')}</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

export default function CartPage() {
  return (
    <Suspense fallback={
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-xl mx-auto animate-pulse">
          <div className="h-8 w-48 bg-slate-200 dark:bg-slate-700 rounded" />
          <div className="h-64 mt-8 bg-slate-200 dark:bg-slate-700 rounded" />
        </div>
      </div>
    }>
      <CartContent />
    </Suspense>
  );
}
