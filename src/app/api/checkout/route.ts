import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = process.env.STRIPE_SECRET_KEY ? new Stripe(process.env.STRIPE_SECRET_KEY) : null;

export async function POST(request: Request) {
  try {
    const { items } = await request.json();

    if (!stripe) {
      return NextResponse.json(
        { error: 'Stripe no está configurado. Añade STRIPE_SECRET_KEY en .env' },
        { status: 500 }
      );
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: items.map((item: { slug: string; price: number }) => ({
        price_data: {
          currency: 'clp',
          product_data: {
            name: `Vehículo - ${item.slug}`,
            description: 'Compra de vehículo AutoPremium',
          },
          unit_amount: Math.round(item.price),
        },
        quantity: 1,
      })),
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/carrito?success=1`,
      cancel_url: `${process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'}/carrito?canceled=1`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error('Checkout error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Error al crear la sesión de pago' },
      { status: 500 }
    );
  }
}
