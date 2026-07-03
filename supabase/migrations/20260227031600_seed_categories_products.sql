-- ============================================================
-- DropTech: Categories Hierarchy + Dummy Products Seed
-- Run this in Supabase Dashboard → SQL Editor
-- ============================================================

-- Step 1: Add parent_id column for hierarchical categories
ALTER TABLE public.categories ADD COLUMN IF NOT EXISTS parent_id uuid REFERENCES public.categories(id) ON DELETE SET NULL;
CREATE INDEX IF NOT EXISTS idx_categories_parent_id ON public.categories(parent_id);

-- Step 2: Clear existing categories and products (fresh start)
DELETE FROM public.cart_items;
DELETE FROM public.order_items;
DELETE FROM public.products;
DELETE FROM public.categories;

-- ============================================================
-- PARENT CATEGORIES
-- ============================================================
INSERT INTO public.categories (id, name, description, image_url, is_active, parent_id) VALUES
  ('a1000000-0000-0000-0000-000000000001', 'Computer Builds', 'Everything you need to build your dream PC — components, parts & accessories', NULL, true, NULL),
  ('a1000000-0000-0000-0000-000000000002', 'Monitors & Displays', 'Gaming, professional & ultra-wide monitors for every setup', NULL, true, NULL),
  ('a1000000-0000-0000-0000-000000000003', 'Peripherals', 'Keyboards, mice, headsets & accessories', NULL, true, NULL),
  ('a1000000-0000-0000-0000-000000000004', 'Networking', 'Routers, switches, adapters & network accessories', NULL, true, NULL);

-- ============================================================
-- SUB-CATEGORIES (under Computer Builds)
-- ============================================================
INSERT INTO public.categories (id, name, description, image_url, is_active, parent_id) VALUES
  ('a2000000-0000-0000-0000-000000000001', 'Processors (CPU)', 'Intel & AMD processors for gaming, workstation & everyday use', NULL, true, 'a1000000-0000-0000-0000-000000000001'),
  ('a2000000-0000-0000-0000-000000000002', 'Graphics Cards (GPU)', 'NVIDIA GeForce & AMD Radeon graphics cards', NULL, true, 'a1000000-0000-0000-0000-000000000001'),
  ('a2000000-0000-0000-0000-000000000003', 'RAM / Memory', 'DDR4 & DDR5 desktop memory kits', NULL, true, 'a1000000-0000-0000-0000-000000000001'),
  ('a2000000-0000-0000-0000-000000000004', 'Power Supply (PSU)', 'Reliable power supplies from top brands', NULL, true, 'a1000000-0000-0000-0000-000000000001'),
  ('a2000000-0000-0000-0000-000000000005', 'Storage (SSD/HDD)', 'NVMe SSDs, SATA SSDs & hard drives', NULL, true, 'a1000000-0000-0000-0000-000000000001'),
  ('a2000000-0000-0000-0000-000000000006', 'Motherboards', 'Intel & AMD motherboards — ATX, Micro-ATX, Mini-ITX', NULL, true, 'a1000000-0000-0000-0000-000000000001'),
  ('a2000000-0000-0000-0000-000000000007', 'Cases', 'PC cases — full tower, mid tower & compact', NULL, true, 'a1000000-0000-0000-0000-000000000001'),
  ('a2000000-0000-0000-0000-000000000008', 'Cooling', 'Air coolers, AIO liquid coolers & case fans', NULL, true, 'a1000000-0000-0000-0000-000000000001');

-- ============================================================
-- PRODUCTS: Processors (CPU)
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'Intel Core i9-14900K', 'Flagship 24-core (8P+16E) desktop processor with up to 6.0 GHz boost clock. Unlocked for overclocking. Best for extreme gaming & content creation.', 589.99,
    ARRAY['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800'],
    25, 'regular', true, 'a2000000-0000-0000-0000-000000000001',
    '{"Cores":"24 (8P + 16E)","Threads":"32","Base Clock":"3.2 GHz","Boost Clock":"6.0 GHz","Socket":"LGA 1700","TDP":"125W","Cache":"36 MB L3"}'::jsonb),

  (gen_random_uuid(), 'AMD Ryzen 9 7950X3D', 'The ultimate gaming processor with 3D V-Cache technology. 16 cores, 32 threads. Unmatched gaming performance.', 549.99,
    ARRAY['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800'],
    18, 'regular', true, 'a2000000-0000-0000-0000-000000000001',
    '{"Cores":"16","Threads":"32","Base Clock":"4.2 GHz","Boost Clock":"5.7 GHz","Socket":"AM5","TDP":"120W","Cache":"128 MB (L2+L3)"}'::jsonb),

  (gen_random_uuid(), 'Intel Core i7-14700K', 'High-performance 20-core processor. Excellent for gaming, streaming & multitasking. Unlocked.', 409.99,
    ARRAY['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800'],
    32, 'regular', true, 'a2000000-0000-0000-0000-000000000001',
    '{"Cores":"20 (8P + 12E)","Threads":"28","Base Clock":"3.4 GHz","Boost Clock":"5.6 GHz","Socket":"LGA 1700","TDP":"125W","Cache":"33 MB L3"}'::jsonb),

  (gen_random_uuid(), 'AMD Ryzen 7 7800X3D', 'Best price-to-performance gaming CPU with 3D V-Cache. 8 cores optimized for gaming workloads.', 349.99,
    ARRAY['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800'],
    40, 'regular', true, 'a2000000-0000-0000-0000-000000000001',
    '{"Cores":"8","Threads":"16","Base Clock":"4.2 GHz","Boost Clock":"5.0 GHz","Socket":"AM5","TDP":"120W","Cache":"96 MB (L2+L3)"}'::jsonb),

  (gen_random_uuid(), 'Intel Core i5-14600K', 'Outstanding mid-range processor for gaming. 14 cores with excellent single-thread performance.', 319.99,
    ARRAY['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800'],
    50, 'regular', true, 'a2000000-0000-0000-0000-000000000001',
    '{"Cores":"14 (6P + 8E)","Threads":"20","Base Clock":"3.5 GHz","Boost Clock":"5.3 GHz","Socket":"LGA 1700","TDP":"125W","Cache":"24 MB L3"}'::jsonb);

-- ============================================================
-- PRODUCTS: Graphics Cards (GPU)
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'NVIDIA GeForce RTX 4090', 'The ultimate GPU for 4K gaming and AI workloads. 24GB GDDR6X, Ada Lovelace architecture. Unmatched performance.', 1599.99,
    ARRAY['https://images.unsplash.com/photo-1591488320449-011701bb6702?w=800'],
    8, 'regular', true, 'a2000000-0000-0000-0000-000000000002',
    '{"GPU":"AD102","VRAM":"24 GB GDDR6X","Boost Clock":"2.52 GHz","CUDA Cores":"16384","TDP":"450W","Interface":"PCIe 4.0 x16"}'::jsonb),

  (gen_random_uuid(), 'NVIDIA GeForce RTX 4080 SUPER', 'Premium 4K gaming GPU. 16GB GDDR6X with DLSS 3 and ray tracing support.', 999.99,
    ARRAY['https://images.unsplash.com/photo-1591488320449-011701bb6702?w=800'],
    15, 'regular', true, 'a2000000-0000-0000-0000-000000000002',
    '{"GPU":"AD103","VRAM":"16 GB GDDR6X","Boost Clock":"2.55 GHz","CUDA Cores":"10240","TDP":"320W","Interface":"PCIe 4.0 x16"}'::jsonb),

  (gen_random_uuid(), 'AMD Radeon RX 7900 XTX', 'AMD flagship GPU with 24GB GDDR6. Excellent for 4K gaming with competitive pricing.', 899.99,
    ARRAY['https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800'],
    12, 'regular', true, 'a2000000-0000-0000-0000-000000000002',
    '{"GPU":"Navi 31","VRAM":"24 GB GDDR6","Boost Clock":"2.5 GHz","Stream Processors":"6144","TDP":"355W","Interface":"PCIe 4.0 x16"}'::jsonb),

  (gen_random_uuid(), 'NVIDIA GeForce RTX 4070 Ti SUPER', 'Sweet spot for 1440p gaming. 16GB VRAM, excellent ray tracing and DLSS 3.', 799.99,
    ARRAY['https://images.unsplash.com/photo-1591488320449-011701bb6702?w=800'],
    22, 'regular', true, 'a2000000-0000-0000-0000-000000000002',
    '{"GPU":"AD103","VRAM":"16 GB GDDR6X","Boost Clock":"2.61 GHz","CUDA Cores":"8448","TDP":"285W","Interface":"PCIe 4.0 x16"}'::jsonb),

  (gen_random_uuid(), 'NVIDIA GeForce RTX 4060 Ti', 'Best value 1080p/1440p GPU. 8GB GDDR6 with full DLSS 3 and ray tracing support.', 399.99,
    ARRAY['https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800'],
    35, 'regular', true, 'a2000000-0000-0000-0000-000000000002',
    '{"GPU":"AD106","VRAM":"8 GB GDDR6","Boost Clock":"2.54 GHz","CUDA Cores":"4352","TDP":"160W","Interface":"PCIe 4.0 x16"}'::jsonb);

-- ============================================================
-- PRODUCTS: RAM / Memory
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'Corsair Vengeance DDR5 32GB (2x16GB) 6000MHz', 'High-performance DDR5 memory with Intel XMP 3.0 support. Optimized for Intel & AMD platforms.', 109.99,
    ARRAY['https://images.unsplash.com/photo-1562976540-1502c2145186?w=800'],
    60, 'regular', true, 'a2000000-0000-0000-0000-000000000003',
    '{"Capacity":"32 GB (2x16GB)","Type":"DDR5","Speed":"6000 MHz","CAS Latency":"CL36","Voltage":"1.35V","Form Factor":"DIMM"}'::jsonb),

  (gen_random_uuid(), 'G.Skill Trident Z5 RGB DDR5 32GB (2x16GB) 6400MHz', 'Premium RGB DDR5 memory kit. Stunning lighting with extreme performance for enthusiasts.', 139.99,
    ARRAY['https://images.unsplash.com/photo-1562976540-1502c2145186?w=800'],
    30, 'regular', true, 'a2000000-0000-0000-0000-000000000003',
    '{"Capacity":"32 GB (2x16GB)","Type":"DDR5","Speed":"6400 MHz","CAS Latency":"CL32","Voltage":"1.40V","Form Factor":"DIMM","RGB":"Yes"}'::jsonb),

  (gen_random_uuid(), 'Kingston Fury Beast DDR5 16GB (2x8GB) 5600MHz', 'Affordable DDR5 kit for budget builds. Reliable performance with low-profile design.', 59.99,
    ARRAY['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800'],
    80, 'regular', true, 'a2000000-0000-0000-0000-000000000003',
    '{"Capacity":"16 GB (2x8GB)","Type":"DDR5","Speed":"5600 MHz","CAS Latency":"CL36","Voltage":"1.25V","Form Factor":"DIMM"}'::jsonb),

  (gen_random_uuid(), 'Corsair Dominator Platinum RGB DDR5 64GB (2x32GB) 5600MHz', 'Premium 64GB kit for creators & professionals. Patented Corsair DHX cooling technology.', 219.99,
    ARRAY['https://images.unsplash.com/photo-1562976540-1502c2145186?w=800'],
    15, 'regular', true, 'a2000000-0000-0000-0000-000000000003',
    '{"Capacity":"64 GB (2x32GB)","Type":"DDR5","Speed":"5600 MHz","CAS Latency":"CL36","Voltage":"1.25V","Form Factor":"DIMM","RGB":"Yes"}'::jsonb);

-- ============================================================
-- PRODUCTS: Power Supply (PSU)
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'Corsair RM850x 850W 80+ Gold', 'Fully modular ATX power supply with 80+ Gold efficiency. Zero RPM fan mode for silent operation.', 139.99,
    ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    40, 'regular', true, 'a2000000-0000-0000-0000-000000000004',
    '{"Wattage":"850W","Efficiency":"80+ Gold","Modularity":"Fully Modular","Fan Size":"135mm","Form Factor":"ATX","Warranty":"10 Years"}'::jsonb),

  (gen_random_uuid(), 'EVGA SuperNOVA 1000 G7 1000W 80+ Gold', 'High-wattage PSU for power-hungry builds. Fully modular with compact design.', 179.99,
    ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    20, 'regular', true, 'a2000000-0000-0000-0000-000000000004',
    '{"Wattage":"1000W","Efficiency":"80+ Gold","Modularity":"Fully Modular","Fan Size":"135mm","Form Factor":"ATX","Warranty":"10 Years"}'::jsonb),

  (gen_random_uuid(), 'Seasonic Focus GX-750 750W 80+ Gold', 'Compact and reliable 750W PSU. Perfect for mid-range gaming builds.', 109.99,
    ARRAY['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800'],
    55, 'regular', true, 'a2000000-0000-0000-0000-000000000004',
    '{"Wattage":"750W","Efficiency":"80+ Gold","Modularity":"Fully Modular","Fan Size":"120mm","Form Factor":"ATX","Warranty":"10 Years"}'::jsonb),

  (gen_random_uuid(), 'be quiet! Dark Power 13 1000W 80+ Titanium', 'Premium titanium-rated PSU. Whisper-quiet operation with frameless fan technology.', 269.99,
    ARRAY['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800'],
    10, 'regular', true, 'a2000000-0000-0000-0000-000000000004',
    '{"Wattage":"1000W","Efficiency":"80+ Titanium","Modularity":"Fully Modular","Fan Size":"135mm","Form Factor":"ATX","Warranty":"10 Years"}'::jsonb);

-- ============================================================
-- PRODUCTS: Storage (SSD/HDD)
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'Samsung 990 Pro 2TB NVMe M.2 SSD', 'Blazing fast Gen4 NVMe SSD with up to 7,450 MB/s read speeds. Ideal for gaming and creative work.', 169.99,
    ARRAY['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    45, 'regular', true, 'a2000000-0000-0000-0000-000000000005',
    '{"Capacity":"2 TB","Interface":"PCIe 4.0 NVMe M.2","Read Speed":"7,450 MB/s","Write Speed":"6,900 MB/s","Form Factor":"M.2 2280","Endurance":"1,200 TBW"}'::jsonb),

  (gen_random_uuid(), 'WD Black SN850X 1TB NVMe M.2 SSD', 'High-performance NVMe SSD designed for gamers. Game Mode 2.0 for predictive loading.', 89.99,
    ARRAY['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    65, 'regular', true, 'a2000000-0000-0000-0000-000000000005',
    '{"Capacity":"1 TB","Interface":"PCIe 4.0 NVMe M.2","Read Speed":"7,300 MB/s","Write Speed":"6,300 MB/s","Form Factor":"M.2 2280","Endurance":"600 TBW"}'::jsonb),

  (gen_random_uuid(), 'Seagate Barracuda 4TB 3.5" HDD', 'Reliable mass storage. Perfect for games library, media files & backups.', 79.99,
    ARRAY['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    50, 'regular', true, 'a2000000-0000-0000-0000-000000000005',
    '{"Capacity":"4 TB","Interface":"SATA III 6Gb/s","RPM":"5400 RPM","Cache":"256 MB","Form Factor":"3.5 inch"}'::jsonb),

  (gen_random_uuid(), 'Crucial T700 2TB Gen5 NVMe M.2 SSD', 'Next-gen PCIe 5.0 NVMe SSD. Extreme 12,400 MB/s sequential read speeds.', 219.99,
    ARRAY['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    12, 'regular', true, 'a2000000-0000-0000-0000-000000000005',
    '{"Capacity":"2 TB","Interface":"PCIe 5.0 NVMe M.2","Read Speed":"12,400 MB/s","Write Speed":"11,800 MB/s","Form Factor":"M.2 2280","Endurance":"1,200 TBW"}'::jsonb);

-- ============================================================
-- PRODUCTS: Motherboards
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'ASUS ROG Maximus Z790 Hero', 'Premium Intel Z790 motherboard. WiFi 6E, Thunderbolt 4, PCIe 5.0, DDR5 support with aggressive VRM design.', 629.99,
    ARRAY['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    10, 'regular', true, 'a2000000-0000-0000-0000-000000000006',
    '{"Socket":"LGA 1700","Chipset":"Intel Z790","Form Factor":"ATX","Memory":"DDR5, up to 7800MHz","PCIe":"5.0 x16","WiFi":"WiFi 6E","USB":"Thunderbolt 4"}'::jsonb),

  (gen_random_uuid(), 'MSI MAG B760M Mortar WiFi', 'Feature-rich micro-ATX board at a great price. Perfect for compact gaming builds.', 159.99,
    ARRAY['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    35, 'regular', true, 'a2000000-0000-0000-0000-000000000006',
    '{"Socket":"LGA 1700","Chipset":"Intel B760","Form Factor":"Micro-ATX","Memory":"DDR5, up to 7000MHz","PCIe":"4.0 x16","WiFi":"WiFi 6E","M.2 Slots":"2"}'::jsonb),

  (gen_random_uuid(), 'Gigabyte X670E AORUS Master', 'Enthusiast-grade AMD AM5 motherboard with PCIe 5.0, quad M.2, and premium audio.', 449.99,
    ARRAY['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    14, 'regular', true, 'a2000000-0000-0000-0000-000000000006',
    '{"Socket":"AM5","Chipset":"AMD X670E","Form Factor":"ATX","Memory":"DDR5, up to 8000MHz","PCIe":"5.0 x16","WiFi":"WiFi 6E","M.2 Slots":"4"}'::jsonb),

  (gen_random_uuid(), 'ASRock B650M Pro RS WiFi', 'Budget-friendly AM5 motherboard. Solid VRM, WiFi included, M.2 support — amazing value.', 129.99,
    ARRAY['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    45, 'regular', true, 'a2000000-0000-0000-0000-000000000006',
    '{"Socket":"AM5","Chipset":"AMD B650","Form Factor":"Micro-ATX","Memory":"DDR5, up to 7200MHz","PCIe":"4.0 x16","WiFi":"WiFi 6","M.2 Slots":"2"}'::jsonb);

-- ============================================================
-- PRODUCTS: Cases
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'NZXT H7 Flow', 'Premium mid-tower with excellent airflow. Perforated front panel, tool-less design, clean cable management.', 129.99,
    ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    30, 'regular', true, 'a2000000-0000-0000-0000-000000000007',
    '{"Type":"Mid Tower","Form Factor":"ATX, Micro-ATX, Mini-ITX","Drive Bays":"2x 3.5\", 2x 2.5\"","Fan Support":"Up to 10 fans","Radiator":"Up to 360mm top, 360mm front","Material":"Steel, Tempered Glass"}'::jsonb),

  (gen_random_uuid(), 'Corsair 4000D Airflow', 'Best-selling airflow case. Proven thermal design, spacious interior, included fans.', 104.99,
    ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    55, 'regular', true, 'a2000000-0000-0000-0000-000000000007',
    '{"Type":"Mid Tower","Form Factor":"ATX, Micro-ATX, Mini-ITX","Drive Bays":"2x 3.5\", 2x 2.5\"","Fan Support":"Up to 10 fans","Radiator":"Up to 360mm front","Material":"Steel, Tempered Glass"}'::jsonb),

  (gen_random_uuid(), 'Lian Li O11 Dynamic EVO', 'Iconic dual-chamber design. Ultimate flexibility for custom loops and extreme builds.', 169.99,
    ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    18, 'regular', true, 'a2000000-0000-0000-0000-000000000007',
    '{"Type":"Mid Tower","Form Factor":"ATX, E-ATX, Micro-ATX, Mini-ITX","Drive Bays":"4x 2.5\", 2x 3.5\"","Fan Support":"Up to 13 fans","Radiator":"Up to 360mm top, side, bottom","Material":"Aluminum, Tempered Glass"}'::jsonb),

  (gen_random_uuid(), 'Fractal Design North', 'Elegant design with real wood & mesh front panel. Whisper-quiet thermals with sophisticated aesthetics.', 139.99,
    ARRAY['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    22, 'regular', true, 'a2000000-0000-0000-0000-000000000007',
    '{"Type":"Mid Tower","Form Factor":"ATX, Micro-ATX, Mini-ITX","Drive Bays":"2x 3.5\", 4x 2.5\"","Fan Support":"Up to 8 fans","Radiator":"Up to 360mm top, 280mm front","Material":"Steel, Wood, Mesh"}'::jsonb);

-- ============================================================
-- PRODUCTS: Cooling
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'NZXT Kraken X73 RGB 360mm AIO', 'Premium 360mm all-in-one liquid cooler with customizable LCD display and RGB fans.', 179.99,
    ARRAY['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    20, 'regular', true, 'a2000000-0000-0000-0000-000000000008',
    '{"Type":"AIO Liquid Cooler","Radiator":"360mm","Fans":"3x 120mm RGB","Socket":"LGA 1700, AM5, AM4","Pump Speed":"800-2800 RPM","Noise Level":"21-36 dBA"}'::jsonb),

  (gen_random_uuid(), 'Noctua NH-D15 chromax.black', 'Legendary dual-tower air cooler. Unmatched quiet cooling for high-end CPUs. All-black design.', 109.99,
    ARRAY['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    25, 'regular', true, 'a2000000-0000-0000-0000-000000000008',
    '{"Type":"Air Cooler","Height":"165mm","Fans":"2x NF-A15 (140mm)","Socket":"LGA 1700, AM5, AM4","TDP Rating":"250W+","Noise Level":"19.2-24.6 dBA"}'::jsonb),

  (gen_random_uuid(), 'Corsair iCUE H150i Elite LCD 360mm', 'Premium AIO with IPS LCD pump head display. Show custom images, GIFs, and system stats.', 249.99,
    ARRAY['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    12, 'regular', true, 'a2000000-0000-0000-0000-000000000008',
    '{"Type":"AIO Liquid Cooler","Radiator":"360mm","Fans":"3x 120mm AF RGB Elite","Socket":"LGA 1700, AM5, AM4","Display":"2.1\" IPS LCD","Noise Level":"10-34 dBA"}'::jsonb),

  (gen_random_uuid(), 'be quiet! Dark Rock Pro 5', 'Silent high-end air cooler with 7 heat pipes. Exceptional cooling with near-silent operation.', 89.99,
    ARRAY['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    38, 'regular', true, 'a2000000-0000-0000-0000-000000000008',
    '{"Type":"Air Cooler","Height":"168mm","Fans":"1x Silent Wings 4 (120mm) + 1x (135mm)","Socket":"LGA 1700, AM5, AM4","TDP Rating":"270W","Noise Level":"12.8-24.3 dBA"}'::jsonb);

-- ============================================================
-- PRODUCTS: Monitors & Displays
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'ASUS ROG Swift PG27AQN 27" 360Hz IPS', 'Ultimate esports monitor. 1440p at 360Hz with NVIDIA G-Sync and 1ms response time.', 799.99,
    ARRAY['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800'],
    10, 'regular', true, 'a1000000-0000-0000-0000-000000000002',
    '{"Size":"27 inch","Resolution":"2560x1440 (QHD)","Refresh Rate":"360 Hz","Panel":"IPS","Response Time":"1ms GTG","Sync":"NVIDIA G-Sync","HDR":"HDR600"}'::jsonb),

  (gen_random_uuid(), 'Samsung Odyssey G9 49" DQHD Curved', 'Ultra-wide 49" curved gaming monitor. Dual QHD resolution with 240Hz and 1ms response.', 1099.99,
    ARRAY['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800'],
    6, 'regular', true, 'a1000000-0000-0000-0000-000000000002',
    '{"Size":"49 inch","Resolution":"5120x1440 (DQHD)","Refresh Rate":"240 Hz","Panel":"VA","Response Time":"1ms GTG","Curve":"1000R","HDR":"HDR1000"}'::jsonb),

  (gen_random_uuid(), 'Dell UltraSharp U2723QE 27" 4K USB-C', 'Professional 4K monitor with USB-C hub. Factory-calibrated colors, perfect for creatives.', 529.99,
    ARRAY['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800'],
    20, 'regular', true, 'a1000000-0000-0000-0000-000000000002',
    '{"Size":"27 inch","Resolution":"3840x2160 (4K)","Refresh Rate":"60 Hz","Panel":"IPS Black","Response Time":"5ms","USB-C":"90W Power Delivery","Color":"98% DCI-P3"}'::jsonb);

-- ============================================================
-- PRODUCTS: Peripherals
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'Logitech G Pro X Superlight 2', 'Ultra-lightweight wireless gaming mouse. 60g weight, HERO 2 sensor with 44K DPI.', 159.99,
    ARRAY['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800'],
    40, 'regular', true, 'a1000000-0000-0000-0000-000000000003',
    '{"Type":"Wireless Gaming Mouse","Weight":"60g","Sensor":"HERO 2 (44K DPI)","Battery":"95 hours","Polling Rate":"4000 Hz (wireless)","Switches":"Optical"}'::jsonb),

  (gen_random_uuid(), 'Corsair K100 RGB Mechanical Keyboard', 'Flagship mechanical keyboard with OPX optical switches, iCUE wheel, and premium build.', 229.99,
    ARRAY['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800'],
    18, 'regular', true, 'a1000000-0000-0000-0000-000000000003',
    '{"Type":"Mechanical Keyboard","Switches":"Corsair OPX (optical)","Layout":"Full-size","Backlighting":"Per-key RGB","Polling Rate":"4000 Hz","Media":"iCUE Control Wheel"}'::jsonb),

  (gen_random_uuid(), 'SteelSeries Arctis Nova Pro Wireless', 'Premium wireless gaming headset with active noise cancellation and dual-wireless connectivity.', 349.99,
    ARRAY['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800'],
    15, 'regular', true, 'a1000000-0000-0000-0000-000000000003',
    '{"Type":"Wireless Gaming Headset","Driver":"40mm Neodymium","Battery":"22 hours (ANC on)","ANC":"Active Noise Cancellation","Connectivity":"2.4GHz + Bluetooth","Mic":"ClearCast Gen 2 (retractable)"}'::jsonb);

-- ============================================================
-- PRODUCTS: Networking
-- ============================================================
INSERT INTO public.products (id, name, description, price, image_urls, stock_quantity, product_type, is_active, category_id, specifications) VALUES
  (gen_random_uuid(), 'ASUS ROG Rapture GT-AXE16000 WiFi 6E Router', 'Quad-band WiFi 6E gaming router. 16000 Mbps combined speed with AiMesh support.', 599.99,
    ARRAY['https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800'],
    8, 'regular', true, 'a1000000-0000-0000-0000-000000000004',
    '{"Type":"WiFi 6E Router","Speed":"16000 Mbps (combined)","Bands":"Quad-Band","Ports":"2.5G WAN + 10G SFP+","Coverage":"5,500 sq ft","Processor":"2.0 GHz Quad-Core"}'::jsonb),

  (gen_random_uuid(), 'TP-Link Archer AXE75 WiFi 6E Router', 'Affordable WiFi 6E router with tri-band support. Great value for high-speed home networking.', 169.99,
    ARRAY['https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800'],
    30, 'regular', true, 'a1000000-0000-0000-0000-000000000004',
    '{"Type":"WiFi 6E Router","Speed":"5400 Mbps (combined)","Bands":"Tri-Band","Ports":"1x Gigabit WAN, 4x Gigabit LAN","Coverage":"2,500 sq ft","Processor":"1.7 GHz Quad-Core"}'::jsonb);
