'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/contexts/auth-context';
import { useCart } from '@/contexts/cart-context';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCurrency } from '@/contexts/currency-context';

export default function CheckoutPage() {
  const { formatPrice } = useCurrency();
  const { user } = useAuth();
  const { items, totalAmount, totalItems } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push('/cuenta/login');
      return;
    }
    if (totalItems === 0) {
      router.push('/carrito');
    }
  }, [user, totalItems, router]);

  const handlePay = async () => {
    setIsProcessing(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ vehicleId: i.vehicle.id, slug: i.vehicle.slug, price: i.vehicle.price })),
          totalAmount,
          userId: user?.id,
          customerEmail: user?.email,
          customerName: user?.user_metadata?.full_name,
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Error al crear el pago');
      }
    } catch (err) {
      console.error(err);
      alert('Error al procesar el pago. Configura Wompi en .env o usa "Crear orden de compra" en el carrito.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (!user || totalItems === 0) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Finalizar compra</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Pagarás de forma segura con Wompi
        </p>

        <Card className="mt-8">
          <CardContent className="pt-6">
            <div className="space-y-2 mb-6">
              {items.map((item) => (
                <div key={item.vehicle.id} className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">
                    {item.vehicle.brand} {item.vehicle.model} {item.vehicle.year}
                  </span>
                  <span className="font-medium">{formatPrice(item.vehicle.price)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-lg font-bold border-t pt-4">
              <span>Total</span>
              <span>{formatPrice(totalAmount)}</span>
            </div>
            <Button
              size="lg"
              className="w-full mt-6"
              onClick={handlePay}
              disabled={isProcessing}
            >
              {isProcessing ? 'Procesando...' : 'Pagar con Wompi'}
            </Button>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400 text-center">
              Serás redirigido a Wompi para completar el pago de forma segura.
            </p>
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          <Button variant="outline" asChild>
            <Link href="/carrito">Volver al carrito</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
