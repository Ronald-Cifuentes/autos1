import { NextResponse } from 'next/server';
import { createAdminClient } from '@/lib/supabase/admin';

/**
 * GET /api/admin/vehicles/check
 * Verifica si la conexión a Supabase y la tabla vehicles funcionan.
 */
export async function GET() {
  try {
    const supabase = createAdminClient();
    const { data, error } = await supabase
      .from('vehicles')
      .select('id')
      .limit(1);

    if (error) {
      return NextResponse.json({
        ok: false,
        error: error.message,
        hint: 'Ejecuta supabase/setup-vehicles.sql en Supabase SQL Editor. Si ya lo hiciste, pausa y reanuda el proyecto en Supabase Dashboard.',
      }, { status: 500 });
    }

    return NextResponse.json({
      ok: true,
      message: 'Conexión correcta. La tabla vehicles existe.',
      count: data?.length ?? 0,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    return NextResponse.json({
      ok: false,
      error: msg,
      hint: 'Verifica NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY en .env',
    }, { status: 500 });
  }
}
