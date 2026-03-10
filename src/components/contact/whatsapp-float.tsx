'use client';

import { MessageCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '56912345678';

export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) return null;
  const isVehiclePage = pathname?.startsWith('/vehiculos/') && pathname !== '/vehiculos';
  const slug = isVehiclePage ? pathname.split('/').pop() : null;
  const message = slug
    ? `Hola, me interesa el vehículo: ${slug.replace(/-/g, ' ')}`
    : 'Hola, me gustaría recibir más información';

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#25D366] focus:ring-offset-2"
      aria-label="Contactar por WhatsApp"
      onClick={() => trackEvent('whatsapp_clicked', { page: pathname || '/', context: isVehiclePage ? 'vehicle' : 'general' })}
    >
      <MessageCircle className="h-7 w-7" aria-hidden />
    </a>
  );
}
