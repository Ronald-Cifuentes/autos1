import { NextResponse } from 'next/server';
import { createHash } from 'crypto';

interface WompiEvent {
  event: string;
  data: {
    transaction?: {
      id: string;
      reference: string;
      amount_in_cents: number;
      status: string;
      customer_email?: string;
    };
  };
  sent_at: string;
  signature?: {
    checksum: string;
    properties: string[];
    timestamp: number;
  };
}

function verifyWompiEventChecksum(
  event: WompiEvent,
  eventsSecret: string
): boolean {
  const checksum = event.signature?.checksum ?? (event as unknown as { 'x-event-checksum'?: string })['x-event-checksum'];
  if (!checksum || !event.signature) return false;

  const props = event.signature.properties || [];
  const values = props.map((path) => {
    const parts = path.split('.');
    let val: unknown = event.data;
    for (const p of parts) val = (val as Record<string, unknown>)?.[p];
    return String(val ?? '');
  });
  const concatenated = values.join('') + String(event.signature.timestamp) + eventsSecret;
  const calculated = createHash('sha256').update(concatenated).digest('hex').toUpperCase();
  return calculated === checksum.toUpperCase();
}

export async function POST(request: Request) {
  try {
    const eventsSecret = process.env.WOMPI_EVENTS_SECRET;
    if (!eventsSecret) {
      console.warn('Wompi webhook: WOMPI_EVENTS_SECRET no configurado');
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const body = (await request.json()) as WompiEvent;
    const checksumHeader = request.headers.get('x-event-checksum');
    if (checksumHeader && body.signature) {
      body.signature = { ...body.signature, checksum: body.signature.checksum || checksumHeader };
    }

    if (body.event === 'transaction.updated' && body.data?.transaction) {
      const tx = body.data.transaction;
      if (eventsSecret && body.signature && !verifyWompiEventChecksum(body, eventsSecret)) {
        console.error('Wompi webhook: checksum inválido');
        return NextResponse.json({ error: 'Invalid checksum' }, { status: 400 });
      }

      if (['APPROVED', 'DECLINED', 'VOIDED', 'ERROR'].includes(tx.status)) {
        // Aquí puedes actualizar reservas, órdenes, etc. en Supabase
        // Ej: buscar por tx.reference y actualizar estado
        console.log(`Wompi transaction ${tx.id} (ref: ${tx.reference}): ${tx.status}`);
      }
    }

    return NextResponse.json({ received: true }, { status: 200 });
  } catch (err) {
    console.error('Wompi webhook error:', err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 500 });
  }
}
