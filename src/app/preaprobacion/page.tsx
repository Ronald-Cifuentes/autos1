'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CreditPreapprovalForm } from '@/components/credit/credit-preapproval-form';

function PreapprovalContent() {
  const searchParams = useSearchParams();
  const vehicleSlug = searchParams.get('vehiculo') || '';
  const cuota = searchParams.get('cuota') || '';

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <nav className="mb-6 text-sm text-slate-600 dark:text-slate-400">
          <Link href="/financiacion" className="hover:text-slate-900 dark:hover:text-slate-100">
            ← Volver a financiación
          </Link>
        </nav>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Preaprobación de crédito</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Completa tus datos. La solicitud no te compromete y te responderemos en 24-48 horas.
        </p>
        <CreditPreapprovalForm vehicleSlug={vehicleSlug} estimatedMonthly={cuota} />
      </div>
    </div>
  );
}

export default function PreapprovalPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-12">Cargando...</div>}>
      <PreapprovalContent />
    </Suspense>
  );
}
