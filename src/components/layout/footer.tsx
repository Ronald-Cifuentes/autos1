import Link from 'next/link';
import { Car, Phone, MapPin } from 'lucide-react';

const footerLinks = {
  inventario: [
    { href: '/vehiculos?condicion=new', label: 'Autos nuevos' },
    { href: '/vehiculos?condicion=used_certified', label: 'Usados certificados' },
    { href: '/vehiculos?body=suv', label: 'SUVs' },
    { href: '/vehiculos?body=pickup', label: 'Pickups' },
  ],
  servicios: [
    { href: '/financiacion', label: 'Financiación' },
    { href: '/trade-in', label: 'Valorar mi usado' },
    { href: '/reserva', label: 'Reserva online' },
  ],
  empresa: [
    { href: '/contacto', label: 'Contacto' },
    { href: '/sobre-nosotros', label: 'Sobre nosotros' },
    { href: '/aviso-legal', label: 'Aviso legal' },
    { href: '/privacidad', label: 'Privacidad' },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900 mb-4">
              <Car className="h-8 w-8 text-slate-700" aria-hidden />
              AutoPremium
            </Link>
            <p className="text-sm text-slate-600 mb-4 max-w-sm">
              Tu concesionario de confianza. Autos nuevos y usados certificados con financiación flexible, garantía y atención personalizada.
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+56912345678" className="flex items-center gap-2 text-slate-600 hover:text-slate-900">
                <Phone className="h-4 w-4" aria-hidden />
                +56 9 1234 5678
              </a>
              <div className="flex items-start gap-2 text-slate-600">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
                <span>Av. Principal 1234, Ciudad</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Inventario</h3>
            <ul className="space-y-2">
              {footerLinks.inventario.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Servicios</h3>
            <ul className="space-y-2">
              {footerLinks.servicios.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-4">Empresa</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-900">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} AutoPremium. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
