# AutoPremium - Plataforma Web para Concesionario

Plataforma web completa para concesionario de autos, orientada a conversión, confianza y experiencia de usuario. Mobile first, login opcional, precio transparente.

## Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Supabase** (auth, database, storage)
- **Wompi** (pagos - Colombia: tarjeta, PSE, Nequi)
- **React Hook Form + Zod**
- **Radix UI**

## Requisitos

- Node.js 18+
- npm o pnpm

## Instalación

```bash
npm install
cp .env.example .env.local
```

Configura las variables en `.env.local`:

- `NEXT_PUBLIC_SUPABASE_URL` - URL del proyecto Supabase
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Clave anónima de Supabase
- `NEXT_PUBLIC_WOMPI_PUBLIC_KEY` - Clave pública de Wompi (pub_test_ o pub_prod_)
- `WOMPI_INTEGRITY_SECRET` - Secreto de integridad para firmar transacciones
- `NEXT_PUBLIC_WHATSAPP_NUMBER` - Número de WhatsApp (ej: 573049171039)

## Base de datos

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ejecuta las migraciones: `supabase link --project-ref <tu-ref>` y `supabase db push`
3. Ver `SUPABASE_SETUP.md` para más detalles

## Configurar autenticación (login)

Para que el login funcione, necesitas configurar Supabase:

1. Crea un proyecto en [Supabase](https://supabase.com)
2. Ve a **Project Settings** → **API** y copia:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** (clave pública) → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Crea el archivo `.env.local` en la raíz del proyecto:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
   ```
4. Reinicia el servidor de desarrollo (`npm run dev`)
5. Crea un usuario en **Authentication** → **Users** → **Add user** (email + contraseña)

Sin estas variables, la página de login mostrará un mensaje indicando que la autenticación no está configurada.

## Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

## Producción

```bash
npm run build
npm start
```

## Estructura del proyecto

```
src/
├── app/                    # Rutas App Router
│   ├── page.tsx           # Home
│   ├── vehiculos/         # Catálogo y ficha
│   ├── financiacion/      # Simulador
│   ├── preaprobacion/     # Flujo crédito
│   ├── trade-in/          # Valoración usado
│   ├── agendar-prueba/    # Prueba de manejo
│   ├── reservar/          # Reserva con señal
│   ├── contacto/
│   ├── cuenta/            # Dashboard usuario
│   ├── admin/             # Panel administrativo
│   └── api/
├── components/
│   ├── ui/                # Componentes base
│   ├── layout/            # Header, Footer
│   ├── vehicles/          # VehicleCard, VehicleDetail
│   ├── financing/         # FinancingSimulator
│   ├── credit/            # CreditPreapprovalForm
│   └── contact/           # WhatsAppFloat
├── lib/
│   ├── supabase/          # Cliente Supabase
│   ├── data/              # Datos mock
│   ├── utils.ts
│   └── analytics.ts
└── types/
```

## Requisitos innegociables

- **Mobile First**: Breakpoints min-width, touch targets 44px, navegación móvil
- **Seguridad**: Headers (CSP, HSTS), sanitización, rate limiting
- **Light/Dark mode**: next-themes, toggle en header
- **Language selector**: i18n con Español/English, persistencia en cookie

## Funcionalidades

- **Home**: Hero, buscador, beneficios, destacados, testimonios, CTAs
- **Catálogo**: Filtros avanzados, grid/lista, favoritos (local)
- **Ficha de vehículo**: Galería, especificaciones, simulador financiero, CTAs
- **Financiación**: Calculadora dinámica, preaprobación por pasos
- **Trade-in**: Formulario de valoración de usado
- **Prueba de manejo**: Agenda por sede, fecha y hora
- **Reserva**: Señal reembolsable (Wompi en producción)
- **WhatsApp**: Botón flotante contextual
- **Admin**: Dashboard, inventario, leads, reservas

## Modo desarrollo sin Supabase

El proyecto incluye datos mock en `src/lib/data/vehicles.ts`. Puedes ejecutarlo sin configurar Supabase; los formularios simulan el envío.

## Integración Wompi

Para pagos reales (carrito, reservas):

1. Regístrate en [Wompi](https://comercios.wompi.co/) y obtén tus llaves
2. Añade en `.env`: `NEXT_PUBLIC_WOMPI_PUBLIC_KEY`, `WOMPI_INTEGRITY_SECRET`
3. Configura la URL de eventos en el dashboard: `https://tu-dominio.com/api/wompi/webhook`
4. Usa llaves `pub_test_` para pruebas y `pub_prod_` para producción

## Supuestos técnicos

- Moneda: COP (pesos colombianos) para Wompi
- Señal de reserva: 5% del valor
- Duración reserva: 5 días hábiles
- Tasa financiera referencial: 12.9% anual
- Plazos: 24, 36, 48, 60 meses

## Licencia

Privado - Uso del concesionario.
