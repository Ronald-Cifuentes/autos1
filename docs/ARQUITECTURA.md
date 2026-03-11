# Arquitectura del proyecto AutoPremium

## Visión general

Plataforma web full-stack para concesionario de autos, construida con Next.js 16 App Router, TypeScript, Tailwind CSS y Supabase.

## Principios de diseño

- **Mobile first**: Diseño pensado primero para móvil, luego escalado a desktop
- **Login opcional**: El usuario puede navegar, buscar, simular y contactar sin cuenta
- **Guest-first**: Los flujos críticos no requieren autenticación
- **Conversión**: Cada CTA tiene propósito comercial claro

## Capas de la aplicación

### 1. Presentación (Frontend)

- **Next.js App Router**: Rutas en `src/app/`
- **Componentes**: Reutilizables en `src/components/`
- **Estilos**: Tailwind CSS con variables CSS
- **Estado**: React state local, sin Redux; favoritos en localStorage

### 2. Lógica de negocio

- **Server Components**: Páginas que obtienen datos directamente
- **Client Components**: Formularios, interactividad, `'use client'`
- **Server Actions**: (Preparado para) mutaciones desde el servidor

### 3. Datos

- **Supabase**: PostgreSQL, Auth, Storage
- **Mock data**: `src/lib/data/vehicles.ts` para desarrollo sin backend
- **Tipos**: `src/types/database.ts`

### 4. Servicios externos

- **Wompi**: Pagos (tarjeta, PSE, Nequi) para carrito y reservas
- **WhatsApp**: Enlaces contextuales con mensaje predefinido

## Flujos principales

### Descubrimiento → Conversión

1. Home → Buscador → Catálogo (filtros)
2. Catálogo → Ficha de vehículo
3. Ficha → WhatsApp / Llamar / Agendar prueba / Reservar / Preaprobación

### Financiación

1. Simulador (en ficha o página dedicada)
2. Preaprobación por pasos (3 pasos)
3. Envío y confirmación

### Trade-in

1. Formulario de datos del vehículo
2. Datos de contacto
3. Envío → Asesor contacta

### Reserva

1. Selección de vehículo
2. Formulario + condiciones
3. Pago de señal (Wompi)
4. Confirmación

## Seguridad

- Validación con Zod en formularios
- Sanitización de inputs
- RLS en Supabase para datos sensibles
- Variables de entorno para secretos

## Rendimiento

- Imágenes con Next/Image (lazy, formatos modernos)
- Componentes estáticos cuando es posible
- Suspense para useSearchParams
- Código splitting automático por ruta
