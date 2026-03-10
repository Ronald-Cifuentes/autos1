import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'María González',
    rating: 5,
    text: 'Compré mi Corolla aquí y el proceso fue impecable. Transparencia total en precios y financiación. Muy recomendable.',
    verified: true,
  },
  {
    name: 'Carlos López',
    rating: 5,
    text: 'La inspección certificada me dio tranquilidad. El auto está como nuevo y la atención fue excelente.',
    verified: true,
  },
  {
    name: 'Ana Martínez',
    rating: 5,
    text: 'Desde la reserva online hasta la entrega, todo perfecto. El equipo respondió todas mis dudas por WhatsApp.',
    verified: true,
  },
];

export function Testimonials() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-slate-900 md:text-3xl text-center">
          Lo que dicen nuestros clientes
        </h2>
        <p className="mt-2 text-slate-600 text-center max-w-2xl mx-auto">
          Miles de clientes satisfechos confían en nosotros
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <blockquote
              key={t.name}
              className="relative rounded-xl border border-slate-200 bg-slate-50 p-6"
            >
              <Quote className="absolute right-4 top-4 h-8 w-8 text-slate-200" aria-hidden />
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" aria-hidden />
                ))}
              </div>
              <p className="text-slate-700">&ldquo;{t.text}&rdquo;</p>
              <footer className="mt-4 flex items-center gap-2">
                <cite className="font-medium not-italic text-slate-900">{t.name}</cite>
                {t.verified && (
                  <span className="rounded bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                    Verificado
                  </span>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
