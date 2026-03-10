import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // En producción: persistir en Supabase analytics_events o enviar a GA4
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics]', body);
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
