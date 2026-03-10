import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, FileText, Calendar, CreditCard } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-900">Mi cuenta</h1>
        <p className="mt-2 text-slate-600">
          Inicia sesión para guardar favoritos, ver solicitudes y gestionar tus reservas.
        </p>

        <Card className="mt-8">
          <CardContent className="pt-6">
            <p className="text-slate-600 mb-6">
              El login es opcional. Puedes navegar, buscar y contactar sin cuenta. Inicia sesión solo cuando quieras guardar tu progreso.
            </p>
            <Button asChild>
              <Link href="/cuenta/login">Iniciar sesión</Link>
            </Button>
          </CardContent>
        </Card>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="pt-6">
              <Heart className="h-8 w-8 text-slate-700 mb-3" />
              <h3 className="font-semibold text-slate-900">Favoritos</h3>
              <p className="mt-1 text-sm text-slate-600">Guarda vehículos para verlos después</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <FileText className="h-8 w-8 text-slate-700 mb-3" />
              <h3 className="font-semibold text-slate-900">Solicitudes</h3>
              <p className="mt-1 text-sm text-slate-600">Crédito, trade-in y más</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <Calendar className="h-8 w-8 text-slate-700 mb-3" />
              <h3 className="font-semibold text-slate-900">Pruebas de manejo</h3>
              <p className="mt-1 text-sm text-slate-600">Gestiona tus citas agendadas</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="pt-6">
              <CreditCard className="h-8 w-8 text-slate-700 mb-3" />
              <h3 className="font-semibold text-slate-900">Reservas</h3>
              <p className="mt-1 text-sm text-slate-600">Vehículos que has apartado</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
