-- Insert sample categories
INSERT INTO categories (name, description, image_url, is_active) VALUES
('Graphics Cards', 'High-performance GPUs for gaming and professional work', 'https://images.unsplash.com/photo-1591488320449-011701bb6704?w=500', true),
('Processors', 'CPUs from Intel and AMD for all performance needs', 'https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=500', true),
('Memory', 'RAM modules for system and gaming performance', 'https://images.unsplash.com/photo-1562408590-e32931084e23?w=500', true),
('Motherboards', 'Main circuit boards for all CPU types', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=500', true),
('Storage', 'SSDs and HDDs for data storage needs', 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16d?w=500', true),
('Cases', 'PC cases for all build sizes and styles', 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=500', true),
('Power Supplies', 'Reliable PSUs for stable power delivery', 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=500', true),
('Cooling', 'Air and liquid cooling solutions', 'https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=500', true);

-- Insert sample products for Graphics Cards
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications) 
SELECT 
  name, description, price, image_urls, stock_quantity, 
  (SELECT id FROM categories WHERE name = 'Graphics Cards'), 
  product_type, specifications
FROM (VALUES
  ('NVIDIA RTX 4090', 'Top-tier graphics card for 4K gaming and content creation', 1599.99, ARRAY['https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800', 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800'], 15, 'regular', '{"memory": "24GB GDDR6X", "boost_clock": "2520 MHz", "interface": "PCIe 4.0"}'),
  ('AMD RX 7900 XTX', 'High-performance AMD graphics card for gaming', 999.99, ARRAY['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800', 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 22, 'regular', '{"memory": "24GB GDDR6", "boost_clock": "2500 MHz", "interface": "PCIe 4.0"}'),
  ('NVIDIA RTX 4070', 'Great 1440p gaming graphics card', 599.99, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 35, 'regular', '{"memory": "12GB GDDR6X", "boost_clock": "2475 MHz", "interface": "PCIe 4.0"}'),
  ('AMD RX 6600 XT', 'Excellent 1080p gaming performance', 279.99, ARRAY['https://images.unsplash.com/photo-1591488320449-011701bb6704?w=800'], 28, 'regular', '{"memory": "8GB GDDR6", "boost_clock": "2589 MHz", "interface": "PCIe 4.0"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Insert sample products for Processors
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Processors'),
  product_type, specifications
FROM (VALUES
  ('Intel Core i9-14900K', 'Flagship Intel processor for gaming and productivity', 589.99, ARRAY['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800', 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800'], 18, 'regular', '{"cores": 24, "threads": 32, "base_clock": "3.2 GHz", "boost_clock": "6.0 GHz", "socket": "LGA1700"}'),
  ('AMD Ryzen 9 7900X', 'High-performance AMD processor', 429.99, ARRAY['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800'], 25, 'regular', '{"cores": 12, "threads": 24, "base_clock": "4.7 GHz", "boost_clock": "5.6 GHz", "socket": "AM5"}'),
  ('Intel Core i5-13600K', 'Great mid-range gaming processor', 319.99, ARRAY['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800'], 42, 'regular', '{"cores": 14, "threads": 20, "base_clock": "3.5 GHz", "boost_clock": "5.1 GHz", "socket": "LGA1700"}'),
  ('AMD Ryzen 5 7600X', 'Excellent gaming processor value', 229.99, ARRAY['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800'], 38, 'regular', '{"cores": 6, "threads": 12, "base_clock": "4.7 GHz", "boost_clock": "5.3 GHz", "socket": "AM5"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Insert sample products for Memory
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Memory'),
  product_type, specifications
FROM (VALUES
  ('Corsair Vengeance DDR5 32GB', 'High-speed DDR5 memory kit', 179.99, ARRAY['https://images.unsplash.com/photo-1562408590-e32931084e23?w=800', 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 45, 'regular', '{"capacity": "32GB", "type": "DDR5", "speed": "5600 MHz", "kit": "2x16GB"}'),
  ('G.Skill Trident Z5 RGB 16GB', 'RGB DDR5 memory with style', 129.99, ARRAY['https://images.unsplash.com/photo-1562408590-e32931084e23?w=800'], 52, 'regular', '{"capacity": "16GB", "type": "DDR5", "speed": "6000 MHz", "kit": "2x8GB"}'),
  ('Corsair Vengeance LPX 32GB', 'Reliable DDR4 memory for older systems', 89.99, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 67, 'regular', '{"capacity": "32GB", "type": "DDR4", "speed": "3200 MHz", "kit": "2x16GB"}'),
  ('Kingston Fury Beast 16GB', 'Budget-friendly high performance RAM', 59.99, ARRAY['https://images.unsplash.com/photo-1562408590-e32931084e23?w=800'], 78, 'regular', '{"capacity": "16GB", "type": "DDR4", "speed": "3600 MHz", "kit": "2x8GB"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Insert sample products for Motherboards
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Motherboards'),
  product_type, specifications
FROM (VALUES
  ('ASUS ROG STRIX Z790-E', 'Premium Intel Z790 motherboard', 449.99, ARRAY['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800', 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 23, 'regular', '{"socket": "LGA1700", "chipset": "Z790", "form_factor": "ATX", "ram_slots": 4, "pcie_slots": "PCIe 5.0 x16"}'),
  ('MSI MAG B650 TOMAHAWK', 'Great AMD B650 motherboard', 189.99, ARRAY['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800'], 31, 'regular', '{"socket": "AM5", "chipset": "B650", "form_factor": "ATX", "ram_slots": 4, "pcie_slots": "PCIe 5.0 x16"}'),
  ('Gigabyte B660M DS3H', 'Budget Intel motherboard', 89.99, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 48, 'regular', '{"socket": "LGA1700", "chipset": "B660", "form_factor": "Micro-ATX", "ram_slots": 4, "pcie_slots": "PCIe 4.0 x16"}'),
  ('ASRock A520M-HDV', 'Entry-level AMD motherboard', 59.99, ARRAY['https://images.unsplash.com/photo-1518717758536-85ae29035b6d?w=800'], 56, 'regular', '{"socket": "AM4", "chipset": "A520", "form_factor": "Micro-ATX", "ram_slots": 2, "pcie_slots": "PCIe 3.0 x16"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Insert sample products for Storage
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Storage'),
  product_type, specifications
FROM (VALUES
  ('Samsung 980 PRO 2TB', 'High-speed NVMe SSD for gaming', 199.99, ARRAY['https://images.unsplash.com/photo-1597872200969-2b65d56bd16d?w=800', 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 34, 'regular', '{"capacity": "2TB", "type": "NVMe SSD", "interface": "M.2", "read_speed": "7000 MB/s", "write_speed": "5100 MB/s"}'),
  ('WD Black SN850X 1TB', 'Fast gaming SSD with heatsink', 129.99, ARRAY['https://images.unsplash.com/photo-1597872200969-2b65d56bd16d?w=800'], 42, 'regular', '{"capacity": "1TB", "type": "NVMe SSD", "interface": "M.2", "read_speed": "7300 MB/s", "write_speed": "6600 MB/s"}'),
  ('Seagate Barracuda 4TB', 'Large capacity HDD for storage', 89.99, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 67, 'regular', '{"capacity": "4TB", "type": "HDD", "interface": "SATA", "rpm": "5400 RPM", "cache": "256MB"}'),
  ('Crucial MX4 500GB', 'Reliable SATA SSD', 49.99, ARRAY['https://images.unsplash.com/photo-1597872200969-2b65d56bd16d?w=800'], 89, 'regular', '{"capacity": "500GB", "type": "SATA SSD", "interface": "2.5 inch", "read_speed": "560 MB/s", "write_speed": "510 MB/s"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Insert sample products for Cases
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Cases'),
  product_type, specifications
FROM (VALUES
  ('NZXT H7 Elite', 'Premium mid-tower case with RGB', 199.99, ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800', 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 28, 'regular', '{"type": "Mid Tower", "motherboard_support": "ATX, Micro-ATX, Mini-ITX", "gpu_clearance": "413mm", "cpu_cooler_clearance": "185mm"}'),
  ('Corsair 4000D Airflow', 'Excellent airflow mid-tower case', 109.99, ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'], 45, 'regular', '{"type": "Mid Tower", "motherboard_support": "ATX, Micro-ATX, Mini-ITX", "gpu_clearance": "360mm", "cpu_cooler_clearance": "170mm"}'),
  ('Fractal Design Core 1000', 'Compact micro-ATX case', 59.99, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 52, 'regular', '{"type": "Micro Tower", "motherboard_support": "Micro-ATX, Mini-ITX", "gpu_clearance": "350mm", "cpu_cooler_clearance": "160mm"}'),
  ('Cooler Master MasterBox Q300L', 'Budget-friendly mini-ITX case', 39.99, ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'], 64, 'regular', '{"type": "Mini-ITX", "motherboard_support": "Mini-ITX", "gpu_clearance": "360mm", "cpu_cooler_clearance": "157mm"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Insert sample products for Power Supplies
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Power Supplies'),
  product_type, specifications
FROM (VALUES
  ('Corsair RM850x', '850W 80+ Gold modular PSU', 149.99, ARRAY['https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800', 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 32, 'regular', '{"wattage": "850W", "efficiency": "80+ Gold", "modular": true, "warranty": "10 years"}'),
  ('EVGA SuperNOVA 750W', '750W 80+ Gold fully modular', 119.99, ARRAY['https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800'], 41, 'regular', '{"wattage": "750W", "efficiency": "80+ Gold", "modular": true, "warranty": "10 years"}'),
  ('Seasonic Focus GX-650', '650W 80+ Gold modular PSU', 99.99, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 55, 'regular', '{"wattage": "650W", "efficiency": "80+ Gold", "modular": true, "warranty": "10 years"}'),
  ('Cooler Master MWE Bronze 500W', 'Budget 500W power supply', 49.99, ARRAY['https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800'], 73, 'regular', '{"wattage": "500W", "efficiency": "80+ Bronze", "modular": false, "warranty": "5 years"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Insert sample products for Cooling
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Cooling'),
  product_type, specifications
FROM (VALUES
  ('NZXT Kraken X73', '360mm AIO liquid cooler with RGB', 179.99, ARRAY['https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=800', 'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 26, 'regular', '{"type": "AIO Liquid", "radiator_size": "360mm", "fan_speed": "500-2000 RPM", "socket_support": "LGA1700, AM5, AM4"}'),
  ('Noctua NH-D15', 'Premium dual-tower air cooler', 99.99, ARRAY['https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=800'], 38, 'regular', '{"type": "Air Cooler", "height": "165mm", "fan_speed": "300-1500 RPM", "socket_support": "LGA1700, AM5, AM4"}'),
  ('Cooler Master Hyper 212', 'Popular budget air cooler', 39.99, ARRAY['https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800'], 67, 'regular', '{"type": "Air Cooler", "height": "158.8mm", "fan_speed": "600-1600 RPM", "socket_support": "LGA1700, AM4"}'),
  ('Arctic Liquid Freezer II 240', 'Excellent value AIO cooler', 69.99, ARRAY['https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=800'], 49, 'regular', '{"type": "AIO Liquid", "radiator_size": "240mm", "fan_speed": "200-1700 RPM", "socket_support": "LGA1700, AM5, AM4"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);

-- Add some prebuild products
INSERT INTO products (name, description, price, image_urls, stock_quantity, category_id, product_type, specifications)
SELECT 
  name, description, price, image_urls, stock_quantity,
  (SELECT id FROM categories WHERE name = 'Graphics Cards'),
  product_type, specifications
FROM (VALUES
  ('Gaming Beast RTX 4090', 'Complete high-end gaming PC with RTX 4090', 3499.99, ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800', 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800'], 5, 'prebuild', '{"cpu": "Intel i9-14900K", "gpu": "RTX 4090", "ram": "32GB DDR5", "storage": "2TB NVMe SSD", "psu": "850W Gold"}'),
  ('Budget Gaming Rig', 'Affordable gaming PC for 1080p gaming', 899.99, ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'], 8, 'prebuild', '{"cpu": "AMD Ryzen 5 5600", "gpu": "RTX 4060", "ram": "16GB DDR4", "storage": "1TB NVMe SSD", "psu": "650W Bronze"}'),
  ('Workstation Pro', 'Professional workstation for content creation', 2799.99, ARRAY['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800'], 3, 'prebuild', '{"cpu": "AMD Ryzen 9 7900X", "gpu": "RTX 4070 Ti", "ram": "64GB DDR5", "storage": "4TB NVMe SSD", "psu": "750W Gold"}')
) AS v(name, description, price, image_urls, stock_quantity, product_type, specifications);