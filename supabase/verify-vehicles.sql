-- Verificar que la tabla vehicles existe
-- Ejecuta en Supabase SQL Editor para diagnosticar

SELECT EXISTS (
  SELECT FROM information_schema.tables
  WHERE table_schema = 'public' AND table_name = 'vehicles'
) AS tabla_vehicles_existe;
