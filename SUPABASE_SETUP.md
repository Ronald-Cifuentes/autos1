# Configuración de Supabase para el admin de vehículos

Si ves **"Could not find the table 'public.vehicles' in the schema cache"**:

## Paso 1: Crear las tablas

**Opción A – Script (recomendado):**

1. Añade a `.env` una de estas variables:
   - `DATABASE_URL` – Supabase Dashboard → Project Settings → Database → Connection string (URI)
   - `SUPABASE_ACCESS_TOKEN` – Supabase Dashboard → Account → Access Tokens (crear PAT)
2. Ejecuta: `npm run db:setup`

**Opción B – Manual:**

1. Abre el [SQL Editor de tu proyecto](https://supabase.com/dashboard/project/uxgjvnpiirjgmnfdiftu/sql/new)
2. Copia **todo** el contenido de `supabase/setup-vehicles.sql`
3. Pega en el editor y haz clic en **Run**
4. Comprueba que no haya errores (debe decir "Success")

## Paso 2: Verificar que la tabla existe

Ejecuta `supabase/verify-vehicles.sql` en el SQL Editor. Debe devolver `tabla_vehicles_existe: true`.

Si devuelve `false`, el Paso 1 falló o se ejecutó en otro proyecto. Revisa que la URL en tu `.env` coincida con el proyecto del Dashboard.

## Paso 3: Si sigue el error de schema cache

PostgREST (la API de Supabase) cachea el esquema. Aunque la tabla exista, puede tardar en actualizarse:

1. Ejecuta `supabase/reload-schema.sql` en el SQL Editor
2. Espera 30 segundos y prueba de nuevo
3. Si persiste: **Pausa y reanuda** el proyecto:
   - Dashboard → **Project Settings** → **General** → **Pause project**
   - Espera a que pause
   - **Restore project**
   - Espera 2–3 minutos y prueba de nuevo

## Paso 4: Verificación final

- `http://localhost:3000/api/admin/vehicles/check` → debe responder `{"ok": true}`
- En Supabase: **Table Editor** → debe aparecer la tabla `vehicles`

## Datos de ejemplo (20 vehículos)

La migración `20250310000001_seed_vehicles.sql` carga los vehículos automáticamente al ejecutar:

```bash
supabase db push
```

Si ya aplicaste las migraciones antes, ejecuta solo el seed en el SQL Editor: copia el contenido de `supabase/seed.sql` y pégalo.
