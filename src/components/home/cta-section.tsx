import Link from 'next/link';
import { Car, CreditCard, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';

const actions = [
  {
    href: '/vehiculos',
    icon: Car,
    title: 'Ver inventario',
    description: 'Explora todos nuestros vehículos disponibles',
  },
  {
    href: '/financiacion',
    icon: CreditCard,
    title: 'Calcular mi cuota',
    description: 'Simula tu financiación en segundos',
  },
  {
    href: '/agendar-prueba',
    icon: Calendar,
    title: 'Agendar prueba de manejo',
    description: 'Reserva tu cita sin compromiso',
  },
];

export function CtaSection() {
  return (
    <section className="py-16 md:py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold md:text-3xl text-center">
          ¿Listo para tu próximo auto?
        </h2>
        <p className="mt-2 text-slate-300 text-center max-w-2xl mx-auto">
          Avanza en tu proceso de compra de forma rápida y transparente
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {actions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex flex-col items-center rounded-xl border border-slate-700 bg-slate-800/50 p-8 text-center transition-colors hover:border-slate-600 hover:bg-slate-800"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-700 transition-colors group-hover:bg-slate-600">
                <action.icon className="h-7 w-7" aria-hidden />
              </div>
              <h3 className="mt-4 font-semibold">{action.title}</h3>
              <p className="mt-1 text-sm text-slate-400">{action.description}</p>
              <Button variant="outline" className="mt-4 border-slate-600 text-white hover:bg-slate-700">
                {action.title}
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
