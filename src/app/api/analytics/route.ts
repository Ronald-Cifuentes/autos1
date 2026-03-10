import { NextRequest, NextResponse } from 'next/server';
import { rateLimit, getClientIp } from '@/lib/security/rate-limit';
import { sanitizeForDisplay } from '@/lib/security/sanitize';

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const { allowed, remaining } = rateLimit(ip);

  if (!allowed) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  try {
    const body = await request.json();
    const sanitized = {
      event: sanitizeForDisplay(body?.event),
      data: typeof body?.data === 'object' ? body.data : {},
      timestamp: body?.timestamp,
    };
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics]', sanitized);
    }
    const res = NextResponse.json({ ok: true });
    res.headers.set('X-RateLimit-Remaining', String(remaining));
    return res;
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
