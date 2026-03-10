-- Políticas para permitir crear, editar y eliminar vehículos desde el admin
DROP POLICY IF EXISTS "Vehicles are insertable by admin" ON vehicles;
CREATE POLICY "Vehicles are insertable by admin" ON vehicles FOR INSERT WITH CHECK (true);

DROP POLICY IF EXISTS "Vehicles are updatable by admin" ON vehicles;
CREATE POLICY "Vehicles are updatable by admin" ON vehicles FOR UPDATE USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Vehicles are deletable by admin" ON vehicles;
CREATE POLICY "Vehicles are deletable by admin" ON vehicles FOR DELETE USING (true);
