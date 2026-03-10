'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Car, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/vehiculos', label: 'Inventario' },
  { href: '/financiacion', label: 'Financiación' },
  { href: '/trade-in', label: 'Valorar mi usado' },
  { href: '/contacto', label: 'Contacto' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <Car className="h-8 w-8 text-slate-700" aria-hidden />
          <span>AutoPremium</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild>
            <a href="tel:+56912345678" aria-label="Llamar">
              <Phone className="h-4 w-4" />
              Llamar
            </a>
          </Button>
          <Button variant="whatsapp" size="sm" asChild>
            <a
              href="https://wa.me/56912345678"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
            >
              WhatsApp
            </a>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/cuenta">Mi cuenta</Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-expanded={mobileOpen}
          aria-label="Menú"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4">
          <nav className="flex flex-col gap-2" aria-label="Menú móvil">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-3 text-base font-medium text-slate-700"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-4 border-t border-slate-200">
              <Button variant="whatsapp" className="w-full" asChild>
                <a href="https://wa.me/56912345678" target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/cuenta" onClick={() => setMobileOpen(false)}>
                  Mi cuenta
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
