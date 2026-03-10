import { Card, CardContent } from '@/components/ui/card';
import { Car, Users, CreditCard, Calendar } from 'lucide-react';

const stats = [
  { label: 'Vehículos en inventario', value: '8', icon: Car },
  { label: 'Leads este mes', value: '24', icon: Users },
  { label: 'Solicitudes de crédito', value: '12', icon: CreditCard },
  { label: 'Reservas activas', value: '3', icon: Calendar },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">Dashboard</h1>
      <p className="mt-1 text-slate-600 dark:text-slate-400">Resumen de tu concesionario</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{stat.value}</p>
                </div>
                <stat.icon className="h-8 w-8 text-slate-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
