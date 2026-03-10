# Requisitos innegociables - Verificación

## ✅ Mobile First

- **Breakpoints**: Uso de `min-width` en media queries (mobile base, luego escala)
- **Touch targets**: Mínimo 44x44px en botones (`min-h-[44px] min-w-[44px]`)
- **Navegación móvil**: Menú hamburguesa, CTAs sticky en ficha de vehículo
- **Container**: Padding 1rem en móvil, max-width progresivo en breakpoints

## ✅ Clean Architecture

- **Domain**: `src/domain/` - Entidades (IVehicle) e interfaces de repositorio
- **Application**: `src/application/services/` - Casos de uso (VehicleService)
- **Infrastructure**: `src/infrastructure/repositories/` - Implementaciones (VehicleMockRepository)
- **Presentation**: `src/components/`, `src/app/` - UI
- **Container**: `src/infrastructure/container.ts` - Inyección de dependencias

## ✅ Principios SOLID

- **S**ingle Responsibility: Cada módulo una responsabilidad (sanitize, rate-limit, repository)
- **O**pen/Closed: Componentes extensibles por props/variants
- **L**iskov Substitution: IVehicleRepository implementable por Mock o Supabase
- **I**nterface Segregation: IVehicle con campos mínimos necesarios
- **D**ependency Inversion: VehicleService depende de IVehicleRepository, no de implementación concreta

## ✅ Seguridad avanzada

- **Headers**: X-Frame-Options, X-Content-Type-Options, CSP, HSTS, Referrer-Policy
- **Sanitización**: `src/lib/security/sanitize.ts` - escape HTML, validación email/teléfono
- **Rate limiting**: API analytics - 60 req/min por IP
- **Validación**: Zod en formularios, sanitización en API

## ✅ Light and Dark mode

- **next-themes**: ThemeProvider con attribute="class", defaultTheme="system"
- **CSS variables**: :root y .dark en globals.css
- **@custom-variant**: Tailwind v4 `dark:` con clase en html
- **ThemeToggle**: Componente en header (sol/luna)
- **Componentes**: dark: en Button, Card, Input, Badge, Footer, etc.

## ✅ Language selector

- **I18nProvider**: Context con locale, setLocale, t()
- **Mensajes**: messages/es.json, messages/en.json
- **Persistencia**: Cookie NEXT_LOCALE
- **LanguageSelector**: Select en header (Español/English)
- **Uso**: useI18n() en componentes, t('nav.inventory')
