-- Refrescar schema cache de PostgREST
-- Ejecuta esto en Supabase SQL Editor si la tabla existe pero sigue el error "schema cache"

SELECT pg_notification_queue_usage();
NOTIFY pgrst, 'reload schema';
