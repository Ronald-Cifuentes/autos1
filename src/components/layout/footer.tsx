'use client';

import Link from 'next/link';
import { Car, Phone, MapPin } from 'lucide-react';
import { useI18n } from '@/i18n/context';

export function Footer() {
  const { t } = useI18n();
  const footerLinks = {
    inventario: [
      { href: '/vehiculos?condicion=new', labelKey: 'footer.newCars' },
      { href: '/vehiculos?condicion=used_certified', labelKey: 'footer.certified' },
      { href: '/vehiculos?body=suv', labelKey: 'footer.suvs' },
      { href: '/vehiculos?body=pickup', labelKey: 'footer.pickups' },
    ],
    servicios: [
      { href: '/financiacion', labelKey: 'nav.financing' },
      { href: '/trade-in', labelKey: 'nav.tradeIn' },
      { href: '/reserva', labelKey: 'footer.onlineReservation' },
    ],
    empresa: [
      { href: '/contacto', labelKey: 'nav.contact' },
      { href: '/sobre-nosotros', labelKey: 'footer.about' },
      { href: '/aviso-legal', labelKey: 'footer.legal' },
      { href: '/privacidad', labelKey: 'footer.privacy' },
    ],
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900 dark:text-slate-100 mb-4">
              <Car className="h-8 w-8 text-slate-700 dark:text-slate-300" aria-hidden />
              AutoPremium
            </Link>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 max-w-sm">
              {t('footer.description')}
            </p>
            <div className="space-y-2 text-sm">
              <a href="tel:+56912345678" className="flex items-center gap-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                <Phone className="h-4 w-4" aria-hidden />
                +56 9 1234 5678
              </a>
              <div className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" aria-hidden />
                <span>{t('contact.address')}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">{t('footer.inventory')}</h3>
            <ul className="space-y-2">
              {footerLinks.inventario.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">{t('footer.services')}</h3>
            <ul className="space-y-2">
              {footerLinks.servicios.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">{t('footer.company')}</h3>
            <ul className="space-y-2">
              {footerLinks.empresa.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
          <p>{t('footer.copyright', { year: String(new Date().getFullYear()) })}</p>
        </div>
      </div>
    </footer>
  );
}
