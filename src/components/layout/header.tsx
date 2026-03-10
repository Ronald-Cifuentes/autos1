'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Car, Phone, ShoppingCart, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { LanguageSelector } from '@/components/ui/language-selector';
import { CurrencySelector } from '@/components/ui/currency-selector';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useI18n } from '@/i18n/context';
import { useAuth } from '@/contexts/auth-context';
import { useCart } from '@/contexts/cart-context';

const navLinks = [
  { href: '/vehiculos', labelKey: 'nav.inventory' },
  { href: '/financiacion', labelKey: 'nav.financing' },
  { href: '/trade-in', labelKey: 'nav.tradeIn' },
  { href: '/contacto', labelKey: 'nav.contact' },
];

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '56912345678';
const PHONE_NUMBER = WHATSAPP_NUMBER.replace(/\D/g, '');

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useI18n();
  const { user, isLoading, signOut } = useAuth();
  const { totalItems } = useCart();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80 dark:border-slate-800 dark:bg-slate-900/95">
      <div className="container mx-auto flex h-16 min-h-[44px] items-center justify-between gap-4 px-4">
        <Link href="/" className="flex shrink-0 min-h-[44px] min-w-[44px] items-center gap-2 font-semibold text-slate-900 dark:text-slate-100">
          <Car className="h-8 w-8 shrink-0 text-slate-700 dark:text-slate-300" aria-hidden />
          <span className="whitespace-nowrap">AutoPremium</span>
        </Link>

        <nav className="hidden md:flex items-center gap-6 lg:gap-8 shrink-0" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors min-h-[44px] flex items-center"
            >
              {t(link.labelKey)}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <CurrencySelector />
          <LanguageSelector />
          <Button variant="ghost" size="sm" asChild className="px-2 lg:px-3">
            <a href={`tel:+${PHONE_NUMBER}`} aria-label={t('common.call')}>
              <Phone className="h-4 w-4 shrink-0" />
              <span className="hidden lg:inline">{t('common.call')}</span>
            </a>
          </Button>
          <Button variant="whatsapp" size="sm" asChild className="px-2 lg:px-3">
            <a
              href={`https://wa.me/${PHONE_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('common.whatsapp')}
            >
              {t('common.whatsapp')}
            </a>
          </Button>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/carrito" className="relative">
              <ShoppingCart className="h-4 w-4" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-slate-900 text-[10px] font-medium text-white dark:bg-slate-100 dark:text-slate-900">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>
          </Button>
          {!isLoading && (
            user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="min-w-[100px] max-w-[140px] justify-between">
                    <User className="h-4 w-4 shrink-0" />
                    <span className="truncate">{user.email?.split('@')[0] || t('common.myAccount')}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/cuenta">{t('common.myAccount')}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/cuenta/datos">{t('nav.myData')}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/carrito">{t('nav.cart')}</Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    className="text-red-600 dark:text-red-400 focus:text-red-700 dark:focus:text-red-300"
                    onClick={() => signOut()}
                  >
                    <LogOut className="h-4 w-4" />
                    {t('nav.logout')}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="outline" size="sm" asChild>
                <Link href="/cuenta/login">{t('nav.login')}</Link>
              </Button>
            )
          )}
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <CurrencySelector />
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
          <div className="flex items-center gap-2 py-2">
            <span className="text-sm text-slate-500 dark:text-slate-400">Moneda:</span>
            <CurrencySelector />
          </div>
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
                <a href={`https://wa.me/${PHONE_NUMBER}`} target="_blank" rel="noopener noreferrer">
                  {t('common.whatsapp')}
                </a>
              </Button>
              <Button variant="outline" className="min-h-[44px]" asChild>
                <Link href="/carrito" onClick={() => setMobileOpen(false)}>
                  {t('nav.cart')} {totalItems > 0 && `(${totalItems})`}
                </Link>
              </Button>
              {!isLoading && (
                user ? (
                  <>
                    <Button variant="outline" className="min-h-[44px]" asChild>
                      <Link href="/cuenta" onClick={() => setMobileOpen(false)}>
                        {t('common.myAccount')}
                      </Link>
                    </Button>
                    <Button variant="outline" className="min-h-[44px]" asChild>
                      <Link href="/cuenta/datos" onClick={() => setMobileOpen(false)}>
                        {t('nav.myData')}
                      </Link>
                    </Button>
                    <Button variant="outline" className="min-h-[44px] text-red-600 dark:text-red-400" onClick={() => { signOut(); setMobileOpen(false); }}>
                      {t('nav.logout')}
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" className="min-h-[44px]" asChild>
                    <Link href="/cuenta/login" onClick={() => setMobileOpen(false)}>
                      {t('nav.login')}
                    </Link>
                  </Button>
                )
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
