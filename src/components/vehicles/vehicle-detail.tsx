'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  Phone,
  MessageCircle,
  Calendar,
  CreditCard,
  Shield,
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import {
  formatPrice,
  formatMileage,
  FUEL_LABELS,
  TRANSMISSION_LABELS,
  DRIVE_LABELS,
  BODY_LABELS,
  CONDITION_LABELS,
} from '@/lib/utils';
import { FinancingSimulator } from '@/components/financing/financing-simulator';
import { VehicleCard } from '@/components/vehicles/vehicle-card';
import type { Vehicle } from '@/types/database';
import { MOCK_VEHICLES } from '@/lib/data/vehicles';
import { trackEvent } from '@/lib/analytics';
import { useI18n } from '@/i18n/context';
import { useCart } from '@/contexts/cart-context';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '56912345678';

interface VehicleDetailProps {
  vehicle: Vehicle;
}

export function VehicleDetail({ vehicle }: VehicleDetailProps) {
  const { t } = useI18n();
  const { addItem } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const images = vehicle.images && vehicle.images.length > 0
    ? vehicle.images
    : [{ id: '1', vehicle_id: vehicle.id, url: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=1200', alt: null, sort_order: 0, is_primary: true }];

  const currentImage = images[currentImageIndex] || images[0];
  const monthlyEstimate = Math.round(vehicle.price / 48);
  const similarVehicles = MOCK_VEHICLES.filter(
    (v) => v.id !== vehicle.id && (v.brand === vehicle.brand || v.body_type === vehicle.body_type)
  ).slice(0, 3);

  const whatsappMessage = `Hola, me interesa el ${vehicle.brand} ${vehicle.model} ${vehicle.year} (${vehicle.slug})`;
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="container mx-auto px-4 py-6">
        <nav className="mb-6 text-sm text-slate-600 dark:text-slate-400">
          <Link href="/vehiculos" className="hover:text-slate-900 dark:hover:text-slate-100">
            ← {t('vehicle.backToInventory')}
          </Link>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            {/* Galería */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-200">
              <Image
                src={currentImage.url}
                alt={currentImage.alt || `${vehicle.brand} ${vehicle.model}`}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 66vw"
                priority
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                <Badge variant="secondary">{CONDITION_LABELS[vehicle.condition]}</Badge>
                {vehicle.is_promotion && <Badge variant="destructive">Oferta</Badge>}
                {vehicle.warranty_months && (
                  <Badge variant="success">{vehicle.warranty_months} meses garantía</Badge>
                )}
                {vehicle.status === 'available' && <Badge variant="outline">Disponible</Badge>}
              </div>
              <Button
                variant="secondary"
                size="icon"
                className="absolute top-4 right-4 rounded-full bg-white/90 dark:bg-slate-900/90"
                onClick={() => {
                  setIsFavorite(!isFavorite);
                  trackEvent('favorite_toggled', { vehicle_id: vehicle.id });
                }}
                aria-label={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              {images.length > 1 && (
                <>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90"
                    onClick={() => setCurrentImageIndex((i) => (i === 0 ? images.length - 1 : i - 1))}
                    aria-label="Imagen anterior"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="secondary"
                    size="icon"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90"
                    onClick={() => setCurrentImageIndex((i) => (i === images.length - 1 ? 0 : i + 1))}
                    aria-label="Siguiente imagen"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </Button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-2">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setCurrentImageIndex(i)}
                    className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
                      i === currentImageIndex ? 'border-slate-900' : 'border-transparent'
                    }`}
                  >
                    <Image src={img.url} alt="" fill className="object-cover" sizes="96px" />
                  </button>
                ))}
              </div>
            )}

            {/* Info técnica */}
            <Card>
              <CardHeader>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{t('vehicle.specs')}</h2>
              </CardHeader>
              <CardContent>
                <dl className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm text-slate-500 dark:text-slate-400">Marca / Modelo</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100">{vehicle.brand} {vehicle.model} {vehicle.version}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500 dark:text-slate-400">Año</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100">{vehicle.year}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500 dark:text-slate-400">Kilometraje</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100">{vehicle.mileage != null ? formatMileage(vehicle.mileage) : '0 km'}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500 dark:text-slate-400">Combustible</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100">{FUEL_LABELS[vehicle.fuel]}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-slate-500 dark:text-slate-400">Transmisión</dt>
                    <dd className="font-medium text-slate-900 dark:text-slate-100">{TRANSMISSION_LABELS[vehicle.transmission]}</dd>
                  </div>
                  {vehicle.drive && (
                    <div>
                      <dt className="text-sm text-slate-500 dark:text-slate-400">Tracción</dt>
                      <dd className="font-medium text-slate-900 dark:text-slate-100">{DRIVE_LABELS[vehicle.drive]}</dd>
                    </div>
                  )}
                  {vehicle.body_type && (
                    <div>
                      <dt className="text-sm text-slate-500 dark:text-slate-400">Carrocería</dt>
                      <dd className="font-medium text-slate-900 dark:text-slate-100">{BODY_LABELS[vehicle.body_type]}</dd>
                    </div>
                  )}
                  {vehicle.engine_displacement && (
                    <div>
                      <dt className="text-sm text-slate-500 dark:text-slate-400">Cilindrada</dt>
                      <dd className="font-medium text-slate-900 dark:text-slate-100">{vehicle.engine_displacement} cc</dd>
                    </div>
                  )}
                  {vehicle.power_hp && (
                    <div>
                      <dt className="text-sm text-slate-500 dark:text-slate-400">Potencia</dt>
                      <dd className="font-medium text-slate-900 dark:text-slate-100">{vehicle.power_hp} HP</dd>
                    </div>
                  )}
                  {vehicle.color && (
                    <div>
                      <dt className="text-sm text-slate-500 dark:text-slate-400">Color</dt>
                      <dd className="font-medium text-slate-900 dark:text-slate-100">{vehicle.color}</dd>
                    </div>
                  )}
                </dl>
              </CardContent>
            </Card>

            {vehicle.description && (
              <Card>
                <CardHeader>
                  <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{t('vehicle.description')}</h2>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600 dark:text-slate-400 whitespace-pre-line">{vehicle.description}</p>
                </CardContent>
              </Card>
            )}

            {similarVehicles.length > 0 && (
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-4">{t('vehicle.similar')}</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {similarVehicles.map((v) => (
                    <VehicleCard key={v.id} vehicle={v} />
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {/* Precio y CTAs */}
            <Card className="sticky top-24">
              <CardContent className="p-6">
                <h1 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {vehicle.brand} {vehicle.model} {vehicle.version && ` ${vehicle.version}`}
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1">{vehicle.year}</p>
                <div className="mt-4">
                  <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">{formatPrice(vehicle.price)}</span>
                  {vehicle.original_price && (
                    <span className="ml-2 text-sm text-slate-500 dark:text-slate-400 line-through">
                      {formatPrice(vehicle.original_price)}
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                  Cuota estimada desde {formatPrice(monthlyEstimate)}/mes
                </p>

                <div className="mt-6 space-y-3">
                  <Button variant="whatsapp" className="w-full" asChild>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackEvent('whatsapp_clicked', { vehicle_id: vehicle.id })}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Hablar por WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <a href="tel:+56912345678" onClick={() => trackEvent('call_clicked', { vehicle_id: vehicle.id })}>
                      <Phone className="h-4 w-4" />
                      Llamar ahora
                    </a>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/agendar-prueba?vehiculo=${vehicle.slug}`}>
                      <Calendar className="h-4 w-4" />
                      Agendar prueba de manejo
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full" asChild>
                    <Link href={`/preaprobacion?vehiculo=${vehicle.slug}`}>
                      <CreditCard className="h-4 w-4" />
                      Solicitar preaprobación
                    </Link>
                  </Button>
                  <Button className="w-full" onClick={() => { addItem(vehicle); trackEvent('cart_added', { vehicle_id: vehicle.id }); }}>
                    <ShoppingCart className="h-4 w-4" />
                    {t('catalog.addToCart')}
                  </Button>
                  <Button className="w-full" asChild>
                    <Link href={`/reservar/${vehicle.slug}`}>
                      <Shield className="h-4 w-4" />
                      Reservar este vehículo
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Simulador financiero */}
            <FinancingSimulator vehiclePrice={vehicle.price} vehicleSlug={vehicle.slug} />
          </div>
        </div>

        {/* Sticky CTAs móvil */}
        <div className="fixed bottom-0 left-0 right-0 z-40 flex gap-2 p-4 bg-white border-t border-slate-200 lg:hidden">
          <Button variant="whatsapp" className="flex-1" asChild>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
          </Button>
          <Button className="flex-1" asChild>
            <Link href={`/reservar/${vehicle.slug}`}>Reservar</Link>
          </Button>
        </div>
        <div className="h-20 lg:hidden" aria-hidden />
      </div>
    </div>
  );
}
