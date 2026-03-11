import { NextResponse } from 'next/server';
import {
  buildWompiCheckoutUrl,
  generatePaymentReference,
  toWompiCents,
  isWompiConfigured,
} from '@/lib/wompi';

export async function POST(request: Request) {
  try {
    if (!isWompiConfigured()) {
      return NextResponse.json(
        { error: 'Wompi no está configurado. Añade NEXT_PUBLIC_WOMPI_PUBLIC_KEY y WOMPI_INTEGRITY_SECRET en .env' },
        { status: 500 }
      );
    }

    const { items, totalAmount, userId, customerEmail, customerName } = await request.json();

    if (!items?.length || typeof totalAmount !== 'number' || totalAmount <= 0) {
      return NextResponse.json({ error: 'Carrito vacío o monto inválido' }, { status: 400 });
    }

    const reference = generatePaymentReference('ord');
    const amountInCents = toWompiCents(totalAmount);

    const redirectUrl = buildWompiCheckoutUrl({
      amountInCents,
      reference,
      customerEmail: customerEmail || undefined,
      customerName: customerName || undefined,
      redirectUrl: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/carrito?success=1`,
    });

    return NextResponse.json({ url: redirectUrl, reference });
  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Error al crear la sesión de pago' },
      { status: 500 }
    );
  }
}
