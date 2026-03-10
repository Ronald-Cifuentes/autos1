import { Card, CardContent } from '@/components/ui/card';

export default function AdminLeadsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Leads</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">Solicitudes de contacto, crédito y trade-in</p>
      <Card className="mt-8">
        <CardContent className="pt-6">
          <p className="text-slate-500 dark:text-slate-400">Conecta Supabase para ver los leads capturados.</p>
        </CardContent>
      </Card>
    </div>
  );
}
