'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Car, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LanguageSelector } from '@/components/ui/language-selector';
import { useI18n } from '@/i18n/context';

const navLinks = [
  { href: '/vehiculos', labelKey: 'nav.inventory' },
  { href: '/financiacion', labelKey: 'nav.financing' },
  { href: '/trade-in', labelKey: 'nav.tradeIn' },
  { href: '/contacto', labelKey: 'nav.contact' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:border-slate-800 dark:bg-slate-900/95">
      <div className="container mx-auto flex h-16 min-h-[44px] items-center justify-between px-4">
        <Link href="/" className="flex min-h-[44px] min-w-[44px] items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
          <Car className="h-8 w-8 text-slate-700 dark:text-slate-300" aria-hidden />
          <span>AutoPremium</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors min-h-[44px] flex items-center"
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <LanguageSelector />
          <Button variant="ghost" size="sm" asChild>
            <a href="tel:+56912345678" aria-label={t('common.call')}>
              <Phone className="h-4 w-4" />
              {t('common.call')}
            </a>
          </Button>
          <Button variant="whatsapp" size="sm" asChild>
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('common.whatsapp')}
            >
              {t('common.whatsapp')}
            </a>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/cuenta">{t('common.myAccount')}</Link>
          </Button>
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <LanguageSelector />
          <Button
            variant="ghost"
            size="icon"
            className="min-h-[44px] min-w-[44px]"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-label="Menú"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-4">
          <nav className="flex flex-col gap-2" aria-label="Menú móvil">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-base font-medium text-slate-700 dark:text-slate-300 min-h-[44px] flex items-center"
                onClick={() => setMobileOpen(false)}
              >
                {t(link.labelKey)}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button variant="whatsapp" className="w-full min-h-[44px]" asChild>
                <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer">
                  {t('common.whatsapp')}
                </a>
              </Button>
              <Button variant="outline" className="min-h-[44px]" asChild>
                <Link href="/cuenta" onClick={() => setMobileOpen(false)}>
                  {t('common.myAccount')}
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
