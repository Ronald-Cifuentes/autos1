export const metadata = {
  title: 'Sobre nosotros',
  description: 'Conoce a AutoPremium, tu concesionario de confianza.',
};

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">Sobre nosotros</h1>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          AutoPremium es un concesionario comprometido con la transparencia y la confianza. Vendemos autos nuevos y usados certificados con inspección rigurosa, garantía y financiación flexible.
        </p>
        <p className="mt-4 text-slate-600 dark:text-slate-400">
          Nuestra misión es que encuentres el auto ideal con un proceso claro, sin sorpresas y con atención humana cuando la necesites.
        </p>
      </div>
    </div>
  );
}
