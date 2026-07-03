-- Create test seller profiles first
INSERT INTO public.profiles (id, user_id, full_name, role)
VALUES 
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000001', 'TechGuru Store', 'seller'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000002', 'Gaming Paradise', 'seller'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000003', 'PC Components Plus', 'seller'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000004', 'Elite Builds', 'seller'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000005', 'Budget PC Shop', 'seller'),
  (gen_random_uuid(), '00000000-0000-0000-0000-000000000006', 'Pro Workstation Co', 'seller');

-- Now insert PC build marketplace listings using the seller profiles
INSERT INTO public.marketplace_listings (id, seller_id, title, description, price, image_urls, location, condition, status, category_id)
VALUES
  -- High-end gaming builds ($3000+)
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000001',
    'i9-14900K | RTX 4090 | 32GB RAM | 2TB NVMe',
    'Top-tier 4K gaming + creator build. Intel Core i9-14900K, NVIDIA RTX 4090, 32GB DDR5, 2TB Gen4 NVMe, 360mm AIO, high-airflow case.',
    3999.00,
    array[
      'https://images.unsplash.com/photo-1591488320449-011701bb6702?w=1600',
      'https://images.unsplash.com/photo-1544731612-de7f96afe55f?w=1600'
    ],
    'NY, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000002',
    'Ryzen 9 7950X3D | RTX 4080 SUPER | 64GB RAM | 2TB NVMe',
    'Ultimate gaming with 3D V-Cache. Perfect for high-FPS 1440p/4K. Quiet cooling, premium PSU, WiFi 6E, Windows 11 Pro.',
    3499.00,
    array[
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1600',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=1600'
    ],
    'SF, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000003',
    'i9-13900K | RTX 4090 | 64GB RAM | 4TB NVMe',
    'Extreme workstation build. Perfect for content creation, streaming, and 4K gaming. Custom liquid cooling, 1000W PSU.',
    4299.00,
    array[
      'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=1600'
    ],
    'TX, USA',
    'new',
    'approved',
    null
  ),
  
  -- Mid-high range builds ($2000-$3000)
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000001',
    'i7-13700K | RTX 4070 Ti | 32GB RAM | 1TB NVMe',
    'Balanced performance for gaming + streaming. Fast DDR5, 240mm AIO, mesh case for great thermals, RGB sync.',
    2299.00,
    array[
      'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?w=1600'
    ],
    'LA, USA',
    'like_new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000002',
    'Ryzen 7 7800X3D | RTX 4070 | 32GB RAM | 1TB NVMe',
    'Best price-to-performance gaming build. Excellent 1440p performance, quiet operation, compact ATX case.',
    1899.00,
    array[
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600'
    ],
    'Remote',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000004',
    'i5-13600K | RTX 4070 Ti SUPER | 32GB RAM | 2TB NVMe',
    'Great 1440p gaming performance. Intel 13th gen, fast DDR5, premium motherboard, RGB lighting throughout.',
    2199.00,
    array[
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1600'
    ],
    'FL, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000003',
    'Ryzen 9 7900X | RTX 4070 SUPER | 32GB RAM | 1TB NVMe',
    'Content creator special. 12-core CPU perfect for video editing, streaming, and gaming. WiFi 6E included.',
    2399.00,
    array[
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1600'
    ],
    'WA, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000001',
    'i7-12700K | RTX 4080 | 32GB RAM | 2TB NVMe',
    'Solid 4K gaming build. Previous gen Intel with current gen GPU for great value. Premium cooling included.',
    2699.00,
    array[
      'https://images.unsplash.com/photo-1518457607834-423bbd2ff2d5?w=1600'
    ],
    'IL, USA',
    'like_new',
    'approved',
    null
  ),

  -- Mid-range builds ($1200-$2000)  
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000002',
    'Ryzen 7 7700X | RTX 4060 Ti | 16GB RAM | 1TB NVMe',
    'Perfect 1440p gaming setup. Great for esports and AAA titles. Clean cable management, tempered glass.',
    1599.00,
    array[
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1600'
    ],
    'OH, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'i5-13400F | RTX 4070 | 32GB RAM | 1TB NVMe',
    'Great value gaming build. Intel 13th gen 6-core, RTX 4070 for excellent 1440p gaming, fast DDR5.',
    1799.00,
    array[
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=1600'
    ],
    'MI, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000004',
    'Ryzen 5 7600X | RTX 4060 Ti | 16GB RAM | 500GB NVMe',
    'Compact gaming build. Perfect for 1080p high refresh rate gaming. Small form factor, big performance.',
    1399.00,
    array[
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1600'
    ],
    'AZ, USA',
    'like_new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'i7-12700F | RTX 4060 | 16GB RAM | 1TB NVMe',
    'Reliable gaming workhorse. Intel 12th gen with RTX 4060, great for 1080p/1440p gaming.',
    1499.00,
    array[
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=1600'
    ],
    'NC, USA',
    'good',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000002',
    'Ryzen 7 5800X3D | RTX 3080 | 32GB RAM | 1TB NVMe',
    'Previous gen powerhouse. Still excellent for 1440p gaming with 3D V-Cache technology.',
    1699.00,
    array[
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1600'
    ],
    'VA, USA',
    'good',
    'approved',
    null
  ),

  -- Budget-friendly builds ($800-$1200)
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'Ryzen 5 7600 | RTX 4060 | 16GB RAM | 500GB NVMe',
    'Great entry-level gaming build. Perfect for 1080p gaming at high settings. Upgradeable platform.',
    1199.00,
    array[
      'https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=1600'
    ],
    'CO, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'i5-12400F | RTX 3060 Ti | 16GB RAM | 500GB NVMe',
    'Solid 1080p/1440p gaming. Great price-to-performance ratio with room for future upgrades.',
    999.00,
    array[
      'https://images.unsplash.com/photo-1562976540-10de7eb00ca5?w=1600'
    ],
    'OR, USA',
    'good',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'Ryzen 5 5600X | RTX 3070 | 16GB RAM | 500GB NVMe',
    'Proven gaming combo. AMD 5600X with RTX 3070 delivers excellent 1440p performance.',
    1099.00,
    array[
      'https://images.unsplash.com/photo-1574053759529-13dd84d72e4c?w=1600'
    ],
    'NV, USA',
    'good',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'i5-11400F | RTX 3060 | 16GB RAM | 500GB NVMe',
    'Budget gaming build. Great for 1080p gaming with high settings. Includes WiFi and Bluetooth.',
    899.00,
    array[
      'https://images.unsplash.com/photo-1580234898757-afe6e901f65a?w=1600'
    ],
    'UT, USA',
    'good',
    'approved',
    null
  ),

  -- Compact/Special builds
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000004',
    'i7-13700 | RTX 4070 | 32GB RAM | 1TB NVMe | Mini-ITX',
    'Ultra-compact powerhouse. Mini-ITX build with full-size performance. Perfect for small spaces.',
    2099.00,
    array[
      'https://images.unsplash.com/photo-1596276020587-58412d24d314?w=1600'
    ],
    'CA, USA',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000006',
    'Ryzen 9 7900 | RTX 4060 | 64GB RAM | 2TB NVMe | Workstation',
    'Content creation workstation. Massive RAM for video editing, 3D rendering, and development work.',
    2299.00,
    array[
      'https://images.unsplash.com/photo-1587613990653-dfede7e718f0?w=1600'
    ],
    'MA, USA',
    'like_new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000001',
    'i5-13600KF | RTX 4050 | 16GB RAM | 1TB NVMe | RGB Special',
    'RGB showcase build. Synchronized lighting throughout, tempered glass panels, performance meets style.',
    1399.00,
    array[
      'https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=1600'
    ],
    'GA, USA',
    'new',
    'approved',
    null
  ),

  -- High-value used builds
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000003',
    'i7-10700K | RTX 3080 Ti | 32GB RAM | 1TB NVMe',
    'Previous gen flagship combo. Still crushes 1440p/4K gaming. Great value for high-end performance.',
    1599.00,
    array[
      'https://images.unsplash.com/photo-1518457607834-423bbd2ff2d5?w=1600'
    ],
    'MN, USA',
    'good',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000002',
    'Ryzen 7 5700X | RTX 3070 Ti | 16GB RAM | 1TB NVMe',
    'Solid AM4 platform build. Great for gaming and productivity. Easy upgrade path available.',
    1299.00,
    array[
      'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1600'
    ],
    'WI, USA',
    'good',
    'approved',
    null
  ),

  -- Server/Special purpose builds  
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000006',
    'i9-12900 | Quadro RTX 4000 | 64GB RAM | 4TB NVMe | Pro',
    'Professional workstation. CAD, rendering, AI workloads. ECC RAM compatible motherboard.',
    3299.00,
    array[
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1600'
    ],
    'NJ, USA',
    'like_new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'Ryzen 5 5600G | Integrated Graphics | 16GB RAM | 500GB NVMe',
    'Budget office build. No discrete GPU needed. Perfect for productivity, web browsing, light gaming.',
    599.00,
    array[
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=1600'
    ],
    'IN, USA',
    'good',
    'approved',
    null
  ),

  -- Ultra budget options
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'i3-12100F | GTX 1660 SUPER | 16GB RAM | 500GB NVMe',
    'Entry gaming build. Great for esports titles and older AAA games at 1080p.',
    749.00,
    array[
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=1600'  
    ],
    'KY, USA',
    'fair',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'Ryzen 5 4600G | Integrated Graphics | 8GB RAM | 256GB NVMe',
    'Ultra budget build. Perfect for basic computing, streaming, and casual gaming.',
    399.00,
    array[
      'https://images.unsplash.com/photo-1574053759529-13dd84d72e4c?w=1600'
    ],
    'TN, USA',
    'good',
    'approved',
    null
  ),

  -- Gaming laptop alternatives
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000004',
    'i5-13400F | RTX 4070 SUPER | 16GB RAM | 1TB NVMe | Portable',
    'Desktop replacement build. Compact case with handle, portable gaming powerhouse.',
    1999.00,
    array[
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=1600'
    ],
    'CT, USA',
    'new',
    'approved',
    null
  ),

  -- Creator focused builds  
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000006',
    'Ryzen 9 7950X | RTX 4080 | 128GB RAM | 8TB NVMe | Creator',
    'Ultimate creator workstation. Massive storage and RAM for video editing, 3D work, and streaming.',
    4799.00,
    array[
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1600'
    ],
    'Remote',
    'new',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000003',
    'i7-13700KF | RTX 4060 Ti | 32GB RAM | 2TB NVMe | Streaming',
    'Dedicated streaming build. Optimized for content creation with fast encoding and plenty of storage.',
    1899.00,
    array[
      'https://images.unsplash.com/photo-1518457607834-423bbd2ff2d5?w=1600'
    ],
    'MD, USA',
    'new',
    'approved',
    null
  ),

  -- Additional builds to reach 30 total
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000001',
    'i9-11900K | RTX 3090 | 64GB RAM | 2TB NVMe | Legacy Flagship',
    'Previous generation flagship. Still powerful for 4K gaming and content creation. Premium cooling.',
    2199.00,
    array[
      'https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1600'
    ],
    'WV, USA',
    'good',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000005',
    'Ryzen 3 4300G | Integrated Graphics | 8GB RAM | 500GB SSD',
    'Basic productivity build. Perfect for office work, web browsing, and light tasks.',
    449.00,
    array[
      'https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=1600'
    ],
    'DE, USA',
    'fair',
    'approved',
    null
  ),
  (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000004',
    'i5-13500 | RTX 4060 SUPER | 32GB RAM | 1TB NVMe | Balanced Pro',
    'Professional balanced build. Great for productivity and gaming. Excellent multitasking performance.',
    1649.00,
    array[
      'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=1600'
    ],
    'AL, USA',
    'new',
    'approved',
    null
  );