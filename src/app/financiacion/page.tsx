import { FinancingSimulator } from '@/components/financing/financing-simulator';
import { Card, CardContent } from '@/components/ui/card';
import { CreditCard, Shield, FileCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Financiación',
  description: 'Calcula tu cuota mensual y solicita preaprobación de crédito en minutos.',
};

export default function FinancingPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900">Calculadora de financiación</h1>
        <p className="mt-2 text-slate-600">
          Simula tu cuota mensual y conoce las opciones de financiación disponibles.
        </p>

        <div className="mt-8">
          <FinancingSimulator vehiclePrice={25000000} />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <Card>
            <CardContent className="pt-6">
              <Shield className="h-8 w-8 text-slate-700 mb-3" />
              <h3 className="font-semibold text-slate-900">Proceso transparente</h3>
              <p className="mt-1 text-sm text-slate-600">
                Sin letra chica. Te mostramos todas las condiciones desde el inicio.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <FileCheck className="h-8 w-8 text-slate-700 mb-3" />
              <h3 className="font-semibold text-slate-900">Respuesta rápida</h3>
              <p className="mt-1 text-sm text-slate-600">
                Preaprobación en 24-48 horas hábiles. Sin compromiso.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <CreditCard className="h-8 w-8 text-slate-700 mb-3" />
              <h3 className="font-semibold text-slate-900">Plazos flexibles</h3>
              <p className="mt-1 text-sm text-slate-600">
                Desde 24 hasta 60 meses. Elige lo que mejor se adapte a tu bolsillo.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" asChild>
            <Link href="/preaprobacion">Solicitar preaprobación de crédito</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
