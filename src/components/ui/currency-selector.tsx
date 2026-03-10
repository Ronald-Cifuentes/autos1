'use client';

import { useCurrency } from '@/contexts/currency-context';
import { CURRENCIES, CURRENCY_NAMES } from '@/lib/currency';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './select';
import { DollarSign } from 'lucide-react';

export function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <Select value={currency} onValueChange={(v) => setCurrency(v as typeof currency)}>
      <SelectTrigger className="w-[90px] lg:w-[110px] min-h-[44px] border-0 bg-transparent shadow-none focus:ring-0 dark:text-slate-100" aria-label="Moneda">
        <DollarSign className="h-4 w-4 shrink-0" aria-hidden />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {CURRENCIES.map((c) => (
          <SelectItem key={c} value={c}>
            {c} – {CURRENCY_NAMES[c]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
