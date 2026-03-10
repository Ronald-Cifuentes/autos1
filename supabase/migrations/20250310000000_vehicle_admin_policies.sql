-- Políticas para permitir crear, editar y eliminar vehículos desde el admin
-- Ejecutar en Supabase SQL Editor si usas la clave anon (sin service_role)

CREATE POLICY "Vehicles are insertable by admin" ON vehicles FOR INSERT WITH CHECK (true);
CREATE POLICY "Vehicles are updatable by admin" ON vehicles FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Vehicles are deletable by admin" ON vehicles FOR DELETE USING (true);
