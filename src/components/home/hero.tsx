'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MOCK_BRANDS } from '@/lib/data/vehicles';
import { trackEvent } from '@/lib/analytics';

const PRICE_RANGES = [
  { value: '0-15000000', label: 'Hasta $15.000.000' },
  { value: '15000000-25000000', label: '$15M - $25M' },
  { value: '25000000-35000000', label: '$25M - $35M' },
  { value: '35000000-50000000', label: '$35M - $50M' },
  { value: '50000000-999999999', label: 'Más de $50M' },
];

export function Hero() {
  const router = useRouter();
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [priceRange, setPriceRange] = useState('');
  const [monthlyBudget, setMonthlyBudget] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (brand) params.set('marca', brand);
    if (model) params.set('modelo', model);
    if (priceRange) {
      const [min, max] = priceRange.split('-').map(Number);
      params.set('precio_min', String(min));
      params.set('precio_max', String(max));
    }
    if (monthlyBudget) params.set('cuota_max', monthlyBudget);
    trackEvent('filter_used', { source: 'hero_search' });
    router.push(`/vehiculos?${params.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-slate-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920')] bg-cover bg-center opacity-20" />
      <div className="container relative mx-auto px-4 py-16 md:py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Encuentra tu próximo auto con confianza
          </h1>
          <p className="mt-4 text-lg text-slate-300 md:text-xl">
            Autos nuevos y usados certificados. Precio transparente, financiación flexible y garantía. Sin sorpresas.
          </p>
        </div>

        <form onSubmit={handleSearch} className="mt-10 rounded-xl bg-white p-4 shadow-xl md:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="brand" className="mb-1 block text-sm font-medium text-slate-700">
                Marca
              </label>
              <Select value={brand} onValueChange={setBrand}>
                <SelectTrigger id="brand">
                  <SelectValue placeholder="Todas las marcas" />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_BRANDS.map((b) => (
                    <SelectItem key={b} value={b}>
                      {b}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="model" className="mb-1 block text-sm font-medium text-slate-700">
                Modelo
              </label>
              <Input
                id="model"
                placeholder="Ej: Corolla, CR-V"
                value={model}
                onChange={(e) => setModel(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="price" className="mb-1 block text-sm font-medium text-slate-700">
                Rango de precio
              </label>
              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger id="price">
                  <SelectValue placeholder="Cualquier precio" />
                </SelectTrigger>
                <SelectContent>
                  {PRICE_RANGES.map((r) => (
                    <SelectItem key={r.value} value={r.value}>
                      {r.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <label htmlFor="monthly" className="mb-1 block text-sm font-medium text-slate-700">
                Cuota mensual máx.
              </label>
              <Input
                id="monthly"
                type="number"
                placeholder="Ej: 500000"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(e.target.value)}
              />
            </div>
          </div>
          <Button type="submit" size="lg" className="mt-4 w-full md:w-auto">
            <Search className="h-4 w-4" aria-hidden />
            Buscar vehículos
          </Button>
        </form>
      </div>
    </section>
  );
}
