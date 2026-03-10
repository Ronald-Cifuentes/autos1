-- Actualizar imágenes de vehículos: una foto distinta por modelo (Unsplash)
UPDATE vehicle_images vi
SET
  url = CASE v.slug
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
    ELSE vi.url
  END,
  alt = CASE v.slug
    WHEN 'toyota-corolla-2023-xei' THEN 'Toyota Corolla 2023'
    WHEN 'honda-crv-2022-touring' THEN 'Honda CR-V 2022'
    WHEN 'mazda-cx5-2024-sport' THEN 'Mazda CX-5 2024'
    WHEN 'volkswagen-tiguan-2021-highline' THEN 'Volkswagen Tiguan 2021'
    WHEN 'ford-ranger-2023-xlt' THEN 'Ford Ranger 2023'
    WHEN 'hyundai-tucson-2023-limited' THEN 'Hyundai Tucson 2023'
    WHEN 'chevrolet-onix-2024-premier' THEN 'Chevrolet Onix 2024'
    WHEN 'nissan-kicks-2023-sv' THEN 'Nissan Kicks 2023'
    WHEN 'kia-sportage-2024-gt-line' THEN 'Kia Sportage 2024'
    WHEN 'renault-duster-2023-intens' THEN 'Renault Duster 2023'
    WHEN 'toyota-hilux-2023-sr' THEN 'Toyota Hilux 2023'
    WHEN 'hyundai-creta-2024-premium' THEN 'Hyundai Creta 2024'
    WHEN 'mazda-cx30-2023-select' THEN 'Mazda CX-30 2023'
    WHEN 'volkswagen-polo-2023-highline' THEN 'Volkswagen Polo 2023'
    WHEN 'ford-territory-2024-titanium' THEN 'Ford Territory 2024'
    WHEN 'nissan-versa-2024-sr' THEN 'Nissan Versa 2024'
    WHEN 'toyota-hilux-2022-sr5' THEN 'Toyota Hilux 2022 SR5'
    WHEN 'chevrolet-tracker-2023-premier' THEN 'Chevrolet Tracker 2023'
    WHEN 'kia-seltos-2024-sx' THEN 'Kia Seltos 2024'
    WHEN 'mazda-3-2023-sedan' THEN 'Mazda 3 2023'
    ELSE vi.alt
  END
FROM vehicles v
WHERE vi.vehicle_id = v.id;
