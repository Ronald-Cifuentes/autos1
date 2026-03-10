-- Concesionario Autos - Datos de prueba (solo tablas: dealership_locations, vehicles, vehicle_images)

-- Insertar sedes (idempotente)
INSERT INTO dealership_locations (id, name, address, city, phone, whatsapp, opening_hours) VALUES
('11111111-1111-1111-1111-111111111111', 'Sede Principal', 'Av. Principal 1234', 'Ciudad', '+56912345678', '+56912345678', '{"monday":"9:00-19:00","tuesday":"9:00-19:00","wednesday":"9:00-19:00","thursday":"9:00-19:00","friday":"9:00-19:00","saturday":"10:00-14:00"}'),
('22222222-2222-2222-2222-222222222222', 'Sede Norte', 'Av. Norte 567', 'Ciudad Norte', '+56987654321', '+56987654321', '{"monday":"9:00-18:00","tuesday":"9:00-18:00","wednesday":"9:00-18:00","thursday":"9:00-18:00","friday":"9:00-18:00","saturday":"10:00-13:00"}')
ON CONFLICT (id) DO NOTHING;

-- Insertar vehículos (20 ejemplos realistas, idempotente por slug)
INSERT INTO vehicles (slug, brand, model, version, year, condition, status, price, original_price, mileage, fuel, transmission, drive, body_type, color, doors, seats, engine_displacement, power_hp, description, features, location_id, is_featured, warranty_months, owners_count) VALUES
('toyota-corolla-2023-xei', 'Toyota', 'Corolla', 'XEi', 2023, 'new', 'available', 24990000, NULL, 0, 'gasoline', 'automatic', 'fwd', 'sedan', 'Blanco', 4, 5, 2000, 169, 'Toyota Corolla 2023 XEi 2.0 AT. Equipamiento completo, seguridad Toyota Sense, conectividad Apple CarPlay.', '["air-conditioning","bluetooth","cruise-control","backup-camera","led-lights"]', '11111111-1111-1111-1111-111111111111', true, 36, 1),
('honda-crv-2022-touring', 'Honda', 'CR-V', 'Touring', 2022, 'used_certified', 'available', 32990000, 35990000, 25000, 'gasoline', 'automatic', 'awd', 'suv', 'Gris', 4, 5, 1900, 190, 'Honda CR-V 2022 Touring AWD. Único dueño, historial completo, inspección certificada.', '["leather","sunroof","navigation","adaptive-cruise","lane-hold"]', '11111111-1111-1111-1111-111111111111', true, 12, 1),
('mazda-cx5-2024-sport', 'Mazda', 'CX-5', 'Sport', 2024, 'new', 'available', 35990000, NULL, 0, 'gasoline', 'automatic', 'awd', 'suv', 'Rojo', 4, 5, 2500, 187, 'Mazda CX-5 2024 Sport AWD. Diseño Kodo, tecnología SkyActive, garantía completa.', '["air-conditioning","bluetooth","cruise-control","backup-camera","led-lights","keyless"]', '11111111-1111-1111-1111-111111111111', true, 36, 1),
('volkswagen-tiguan-2021-highline', 'Volkswagen', 'Tiguan', 'Highline', 2021, 'used_certified', 'available', 28990000, 31990000, 42000, 'gasoline', 'automatic', 'awd', 'suv', 'Negro', 4, 5, 2000, 180, 'VW Tiguan 2021 Highline 4Motion. Mantenimiento en agencia, sin accidentes.', '["leather","panoramic-sunroof","digital-cockpit","autopark"]', '11111111-1111-1111-1111-111111111111', false, 6, 1),
('ford-ranger-2023-xlt', 'Ford', 'Ranger', 'XLT', 2023, 'new', 'available', 28990000, NULL, 0, 'diesel', 'automatic', '4wd', 'pickup', 'Blanco', 4, 5, 2000, 170, 'Ford Ranger 2023 XLT 4x4. Diesel, doble cabina, capacidad 1 tonelada.', '["air-conditioning","bluetooth","cruise-control","backup-camera","4x4"]', '11111111-1111-1111-1111-111111111111', true, 36, 1),
('hyundai-tucson-2023-limited', 'Hyundai', 'Tucson', 'Limited', 2023, 'used_certified', 'available', 27990000, 30990000, 18000, 'hybrid', 'automatic', 'awd', 'suv', 'Azul', 4, 5, 1600, 180, 'Hyundai Tucson 2023 Limited Híbrido. Ahorro de combustible, tecnología premium.', '["leather","sunroof","wireless-charging","adaptive-cruise","360-camera"]', '11111111-1111-1111-1111-111111111111', true, 24, 1),
('chevrolet-onix-2024-premier', 'Chevrolet', 'Onix', 'Premier', 2024, 'new', 'available', 14990000, NULL, 0, 'gasoline', 'automatic', 'fwd', 'hatchback', 'Rojo', 4, 5, 1200, 116, 'Chevrolet Onix 2024 Premier. Compacto, económico, ideal ciudad.', '["air-conditioning","bluetooth","cruise-control","backup-camera"]', '11111111-1111-1111-1111-111111111111', false, 36, 1),
('nissan-kicks-2023-sv', 'Nissan', 'Kicks', 'SV', 2023, 'used_certified', 'available', 19990000, 21990000, 32000, 'gasoline', 'cvt', 'fwd', 'suv', 'Blanco', 4, 5, 1500, 122, 'Nissan Kicks 2023 SV. SUV compacto, bajo consumo, espacio interior.', '["air-conditioning","bluetooth","cruise-control","backup-camera"]', '11111111-1111-1111-1111-111111111111', false, 12, 1),
('kia-sportage-2024-gt-line', 'Kia', 'Sportage', 'GT-Line', 2024, 'new', 'available', 38990000, NULL, 0, 'gasoline', 'automatic', 'awd', 'suv', 'Gris', 4, 5, 2400, 187, 'Kia Sportage 2024 GT-Line AWD. Diseño bold, tecnología 360.', '["leather","panoramic-sunroof","digital-cockpit","adaptive-cruise","360-camera"]', '11111111-1111-1111-1111-111111111111', true, 36, 1),
('renault-duster-2023-intens', 'Renault', 'Duster', 'Intens', 2023, 'used_certified', 'available', 18990000, 20990000, 15000, 'gasoline', 'automatic', 'fwd', 'suv', 'Blanco', 4, 5, 1600, 120, 'Renault Duster 2023 Intens. SUV versátil, excelente relación precio.', '["air-conditioning","bluetooth","cruise-control","backup-camera"]', '11111111-1111-1111-1111-111111111111', false, 12, 1),
('toyota-hilux-2023-sr', 'Toyota', 'Hilux', 'SR', 2023, 'new', 'available', 32990000, NULL, 0, 'diesel', 'automatic', '4wd', 'pickup', 'Blanco', 4, 5, 2000, 204, 'Toyota Hilux 2023 SR 4x4. Robustez legendaria, confiabilidad Toyota.', '["air-conditioning","bluetooth","cruise-control","backup-camera","4x4"]', '11111111-1111-1111-1111-111111111111', true, 36, 1),
('hyundai-creta-2024-premium', 'Hyundai', 'Creta', 'Premium', 2024, 'new', 'available', 22990000, NULL, 0, 'gasoline', 'automatic', 'fwd', 'suv', 'Negro', 4, 5, 1600, 123, 'Hyundai Creta 2024 Premium. SUV compacto, diseño moderno.', '["air-conditioning","bluetooth","cruise-control","backup-camera","led-lights"]', '11111111-1111-1111-1111-111111111111', false, 36, 1),
('mazda-cx30-2023-select', 'Mazda', 'CX-30', 'Select', 2023, 'used_certified', 'available', 23990000, 25990000, 22000, 'gasoline', 'automatic', 'awd', 'suv', 'Gris', 4, 5, 2000, 169, 'Mazda CX-30 2023 Select AWD. Compacto premium, manejo deportivo.', '["air-conditioning","bluetooth","cruise-control","backup-camera"]', '11111111-1111-1111-1111-111111111111', false, 12, 1),
('volkswagen-polo-2023-highline', 'Volkswagen', 'Polo', 'Highline', 2023, 'used_certified', 'available', 17990000, 19990000, 28000, 'gasoline', 'automatic', 'fwd', 'hatchback', 'Blanco', 4, 5, 1000, 110, 'VW Polo 2023 Highline. Calidad alemana, eficiente.', '["air-conditioning","bluetooth","cruise-control","backup-camera"]', '11111111-1111-1111-1111-111111111111', false, 12, 1),
('ford-territory-2024-titanium', 'Ford', 'Territory', 'Titanium', 2024, 'new', 'available', 29990000, NULL, 0, 'gasoline', 'automatic', 'fwd', 'suv', 'Azul', 4, 5, 1500, 163, 'Ford Territory 2024 Titanium. SUV mediano, tecnología SYNC.', '["leather","sunroof","digital-cockpit","adaptive-cruise"]', '11111111-1111-1111-1111-111111111111', false, 36, 1),
('nissan-versa-2024-sr', 'Nissan', 'Versa', 'SR', 2024, 'new', 'available', 16990000, NULL, 0, 'gasoline', 'cvt', 'fwd', 'sedan', 'Gris', 4, 5, 1600, 122, 'Nissan Versa 2024 SR. Sedan económico, confort y seguridad.', '["air-conditioning","bluetooth","cruise-control","backup-camera"]', '11111111-1111-1111-1111-111111111111', false, 36, 1),
('toyota-hilux-2022-sr5', 'Toyota', 'Hilux', 'SR5', 2022, 'used_certified', 'available', 32990000, 35990000, 45000, 'diesel', 'automatic', '4wd', 'pickup', 'Gris', 4, 5, 2800, 204, 'Toyota Hilux 2022 SR5 4x4. Full equipamiento, excelente estado.', '["leather","sunroof","cruise-control","backup-camera","4x4"]', '11111111-1111-1111-1111-111111111111', false, 6, 1),
('chevrolet-tracker-2023-premier', 'Chevrolet', 'Tracker', 'Premier', 2023, 'used_certified', 'available', 21990000, 23990000, 19000, 'gasoline', 'automatic', 'fwd', 'suv', 'Blanco', 4, 5, 1400, 156, 'Chevrolet Tracker 2023 Premier. SUV compacto, conectividad.', '["air-conditioning","bluetooth","cruise-control","backup-camera","sunroof"]', '11111111-1111-1111-1111-111111111111', false, 12, 1),
('kia-seltos-2024-sx', 'Kia', 'Seltos', 'SX', 2024, 'new', 'available', 24990000, NULL, 0, 'gasoline', 'automatic', 'fwd', 'suv', 'Rojo', 4, 5, 2000, 149, 'Kia Seltos 2024 SX. SUV compacto, diseño atrevido.', '["air-conditioning","bluetooth","cruise-control","backup-camera","led-lights"]', '11111111-1111-1111-1111-111111111111', false, 36, 1),
('mazda-3-2023-sedan', 'Mazda', 'Mazda 3', 'Sedan', 2023, 'used_certified', 'available', 22990000, 24990000, 31000, 'gasoline', 'automatic', 'fwd', 'sedan', 'Blanco', 4, 5, 2000, 186, 'Mazda 3 2023 Sedan. Diseño premium, deportividad.', '["air-conditioning","bluetooth","cruise-control","backup-camera","bose-audio"]', '11111111-1111-1111-1111-111111111111', false, 12, 1)
ON CONFLICT (slug) DO NOTHING;

-- Imágenes por modelo (solo insertar si no existen ya para ese vehículo)
INSERT INTO vehicle_images (vehicle_id, url, alt, sort_order, is_primary)
SELECT v.id,
  CASE v.slug
    WHEN 'toyota-corolla-2023-xei' THEN 'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?w=800'
    WHEN 'honda-crv-2022-touring' THEN 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800'
    WHEN 'mazda-cx5-2024-sport' THEN 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800'
    WHEN 'volkswagen-tiguan-2021-highline' THEN 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800'
    WHEN 'ford-ranger-2023-xlt' THEN 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800'
    WHEN 'hyundai-tucson-2023-limited' THEN 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'
    WHEN 'chevrolet-onix-2024-premier' THEN 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800'
    WHEN 'nissan-kicks-2023-sv' THEN 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800'
    WHEN 'kia-sportage-2024-gt-line' THEN 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800'
    WHEN 'renault-duster-2023-intens' THEN 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'
    WHEN 'toyota-hilux-2023-sr' THEN 'https://images.unsplash.com/photo-1523342398721-75adbb3b4b2b?w=800'
    WHEN 'hyundai-creta-2024-premium' THEN 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800'
    WHEN 'mazda-cx30-2023-select' THEN 'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800'
    WHEN 'volkswagen-polo-2023-highline' THEN 'https://images.unsplash.com/photo-1638618164682-12b986ec2a75?w=800'
    WHEN 'ford-territory-2024-titanium' THEN 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800'
    WHEN 'nissan-versa-2024-sr' THEN 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800'
    WHEN 'toyota-hilux-2022-sr5' THEN 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800'
    WHEN 'chevrolet-tracker-2023-premier' THEN 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800'
    WHEN 'kia-seltos-2024-sx' THEN 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800'
    WHEN 'mazda-3-2023-sedan' THEN 'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800'
    ELSE 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800'
  END,
  v.brand || ' ' || v.model || ' ' || v.year,
  0, true
FROM vehicles v
WHERE NOT EXISTS (SELECT 1 FROM vehicle_images vi WHERE vi.vehicle_id = v.id);
