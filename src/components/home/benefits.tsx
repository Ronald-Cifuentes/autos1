import { Shield, CreditCard, Car, Clock, RefreshCw, FileCheck } from 'lucide-react';

const benefits = [
  {
    icon: CreditCard,
    title: 'Financiación flexible',
    description: 'Plazos hasta 60 meses y tasas competitivas. Precalifica en minutos.',
  },
  {
    icon: Shield,
    title: 'Garantía incluida',
    description: 'Todos nuestros usados certificados incluyen garantía extendida.',
  },
  {
    icon: FileCheck,
    title: 'Inspección certificada',
    description: 'Más de 150 puntos revisados por técnicos especializados.',
  },
  {
    icon: Clock,
    title: 'Entrega inmediata',
    description: 'Muchos vehículos disponibles para entrega el mismo día.',
  },
  {
    icon: RefreshCw,
    title: 'Trade-in sin compromiso',
    description: 'Valora tu auto usado y úsalo como parte de pago.',
  },
  {
    icon: Car,
    title: 'Reserva online',
    description: 'Aparta tu vehículo con una señal reembolsable.',
  },
];

export function Benefits() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl text-center">
          ¿Por qué elegirnos?
        </h2>
        <p className="mt-2 text-slate-600 text-center max-w-2xl mx-auto">
          Transparencia, confianza y un proceso de compra sin fricciones.
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex gap-4 rounded-xl border border-slate-200 p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-slate-100">
                <benefit.icon className="h-6 w-6 text-slate-700" aria-hidden />
              </div>
              <div>
                <h3 className="font-semibold text-slate-900">{benefit.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
