// ============================================================
// TechStore — Static Categories & Products Data
// All data is hardcoded here for frontend-only usage.
// ============================================================

export interface StaticCategory {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
  is_active: boolean;
  parent_id: string | null;
}

export interface StaticProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  image_urls: string[];
  stock_quantity: number;
  product_type: 'regular' | 'prebuild';
  is_active: boolean;
  category_id: string;
  specifications: Record<string, string>;
  categories?: { name: string };
}

// ============================================================
// CATEGORIES
// ============================================================
export const CATEGORIES: StaticCategory[] = [
  // ── Parent Categories ──
  {
    id: 'cat-computer-builds',
    name: 'Computer Builds',
    description: 'Everything you need to build your dream PC — components, parts & accessories',
    image_url: null,
    is_active: true,
    parent_id: null,
  },
  {
    id: 'cat-monitors',
    name: 'Monitors & Displays',
    description: 'Gaming, professional & ultra-wide monitors for every setup',
    image_url: null,
    is_active: true,
    parent_id: null,
  },
  {
    id: 'cat-peripherals',
    name: 'Peripherals',
    description: 'Keyboards, mice, headsets & accessories',
    image_url: null,
    is_active: true,
    parent_id: null,
  },
  {
    id: 'cat-networking',
    name: 'Networking',
    description: 'Routers, switches, adapters & network accessories',
    image_url: null,
    is_active: true,
    parent_id: null,
  },

  // ── Sub-Categories (under Computer Builds) ──
  {
    id: 'cat-cpu',
    name: 'Processors (CPU)',
    description: 'Intel & AMD processors for gaming, workstation & everyday use',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
  {
    id: 'cat-gpu',
    name: 'Graphics Cards (GPU)',
    description: 'NVIDIA GeForce & AMD Radeon graphics cards',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
  {
    id: 'cat-ram',
    name: 'RAM / Memory',
    description: 'DDR4 & DDR5 desktop memory kits',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
  {
    id: 'cat-psu',
    name: 'Power Supply (PSU)',
    description: 'Reliable power supplies from top brands',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
  {
    id: 'cat-storage',
    name: 'Storage (SSD/HDD)',
    description: 'NVMe SSDs, SATA SSDs & hard drives',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
  {
    id: 'cat-motherboard',
    name: 'Motherboards',
    description: 'Intel & AMD motherboards — ATX, Micro-ATX, Mini-ITX',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
  {
    id: 'cat-cases',
    name: 'Cases',
    description: 'PC cases — full tower, mid tower & compact',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
  {
    id: 'cat-cooling',
    name: 'Cooling',
    description: 'Air coolers, AIO liquid coolers & case fans',
    image_url: null,
    is_active: true,
    parent_id: 'cat-computer-builds',
  },
];

// ============================================================
// PRODUCTS
// ============================================================
export const PRODUCTS: StaticProduct[] = [
  // ────────────────────────────────────────────
  // Processors (CPU)
  // ────────────────────────────────────────────
  {
    id: 'prod-cpu-001',
    name: 'Intel Core i9-14900K',
    description: 'Flagship 24-core (8P+16E) desktop processor with up to 6.0 GHz boost clock. Unlocked for overclocking. Best for extreme gaming & content creation.',
    price: 589.99,
    image_urls: ['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800'],
    stock_quantity: 25,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cpu',
    specifications: { Cores: '24 (8P + 16E)', Threads: '32', 'Base Clock': '3.2 GHz', 'Boost Clock': '6.0 GHz', Socket: 'LGA 1700', TDP: '125W', Cache: '36 MB L3' },
    categories: { name: 'Processors (CPU)' },
  },
  {
    id: 'prod-cpu-002',
    name: 'AMD Ryzen 9 7950X3D',
    description: 'The ultimate gaming processor with 3D V-Cache technology. 16 cores, 32 threads. Unmatched gaming performance.',
    price: 549.99,
    image_urls: ['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800'],
    stock_quantity: 18,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cpu',
    specifications: { Cores: '16', Threads: '32', 'Base Clock': '4.2 GHz', 'Boost Clock': '5.7 GHz', Socket: 'AM5', TDP: '120W', Cache: '128 MB (L2+L3)' },
    categories: { name: 'Processors (CPU)' },
  },
  {
    id: 'prod-cpu-003',
    name: 'Intel Core i7-14700K',
    description: 'High-performance 20-core processor. Excellent for gaming, streaming & multitasking. Unlocked.',
    price: 409.99,
    image_urls: ['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800'],
    stock_quantity: 32,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cpu',
    specifications: { Cores: '20 (8P + 12E)', Threads: '28', 'Base Clock': '3.4 GHz', 'Boost Clock': '5.6 GHz', Socket: 'LGA 1700', TDP: '125W', Cache: '33 MB L3' },
    categories: { name: 'Processors (CPU)' },
  },
  {
    id: 'prod-cpu-004',
    name: 'AMD Ryzen 7 7800X3D',
    description: 'Best price-to-performance gaming CPU with 3D V-Cache. 8 cores optimized for gaming workloads.',
    price: 349.99,
    image_urls: ['https://images.unsplash.com/photo-1555617981-dac3880eac6e?w=800'],
    stock_quantity: 40,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cpu',
    specifications: { Cores: '8', Threads: '16', 'Base Clock': '4.2 GHz', 'Boost Clock': '5.0 GHz', Socket: 'AM5', TDP: '120W', Cache: '96 MB (L2+L3)' },
    categories: { name: 'Processors (CPU)' },
  },
  {
    id: 'prod-cpu-005',
    name: 'Intel Core i5-14600K',
    description: 'Outstanding mid-range processor for gaming. 14 cores with excellent single-thread performance.',
    price: 319.99,
    image_urls: ['https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=800'],
    stock_quantity: 50,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cpu',
    specifications: { Cores: '14 (6P + 8E)', Threads: '20', 'Base Clock': '3.5 GHz', 'Boost Clock': '5.3 GHz', Socket: 'LGA 1700', TDP: '125W', Cache: '24 MB L3' },
    categories: { name: 'Processors (CPU)' },
  },

  // ────────────────────────────────────────────
  // Graphics Cards (GPU)
  // ────────────────────────────────────────────
  {
    id: 'prod-gpu-001',
    name: 'NVIDIA GeForce RTX 4090',
    description: 'The ultimate GPU for 4K gaming and AI workloads. 24GB GDDR6X, Ada Lovelace architecture. Unmatched performance.',
    price: 1599.99,
    image_urls: ['https://images.unsplash.com/photo-1591488320449-011701bb6702?w=800'],
    stock_quantity: 8,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-gpu',
    specifications: { GPU: 'AD102', VRAM: '24 GB GDDR6X', 'Boost Clock': '2.52 GHz', 'CUDA Cores': '16384', TDP: '450W', Interface: 'PCIe 4.0 x16' },
    categories: { name: 'Graphics Cards (GPU)' },
  },
  {
    id: 'prod-gpu-002',
    name: 'NVIDIA GeForce RTX 4080 SUPER',
    description: 'Premium 4K gaming GPU. 16GB GDDR6X with DLSS 3 and ray tracing support.',
    price: 999.99,
    image_urls: ['https://images.unsplash.com/photo-1591488320449-011701bb6702?w=800'],
    stock_quantity: 15,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-gpu',
    specifications: { GPU: 'AD103', VRAM: '16 GB GDDR6X', 'Boost Clock': '2.55 GHz', 'CUDA Cores': '10240', TDP: '320W', Interface: 'PCIe 4.0 x16' },
    categories: { name: 'Graphics Cards (GPU)' },
  },
  {
    id: 'prod-gpu-003',
    name: 'AMD Radeon RX 7900 XTX',
    description: 'AMD flagship GPU with 24GB GDDR6. Excellent for 4K gaming with competitive pricing.',
    price: 899.99,
    image_urls: ['https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800'],
    stock_quantity: 12,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-gpu',
    specifications: { GPU: 'Navi 31', VRAM: '24 GB GDDR6', 'Boost Clock': '2.5 GHz', 'Stream Processors': '6144', TDP: '355W', Interface: 'PCIe 4.0 x16' },
    categories: { name: 'Graphics Cards (GPU)' },
  },
  {
    id: 'prod-gpu-004',
    name: 'NVIDIA GeForce RTX 4070 Ti SUPER',
    description: 'Sweet spot for 1440p gaming. 16GB VRAM, excellent ray tracing and DLSS 3.',
    price: 799.99,
    image_urls: ['https://images.unsplash.com/photo-1591488320449-011701bb6702?w=800'],
    stock_quantity: 22,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-gpu',
    specifications: { GPU: 'AD103', VRAM: '16 GB GDDR6X', 'Boost Clock': '2.61 GHz', 'CUDA Cores': '8448', TDP: '285W', Interface: 'PCIe 4.0 x16' },
    categories: { name: 'Graphics Cards (GPU)' },
  },
  {
    id: 'prod-gpu-005',
    name: 'NVIDIA GeForce RTX 4060 Ti',
    description: 'Best value 1080p/1440p GPU. 8GB GDDR6 with full DLSS 3 and ray tracing support.',
    price: 399.99,
    image_urls: ['https://images.unsplash.com/photo-1587202372634-32705e3bf49c?w=800'],
    stock_quantity: 35,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-gpu',
    specifications: { GPU: 'AD106', VRAM: '8 GB GDDR6', 'Boost Clock': '2.54 GHz', 'CUDA Cores': '4352', TDP: '160W', Interface: 'PCIe 4.0 x16' },
    categories: { name: 'Graphics Cards (GPU)' },
  },

  // ────────────────────────────────────────────
  // RAM / Memory
  // ────────────────────────────────────────────
  {
    id: 'prod-ram-001',
    name: 'Corsair Vengeance DDR5 32GB (2x16GB) 6000MHz',
    description: 'High-performance DDR5 memory with Intel XMP 3.0 support. Optimized for Intel & AMD platforms.',
    price: 109.99,
    image_urls: ['https://images.unsplash.com/photo-1562976540-1502c2145186?w=800'],
    stock_quantity: 60,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-ram',
    specifications: { Capacity: '32 GB (2x16GB)', Type: 'DDR5', Speed: '6000 MHz', 'CAS Latency': 'CL36', Voltage: '1.35V', 'Form Factor': 'DIMM' },
    categories: { name: 'RAM / Memory' },
  },
  {
    id: 'prod-ram-002',
    name: 'G.Skill Trident Z5 RGB DDR5 32GB (2x16GB) 6400MHz',
    description: 'Premium RGB DDR5 memory kit. Stunning lighting with extreme performance for enthusiasts.',
    price: 139.99,
    image_urls: ['https://images.unsplash.com/photo-1562976540-1502c2145186?w=800'],
    stock_quantity: 30,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-ram',
    specifications: { Capacity: '32 GB (2x16GB)', Type: 'DDR5', Speed: '6400 MHz', 'CAS Latency': 'CL32', Voltage: '1.40V', 'Form Factor': 'DIMM', RGB: 'Yes' },
    categories: { name: 'RAM / Memory' },
  },
  {
    id: 'prod-ram-003',
    name: 'Kingston Fury Beast DDR5 16GB (2x8GB) 5600MHz',
    description: 'Affordable DDR5 kit for budget builds. Reliable performance with low-profile design.',
    price: 59.99,
    image_urls: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800'],
    stock_quantity: 80,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-ram',
    specifications: { Capacity: '16 GB (2x8GB)', Type: 'DDR5', Speed: '5600 MHz', 'CAS Latency': 'CL36', Voltage: '1.25V', 'Form Factor': 'DIMM' },
    categories: { name: 'RAM / Memory' },
  },
  {
    id: 'prod-ram-004',
    name: 'Corsair Dominator Platinum RGB DDR5 64GB (2x32GB)',
    description: 'Premium 64GB kit for creators & professionals. Patented Corsair DHX cooling technology.',
    price: 219.99,
    image_urls: ['https://images.unsplash.com/photo-1562976540-1502c2145186?w=800'],
    stock_quantity: 15,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-ram',
    specifications: { Capacity: '64 GB (2x32GB)', Type: 'DDR5', Speed: '5600 MHz', 'CAS Latency': 'CL36', Voltage: '1.25V', 'Form Factor': 'DIMM', RGB: 'Yes' },
    categories: { name: 'RAM / Memory' },
  },

  // ────────────────────────────────────────────
  // Power Supply (PSU)
  // ────────────────────────────────────────────
  {
    id: 'prod-psu-001',
    name: 'Corsair RM850x 850W 80+ Gold',
    description: 'Fully modular ATX power supply with 80+ Gold efficiency. Zero RPM fan mode for silent operation.',
    price: 139.99,
    image_urls: ['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    stock_quantity: 40,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-psu',
    specifications: { Wattage: '850W', Efficiency: '80+ Gold', Modularity: 'Fully Modular', 'Fan Size': '135mm', 'Form Factor': 'ATX', Warranty: '10 Years' },
    categories: { name: 'Power Supply (PSU)' },
  },
  {
    id: 'prod-psu-002',
    name: 'EVGA SuperNOVA 1000 G7 1000W 80+ Gold',
    description: 'High-wattage PSU for power-hungry builds. Fully modular with compact design.',
    price: 179.99,
    image_urls: ['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    stock_quantity: 20,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-psu',
    specifications: { Wattage: '1000W', Efficiency: '80+ Gold', Modularity: 'Fully Modular', 'Fan Size': '135mm', 'Form Factor': 'ATX', Warranty: '10 Years' },
    categories: { name: 'Power Supply (PSU)' },
  },
  {
    id: 'prod-psu-003',
    name: 'Seasonic Focus GX-750 750W 80+ Gold',
    description: 'Compact and reliable 750W PSU. Perfect for mid-range gaming builds.',
    price: 109.99,
    image_urls: ['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800'],
    stock_quantity: 55,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-psu',
    specifications: { Wattage: '750W', Efficiency: '80+ Gold', Modularity: 'Fully Modular', 'Fan Size': '120mm', 'Form Factor': 'ATX', Warranty: '10 Years' },
    categories: { name: 'Power Supply (PSU)' },
  },
  {
    id: 'prod-psu-004',
    name: 'be quiet! Dark Power 13 1000W 80+ Titanium',
    description: 'Premium titanium-rated PSU. Whisper-quiet operation with frameless fan technology.',
    price: 269.99,
    image_urls: ['https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800'],
    stock_quantity: 10,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-psu',
    specifications: { Wattage: '1000W', Efficiency: '80+ Titanium', Modularity: 'Fully Modular', 'Fan Size': '135mm', 'Form Factor': 'ATX', Warranty: '10 Years' },
    categories: { name: 'Power Supply (PSU)' },
  },

  // ────────────────────────────────────────────
  // Storage (SSD/HDD)
  // ────────────────────────────────────────────
  {
    id: 'prod-storage-001',
    name: 'Samsung 990 Pro 2TB NVMe M.2 SSD',
    description: 'Blazing fast Gen4 NVMe SSD with up to 7,450 MB/s read speeds. Ideal for gaming and creative work.',
    price: 169.99,
    image_urls: ['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    stock_quantity: 45,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-storage',
    specifications: { Capacity: '2 TB', Interface: 'PCIe 4.0 NVMe M.2', 'Read Speed': '7,450 MB/s', 'Write Speed': '6,900 MB/s', 'Form Factor': 'M.2 2280', Endurance: '1,200 TBW' },
    categories: { name: 'Storage (SSD/HDD)' },
  },
  {
    id: 'prod-storage-002',
    name: 'WD Black SN850X 1TB NVMe M.2 SSD',
    description: 'High-performance NVMe SSD designed for gamers. Game Mode 2.0 for predictive loading.',
    price: 89.99,
    image_urls: ['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    stock_quantity: 65,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-storage',
    specifications: { Capacity: '1 TB', Interface: 'PCIe 4.0 NVMe M.2', 'Read Speed': '7,300 MB/s', 'Write Speed': '6,300 MB/s', 'Form Factor': 'M.2 2280', Endurance: '600 TBW' },
    categories: { name: 'Storage (SSD/HDD)' },
  },
  {
    id: 'prod-storage-003',
    name: 'Seagate Barracuda 4TB 3.5" HDD',
    description: 'Reliable mass storage. Perfect for games library, media files & backups.',
    price: 79.99,
    image_urls: ['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    stock_quantity: 50,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-storage',
    specifications: { Capacity: '4 TB', Interface: 'SATA III 6Gb/s', RPM: '5400 RPM', Cache: '256 MB', 'Form Factor': '3.5 inch' },
    categories: { name: 'Storage (SSD/HDD)' },
  },
  {
    id: 'prod-storage-004',
    name: 'Crucial T700 2TB Gen5 NVMe M.2 SSD',
    description: 'Next-gen PCIe 5.0 NVMe SSD. Extreme 12,400 MB/s sequential read speeds.',
    price: 219.99,
    image_urls: ['https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=800'],
    stock_quantity: 12,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-storage',
    specifications: { Capacity: '2 TB', Interface: 'PCIe 5.0 NVMe M.2', 'Read Speed': '12,400 MB/s', 'Write Speed': '11,800 MB/s', 'Form Factor': 'M.2 2280', Endurance: '1,200 TBW' },
    categories: { name: 'Storage (SSD/HDD)' },
  },

  // ────────────────────────────────────────────
  // Motherboards
  // ────────────────────────────────────────────
  {
    id: 'prod-mb-001',
    name: 'ASUS ROG Maximus Z790 Hero',
    description: 'Premium Intel Z790 motherboard. WiFi 6E, Thunderbolt 4, PCIe 5.0, DDR5 support with aggressive VRM design.',
    price: 629.99,
    image_urls: ['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    stock_quantity: 10,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-motherboard',
    specifications: { Socket: 'LGA 1700', Chipset: 'Intel Z790', 'Form Factor': 'ATX', Memory: 'DDR5, up to 7800MHz', PCIe: '5.0 x16', WiFi: 'WiFi 6E', USB: 'Thunderbolt 4' },
    categories: { name: 'Motherboards' },
  },
  {
    id: 'prod-mb-002',
    name: 'MSI MAG B760M Mortar WiFi',
    description: 'Feature-rich micro-ATX board at a great price. Perfect for compact gaming builds.',
    price: 159.99,
    image_urls: ['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    stock_quantity: 35,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-motherboard',
    specifications: { Socket: 'LGA 1700', Chipset: 'Intel B760', 'Form Factor': 'Micro-ATX', Memory: 'DDR5, up to 7000MHz', PCIe: '4.0 x16', WiFi: 'WiFi 6E', 'M.2 Slots': '2' },
    categories: { name: 'Motherboards' },
  },
  {
    id: 'prod-mb-003',
    name: 'Gigabyte X670E AORUS Master',
    description: 'Enthusiast-grade AMD AM5 motherboard with PCIe 5.0, quad M.2, and premium audio.',
    price: 449.99,
    image_urls: ['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    stock_quantity: 14,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-motherboard',
    specifications: { Socket: 'AM5', Chipset: 'AMD X670E', 'Form Factor': 'ATX', Memory: 'DDR5, up to 8000MHz', PCIe: '5.0 x16', WiFi: 'WiFi 6E', 'M.2 Slots': '4' },
    categories: { name: 'Motherboards' },
  },
  {
    id: 'prod-mb-004',
    name: 'ASRock B650M Pro RS WiFi',
    description: 'Budget-friendly AM5 motherboard. Solid VRM, WiFi included, M.2 support — amazing value.',
    price: 129.99,
    image_urls: ['https://images.unsplash.com/photo-1518770660439-4636190af475?w=800'],
    stock_quantity: 45,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-motherboard',
    specifications: { Socket: 'AM5', Chipset: 'AMD B650', 'Form Factor': 'Micro-ATX', Memory: 'DDR5, up to 7200MHz', PCIe: '4.0 x16', WiFi: 'WiFi 6', 'M.2 Slots': '2' },
    categories: { name: 'Motherboards' },
  },

  // ────────────────────────────────────────────
  // Cases
  // ────────────────────────────────────────────
  {
    id: 'prod-case-001',
    name: 'NZXT H7 Flow',
    description: 'Premium mid-tower with excellent airflow. Perforated front panel, tool-less design, clean cable management.',
    price: 129.99,
    image_urls: ['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    stock_quantity: 30,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cases',
    specifications: { Type: 'Mid Tower', 'Form Factor': 'ATX, Micro-ATX, Mini-ITX', 'Fan Support': 'Up to 10 fans', Radiator: 'Up to 360mm top & front', Material: 'Steel, Tempered Glass' },
    categories: { name: 'Cases' },
  },
  {
    id: 'prod-case-002',
    name: 'Corsair 4000D Airflow',
    description: 'Best-selling airflow case. Proven thermal design, spacious interior, included fans.',
    price: 104.99,
    image_urls: ['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    stock_quantity: 55,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cases',
    specifications: { Type: 'Mid Tower', 'Form Factor': 'ATX, Micro-ATX, Mini-ITX', 'Fan Support': 'Up to 10 fans', Radiator: 'Up to 360mm front', Material: 'Steel, Tempered Glass' },
    categories: { name: 'Cases' },
  },
  {
    id: 'prod-case-003',
    name: 'Lian Li O11 Dynamic EVO',
    description: 'Iconic dual-chamber design. Ultimate flexibility for custom loops and extreme builds.',
    price: 169.99,
    image_urls: ['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    stock_quantity: 18,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cases',
    specifications: { Type: 'Mid Tower', 'Form Factor': 'ATX, E-ATX, Micro-ATX, Mini-ITX', 'Fan Support': 'Up to 13 fans', Radiator: 'Up to 360mm top, side, bottom', Material: 'Aluminum, Tempered Glass' },
    categories: { name: 'Cases' },
  },
  {
    id: 'prod-case-004',
    name: 'Fractal Design North',
    description: 'Elegant design with real wood & mesh front panel. Whisper-quiet thermals with sophisticated aesthetics.',
    price: 139.99,
    image_urls: ['https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800'],
    stock_quantity: 22,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cases',
    specifications: { Type: 'Mid Tower', 'Form Factor': 'ATX, Micro-ATX, Mini-ITX', 'Fan Support': 'Up to 8 fans', Radiator: 'Up to 360mm top, 280mm front', Material: 'Steel, Wood, Mesh' },
    categories: { name: 'Cases' },
  },

  // ────────────────────────────────────────────
  // Cooling
  // ────────────────────────────────────────────
  {
    id: 'prod-cool-001',
    name: 'NZXT Kraken X73 RGB 360mm AIO',
    description: 'Premium 360mm all-in-one liquid cooler with customizable LCD display and RGB fans.',
    price: 179.99,
    image_urls: ['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    stock_quantity: 20,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cooling',
    specifications: { Type: 'AIO Liquid Cooler', Radiator: '360mm', Fans: '3x 120mm RGB', Socket: 'LGA 1700, AM5, AM4', 'Pump Speed': '800-2800 RPM', 'Noise Level': '21-36 dBA' },
    categories: { name: 'Cooling' },
  },
  {
    id: 'prod-cool-002',
    name: 'Noctua NH-D15 chromax.black',
    description: 'Legendary dual-tower air cooler. Unmatched quiet cooling for high-end CPUs. All-black design.',
    price: 109.99,
    image_urls: ['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    stock_quantity: 25,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cooling',
    specifications: { Type: 'Air Cooler', Height: '165mm', Fans: '2x NF-A15 (140mm)', Socket: 'LGA 1700, AM5, AM4', 'TDP Rating': '250W+', 'Noise Level': '19.2-24.6 dBA' },
    categories: { name: 'Cooling' },
  },
  {
    id: 'prod-cool-003',
    name: 'Corsair iCUE H150i Elite LCD 360mm',
    description: 'Premium AIO with IPS LCD pump head display. Show custom images, GIFs, and system stats.',
    price: 249.99,
    image_urls: ['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    stock_quantity: 12,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cooling',
    specifications: { Type: 'AIO Liquid Cooler', Radiator: '360mm', Fans: '3x 120mm AF RGB Elite', Socket: 'LGA 1700, AM5, AM4', Display: '2.1" IPS LCD', 'Noise Level': '10-34 dBA' },
    categories: { name: 'Cooling' },
  },
  {
    id: 'prod-cool-004',
    name: 'be quiet! Dark Rock Pro 5',
    description: 'Silent high-end air cooler with 7 heat pipes. Exceptional cooling with near-silent operation.',
    price: 89.99,
    image_urls: ['https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=800'],
    stock_quantity: 38,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-cooling',
    specifications: { Type: 'Air Cooler', Height: '168mm', Fans: '1x 120mm + 1x 135mm Silent Wings 4', Socket: 'LGA 1700, AM5, AM4', 'TDP Rating': '270W', 'Noise Level': '12.8-24.3 dBA' },
    categories: { name: 'Cooling' },
  },

  // ────────────────────────────────────────────
  // Monitors & Displays
  // ────────────────────────────────────────────
  {
    id: 'prod-mon-001',
    name: 'ASUS ROG Swift PG27AQN 27" 360Hz IPS',
    description: 'Ultimate esports monitor. 1440p at 360Hz with NVIDIA G-Sync and 1ms response time.',
    price: 799.99,
    image_urls: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800'],
    stock_quantity: 10,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-monitors',
    specifications: { Size: '27 inch', Resolution: '2560x1440 (QHD)', 'Refresh Rate': '360 Hz', Panel: 'IPS', 'Response Time': '1ms GTG', Sync: 'NVIDIA G-Sync', HDR: 'HDR600' },
    categories: { name: 'Monitors & Displays' },
  },
  {
    id: 'prod-mon-002',
    name: 'Samsung Odyssey G9 49" DQHD Curved',
    description: 'Ultra-wide 49" curved gaming monitor. Dual QHD resolution with 240Hz and 1ms response.',
    price: 1099.99,
    image_urls: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800'],
    stock_quantity: 6,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-monitors',
    specifications: { Size: '49 inch', Resolution: '5120x1440 (DQHD)', 'Refresh Rate': '240 Hz', Panel: 'VA', 'Response Time': '1ms GTG', Curve: '1000R', HDR: 'HDR1000' },
    categories: { name: 'Monitors & Displays' },
  },
  {
    id: 'prod-mon-003',
    name: 'Dell UltraSharp U2723QE 27" 4K USB-C',
    description: 'Professional 4K monitor with USB-C hub. Factory-calibrated colors, perfect for creatives.',
    price: 529.99,
    image_urls: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800'],
    stock_quantity: 20,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-monitors',
    specifications: { Size: '27 inch', Resolution: '3840x2160 (4K)', 'Refresh Rate': '60 Hz', Panel: 'IPS Black', 'Response Time': '5ms', 'USB-C': '90W Power Delivery', Color: '98% DCI-P3' },
    categories: { name: 'Monitors & Displays' },
  },

  // ────────────────────────────────────────────
  // Peripherals
  // ────────────────────────────────────────────
  {
    id: 'prod-periph-001',
    name: 'Logitech G Pro X Superlight 2',
    description: 'Ultra-lightweight wireless gaming mouse. 60g weight, HERO 2 sensor with 44K DPI.',
    price: 159.99,
    image_urls: ['https://images.unsplash.com/photo-1527814050087-3793815479db?w=800'],
    stock_quantity: 40,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-peripherals',
    specifications: { Type: 'Wireless Gaming Mouse', Weight: '60g', Sensor: 'HERO 2 (44K DPI)', Battery: '95 hours', 'Polling Rate': '4000 Hz', Switches: 'Optical' },
    categories: { name: 'Peripherals' },
  },
  {
    id: 'prod-periph-002',
    name: 'Corsair K100 RGB Mechanical Keyboard',
    description: 'Flagship mechanical keyboard with OPX optical switches, iCUE wheel, and premium build.',
    price: 229.99,
    image_urls: ['https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=800'],
    stock_quantity: 18,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-peripherals',
    specifications: { Type: 'Mechanical Keyboard', Switches: 'Corsair OPX (optical)', Layout: 'Full-size', Backlighting: 'Per-key RGB', 'Polling Rate': '4000 Hz', Media: 'iCUE Control Wheel' },
    categories: { name: 'Peripherals' },
  },
  {
    id: 'prod-periph-003',
    name: 'SteelSeries Arctis Nova Pro Wireless',
    description: 'Premium wireless gaming headset with active noise cancellation and dual-wireless connectivity.',
    price: 349.99,
    image_urls: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800'],
    stock_quantity: 15,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-peripherals',
    specifications: { Type: 'Wireless Gaming Headset', Driver: '40mm Neodymium', Battery: '22 hours (ANC on)', ANC: 'Active Noise Cancellation', Connectivity: '2.4GHz + Bluetooth', Mic: 'ClearCast Gen 2' },
    categories: { name: 'Peripherals' },
  },

  // ────────────────────────────────────────────
  // Networking
  // ────────────────────────────────────────────
  {
    id: 'prod-net-001',
    name: 'ASUS ROG Rapture GT-AXE16000 WiFi 6E Router',
    description: 'Quad-band WiFi 6E gaming router. 16000 Mbps combined speed with AiMesh support.',
    price: 599.99,
    image_urls: ['https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800'],
    stock_quantity: 8,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-networking',
    specifications: { Type: 'WiFi 6E Router', Speed: '16000 Mbps (combined)', Bands: 'Quad-Band', Ports: '2.5G WAN + 10G SFP+', Coverage: '5,500 sq ft', Processor: '2.0 GHz Quad-Core' },
    categories: { name: 'Networking' },
  },
  {
    id: 'prod-net-002',
    name: 'TP-Link Archer AXE75 WiFi 6E Router',
    description: 'Affordable WiFi 6E router with tri-band support. Great value for high-speed home networking.',
    price: 169.99,
    image_urls: ['https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800'],
    stock_quantity: 30,
    product_type: 'regular',
    is_active: true,
    category_id: 'cat-networking',
    specifications: { Type: 'WiFi 6E Router', Speed: '5400 Mbps (combined)', Bands: 'Tri-Band', Ports: '1x Gigabit WAN, 4x Gigabit LAN', Coverage: '2,500 sq ft', Processor: '1.7 GHz Quad-Core' },
    categories: { name: 'Networking' },
  },
];

// ============================================================
// HELPER FUNCTIONS
// ============================================================

/** Get all active categories */
export const getCategories = (): StaticCategory[] => {
  return CATEGORIES.filter(c => c.is_active);
};

/** Get child categories of a parent */
export const getChildCategories = (parentId: string): StaticCategory[] => {
  return CATEGORIES.filter(c => c.parent_id === parentId && c.is_active);
};

/** Get all child category IDs for a parent (for filtering products) */
export const getChildCategoryIds = (parentId: string): string[] => {
  return CATEGORIES.filter(c => c.parent_id === parentId && c.is_active).map(c => c.id);
};

/** Get products (with optional filters) */
export const getProducts = (filters?: {
  categoryId?: string | null;
  productType?: 'regular' | 'prebuild';
  searchQuery?: string;
}): StaticProduct[] => {
  let filtered = PRODUCTS.filter(p => p.is_active);

  if (filters?.categoryId) {
    // Check if it's a parent category
    const childIds = getChildCategoryIds(filters.categoryId);
    if (childIds.length > 0) {
      // Parent category — show products from all children
      filtered = filtered.filter(p => childIds.includes(p.category_id));
    } else {
      // Sub-category or standalone — filter directly
      filtered = filtered.filter(p => p.category_id === filters.categoryId);
    }
  }

  if (filters?.productType) {
    filtered = filtered.filter(p => p.product_type === filters.productType);
  }

  if (filters?.searchQuery && filters.searchQuery.trim().length > 0) {
    const q = filters.searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }

  return filtered;
};

/** Search products (for header autocomplete) */
export const searchProducts = (query: string, categoryId?: string): StaticProduct[] => {
  if (query.trim().length < 2) return [];
  return getProducts({ searchQuery: query, categoryId: categoryId === 'all' ? null : categoryId }).slice(0, 8);
};
