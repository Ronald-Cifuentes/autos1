import { Card, CardContent } from '@/components/ui/card';

export default function AdminReservationsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900">Reservas</h1>
      <p className="mt-1 text-slate-600">Reservas activas y expiradas</p>
      <Card className="mt-8">
        <CardContent className="pt-6">
          <p className="text-slate-500">Conecta Supabase y Stripe para gestionar reservas.</p>
        </CardContent>
      </Card>
    </div>
  );
}
