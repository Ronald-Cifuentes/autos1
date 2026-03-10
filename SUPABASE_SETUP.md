# Configuración de Supabase para el admin de vehículos

Si ves el error **"Could not find the table 'public.vehicles' in the schema cache"**:

## 1. Crear las tablas

En [Supabase Dashboard → SQL Editor](https://supabase.com/dashboard/project/_/sql/new), ejecuta el contenido de `supabase/schema.sql`.

Si ya ejecutaste el schema antes, pasa al paso 2.

## 2. Refrescar el schema cache

Ejecuta en el SQL Editor:

```sql
SELECT pg_notification_queue_usage();
```

## 3. (Opcional) Políticas para crear/editar/eliminar

Si usas la clave anon (sin `SUPABASE_SERVICE_ROLE_KEY`), ejecuta:

```sql
CREATE POLICY "Vehicles are insertable by admin" ON vehicles FOR INSERT WITH CHECK (true);
CREATE POLICY "Vehicles are updatable by admin" ON vehicles FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Vehicles are deletable by admin" ON vehicles FOR DELETE USING (true);
```

(Omite si ya las tienes o si usas service_role.)

## 4. Datos de prueba

Para cargar vehículos de ejemplo, ejecuta `supabase/seed.sql`.
