'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { CreditCard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import * as Slider from '@radix-ui/react-slider';
import { useCurrency } from '@/contexts/currency-context';
import { trackEvent } from '@/lib/analytics';

const TASA_ANUAL = 0.129; // 12.9% anual estimado
const PLAZOS = [24, 36, 48, 60];

interface FinancingSimulatorProps {
  vehiclePrice: number;
  vehicleSlug?: string;
}

export function FinancingSimulator({ vehiclePrice, vehicleSlug }: FinancingSimulatorProps) {
  const { formatPrice } = useCurrency();
  const [downPayment, setDownPayment] = useState(Math.round(vehiclePrice * 0.2));
  const [term, setTerm] = useState(48);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  useEffect(() => {
    const financed = vehiclePrice - downPayment;
    const monthlyRate = TASA_ANUAL / 12;
    const payment =
      monthlyRate > 0
        ? (financed * monthlyRate * Math.pow(1 + monthlyRate, term)) /
          (Math.pow(1 + monthlyRate, term) - 1)
        : financed / term;
    setMonthlyPayment(Math.round(payment));
  }, [vehiclePrice, downPayment, term]);

  const downPaymentPercent = Math.round((downPayment / vehiclePrice) * 100);

  return (
    <Card>
      <CardHeader>
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
          <CreditCard className="h-5 w-5" />
          Calcular mi cuota
        </h2>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="down">Entrada (enganche)</Label>
          <div className="mt-1 flex gap-2">
            <Slider.Root
              className="relative flex w-full touch-none select-none items-center"
              value={[Math.min(downPayment, vehiclePrice)]}
              min={0}
              max={vehiclePrice}
              step={500000}
              onValueChange={([v]) => setDownPayment(v)}
            >
              <Slider.Track className="relative h-2 w-full grow rounded-full bg-slate-200">
                <Slider.Range className="absolute h-full rounded-full bg-slate-900" />
              </Slider.Track>
              <Slider.Thumb className="block h-4 w-4 rounded-full bg-slate-900 shadow focus:outline-none focus:ring-2 focus:ring-slate-400" />
            </Slider.Root>
            <span className="w-24 shrink-0 text-sm font-medium text-slate-900 dark:text-slate-100">{downPaymentPercent}%</span>
          </div>
          <Input
            id="down"
            type="number"
            value={downPayment}
            onChange={(e) => setDownPayment(Number(e.target.value) || 0)}
            className="mt-2"
          />
        </div>

        <div>
          <Label>Plazo (meses)</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {PLAZOS.map((p) => (
              <button
                key={p}
                onClick={() => setTerm(p)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  term === p
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg bg-slate-50 p-4">
          <p className="text-sm text-slate-600 dark:text-slate-400">Cuota mensual estimada</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{formatPrice(monthlyPayment)}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Tasa referencial {(TASA_ANUAL * 100).toFixed(1)}% anual. Sujeto a evaluación crediticia.
          </p>
        </div>

        <Button
          className="w-full"
          onClick={() => trackEvent('financing_simulated', { vehicle_id: vehicleSlug, monthly: monthlyPayment })}
          asChild
        >
          <Link href={`/preaprobacion?vehiculo=${vehicleSlug || ''}&cuota=${monthlyPayment}`}>
            Solicitar preaprobación
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
