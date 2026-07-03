const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://droptechwebsiteapi.droptech.io/api';
const STATIC_URL = import.meta.env.VITE_STATIC_URL || 'https://droptechwebsiteapi.droptech.io';

const mapId = (item: any) => {
  if (!item) return null;
  const idValue = item._id || item.id;
  return {
    ...item,
    id: idValue,
    _id: idValue,
  };
};

const mapProduct = (p: any) => {
  if (!p) return null;
  const item = mapId(p);
  
  // Normalize image fields
  let imageUrls: string[] = [];
  if (Array.isArray(p.imageUrls)) {
    imageUrls = p.imageUrls;
  } else if (Array.isArray(p.image_urls)) {
    imageUrls = p.image_urls;
  } else if (Array.isArray(p.images)) {
    imageUrls = p.images.map((i: any) => typeof i === 'string' ? i : i.path || i.url);
  }

  const imageUrl = p.imageUrl || p.image_url || (imageUrls.length > 0 ? imageUrls[0] : "");

  return {
    ...item,
    name: p.name || p.title,
    price: p.price || 0,
    finalPrice: p.finalPrice || p.price || 0,
    discountPercent: p.discountPercent || 0,
    stock: p.stock ?? p.stock_quantity ?? 0,
    stock_quantity: p.stock ?? p.stock_quantity ?? 0,
    image_url: imageUrl,
    image_urls: imageUrls,
    imageUrl: imageUrl,
    imageUrls: imageUrls,
    category: p.category,
    category_id: typeof p.category === 'string' ? p.category : p.category?._id || p.category?.id || "",
    listingType: p.listingType || 'catalog',
    status: p.status || 'published',
    condition: p.condition || 'new'
  };
};

const getAuthHeader = () => {
  const user = localStorage.getItem('droptech_user');
  if (user) {
    const parsed = JSON.parse(user);
    if (parsed.token) return { 'Authorization': `Bearer ${parsed.token}` };
  }
  return {};
};

export const api = {
  // ── Auth ──
  async login(credentials: any) {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Login failed');
    return data;
  },

  async signup(data: any) {
    const response = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Signup failed');
    return result;
  },

  async getMe() {
    const response = await fetch(`${BASE_URL}/auth/me`, {
      headers: { ...getAuthHeader() }
    });
    const data = await response.json();
    return data;
  },

  // ── Categories ──
  async getCategories(type?: string) {
    let url = `${BASE_URL}/categories`;
    if (type) url += `?type=${type}`;
    const response = await fetch(url);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch categories');
    return (data.categories || []).map(mapId);
  },

  async getCategoryById(id: string) {
    const response = await fetch(`${BASE_URL}/categories/${id}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch category');
    return mapId(data.category);
  },

  async createCategory(data: any) {
    const response = await fetch(`${BASE_URL}/categories`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to create category');
    return mapId(result.category);
  },

  async updateCategory(id: string, data: any) {
    const response = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to update category');
    return mapId(result.category);
  },

  async deleteCategory(id: string) {
    const response = await fetch(`${BASE_URL}/categories/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    if (!response.ok) throw new Error('Failed to delete category');
    return response.json();
  },

  // ── Products ──
  async getProducts(filters?: { 
    category?: string | null; 
    search?: string; 
    listingType?: string;
    status?: string;
    page?: number;
    limit?: number;
    minPrice?: number;
    maxPrice?: number;
  }) {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.listingType) params.append('listingType', filters.listingType);
    if (filters?.status) params.append('status', filters.status);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.minPrice) params.append('minPrice', filters.minPrice.toString());
    if (filters?.maxPrice) params.append('maxPrice', filters.maxPrice.toString());

    const response = await fetch(`${BASE_URL}/products?${params.toString()}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch products');
    
    return {
      products: (data.products || []).map(mapProduct),
      total: data.total || 0,
      pages: data.pages || 1,
      page: data.page || 1
    };
  },

  async getProductById(id: string) {
    const response = await fetch(`${BASE_URL}/products/${id}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch product');
    return mapProduct(data.product);
  },

  async createProduct(data: any) {
    const response = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to create product');
    return mapProduct(result.product);
  },

  async updateProduct(id: string, data: any) {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to update product');
    return mapProduct(result.product);
  },

  async deleteProduct(id: string) {
    const response = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.message || 'Failed to delete product');
    }
    return response.json();
  },

  // ── Prebuilts ──
  async getPrebuilts(filters?: { 
    search?: string; 
    listingType?: string;
    page?: number;
    limit?: number;
    status?: string;
  }) {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.listingType) params.append('listingType', filters.listingType);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.status) params.append('status', filters.status);

    const response = await fetch(`${BASE_URL}/prebuilts?${params.toString()}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch prebuilts');
    
    const prebuilts = (data.prebuilts || []).map((p: any) => {
      const item = mapProduct(p);
      return {
        ...item,
        name: p.title || p.name,
      };
    });

    return {
      products: prebuilts,
      total: data.total || prebuilts.length,
      pages: data.pages || 1,
      page: data.page || 1
    };
  },

  async getPrebuiltById(id: string) {
    const response = await fetch(`${BASE_URL}/prebuilts/${id}`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch prebuilt');
    return mapProduct(data.prebuilt);
  },

  async createPrebuild(data: any) {
    const response = await fetch(`${BASE_URL}/prebuilts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to create prebuild');
    return mapId(result.prebuilt);
  },

  async updatePrebuild(id: string, data: any) {
    const response = await fetch(`${BASE_URL}/prebuilts/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to update prebuild');
    return mapId(result.prebuilt);
  },

  async deletePrebuild(id: string) {
    const response = await fetch(`${BASE_URL}/prebuilts/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    if (!response.ok) throw new Error('Failed to delete prebuild');
    return response.json();
  },

  // ── Custom PC ──
  async getBuilderData() {
    const response = await fetch(`${BASE_URL}/custom-pc/builder`);
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch builder data');
    return data.groups;
  },

  async getCustomOptions(filters?: { search?: string; category?: string; brand?: string; page?: number; limit?: number }) {
    const params = new URLSearchParams();
    if (filters?.search) params.append('search', filters.search);
    if (filters?.category) params.append('category', filters.category);
    if (filters?.brand) params.append('brand', filters.brand);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await fetch(`${BASE_URL}/custom-pc/options?${params.toString()}`);
    const data = await response.json();
    return data;
  },

  async createCustomOption(data: any) {
    const response = await fetch(`${BASE_URL}/custom-pc/options`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async updateCustomOption(id: string, data: any) {
    const response = await fetch(`${BASE_URL}/custom-pc/options/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async deleteCustomOption(id: string) {
    const response = await fetch(`${BASE_URL}/custom-pc/options/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  // ── Marketplace ──
  async getMarketplaceFeed() {
    const response = await fetch(`${BASE_URL}/marketplace/feed`);
    return response.json();
  },

  async getMyListings() {
    const response = await fetch(`${BASE_URL}/marketplace/my-listings`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async moderateListing(type: 'product' | 'build', id: string, data: { marketplaceStatus: string; status: string }) {
    const response = await fetch(`${BASE_URL}/marketplace/${type}/${id}/moderate`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // ── Cart ──
  async getCart() {
    const response = await fetch(`${BASE_URL}/cart`, {
      headers: { ...getAuthHeader() }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch cart');
    return data.cart;
  },

  async addToCart(item: { 
    itemType: 'product' | 'prebuilt' | 'custom_pc'; 
    productId?: string; 
    prebuiltId?: string; 
    quantity: number; 
    title?: string; 
    customSelections?: string[] 
  }) {
    const response = await fetch(`${BASE_URL}/cart/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(item),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to add to cart');
    return result;
  },

  async updateCartItem(itemId: string, quantity: number) {
    const response = await fetch(`${BASE_URL}/cart/items/${itemId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify({ quantity }),
    });
    return response.json();
  },

  async removeFromCart(itemId: string) {
    const response = await fetch(`${BASE_URL}/cart/items/${itemId}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async clearCart() {
    const response = await fetch(`${BASE_URL}/cart`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  // ── Orders ──
  async checkout(orderData: any) {
    const response = await fetch(`${BASE_URL}/orders/checkout`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(orderData),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Checkout failed');
    return data;
  },

  async getMyOrders() {
    const response = await fetch(`${BASE_URL}/orders/mine`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async getOrderById(id: string) {
    const response = await fetch(`${BASE_URL}/orders/${id}`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async getAllOrders(filters?: { status?: string; paymentStatus?: string; page?: number; limit?: number }) {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.paymentStatus) params.append('paymentStatus', filters.paymentStatus);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    
    const response = await fetch(`${BASE_URL}/orders?${params.toString()}`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async updateOrder(id: string, data: { status?: string; paymentStatus?: string; notes?: string }) {
    const response = await fetch(`${BASE_URL}/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  // ── Users ──
  async getMyProfile() {
    const response = await fetch(`${BASE_URL}/users/me`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async updateMyProfile(data: any) {
    const response = await fetch(`${BASE_URL}/users/me`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async getUserDashboard() {
    const response = await fetch(`${BASE_URL}/users/dashboard`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async getMyInventory() {
    const response = await fetch(`${BASE_URL}/users/inventory`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async getMySales() {
    const response = await fetch(`${BASE_URL}/users/sales`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  async getMyPurchases() {
    const response = await fetch(`${BASE_URL}/users/purchases`, {
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  // ── Contact ──
  async submitContact(data: any) {
    const response = await fetch(`${BASE_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to submit contact');
    return result;
  },

  async getContacts(filters?: { status?: string; page?: number; limit?: number }) {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());

    const response = await fetch(`${BASE_URL}/contact?${params.toString()}`, {
      headers: { ...getAuthHeader() }
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Failed to fetch contacts');
    
    // Normalize response: API uses 'messages', but we want 'contacts' for consistency
    return {
      contacts: (data.messages || data.contacts || (Array.isArray(data) ? data : [])).map(mapId),
      total: data.total || 0,
      pages: data.pages || 1
    };
  },

  async updateContact(id: string, data: any) {
    const response = await fetch(`${BASE_URL}/contact/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Failed to update contact');
    return result;
  },

  async deleteContact(id: string) {
    const response = await fetch(`${BASE_URL}/contact/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.message || 'Failed to delete contact');
    }
    return response.json();
  },

  // Alias used in Contact.tsx
  async submitContactForm(data: any) {
    return this.submitContact(data);
  },

  // ── Custom PC Builder ──
  // These are used by the old CustomPC.tsx (legacy); now CustomPC uses getBuilderData() + addToCart()
  // We keep stubs here to avoid TS errors from any remaining references.
  async getCustomPCBuilds(): Promise<any[]> {
    // No dedicated endpoint in the API — return empty array gracefully
    return [];
  },

  async createCustomPCBuild(data: any): Promise<any> {
    // Falls back to creating a prebuilt with custom config
    const response = await fetch(`${BASE_URL}/prebuilts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...getAuthHeader() },
      body: JSON.stringify(data),
    });
    return response.json();
  },

  async deleteCustomPCBuild(id: string): Promise<any> {
    const response = await fetch(`${BASE_URL}/prebuilts/${id}`, {
      method: 'DELETE',
      headers: { ...getAuthHeader() }
    });
    return response.json();
  },

  // createCustomBuildProduct / updateCustomBuildProduct / deleteCustomBuildProduct
  // These map to custom-pc options for admin management
  async createCustomBuildProduct(data: any): Promise<any> {
    return this.createCustomOption(data);
  },

  async updateCustomBuildProduct(id: string, data: any): Promise<any> {
    return this.updateCustomOption(id, data);
  },

  async deleteCustomBuildProduct(id: string): Promise<any> {
    return this.deleteCustomOption(id);
  },

  // ── Image Handling ──
  getImageUrl(path: any) {
    if (!path) return '/placeholder.svg';

    let firstPath = Array.isArray(path) ? (path.length > 0 ? path[0] : null) : path;
    if (!firstPath) return '/placeholder.svg';

    if (typeof firstPath === 'object') {
      firstPath = firstPath.path || firstPath.url || firstPath.image_url || null;
    }

    if (!firstPath || typeof firstPath !== 'string') return '/placeholder.svg';

    // Agressive cleanup for malformed backend DB paths containing nested localhost or droptech URLs
    if (firstPath.includes('localhost') || firstPath.includes('droptechwebsiteapi')) {
      const finalImageMatch = firstPath.match(/(\/?(?:images|uploads)\/[^\/]+)$/);
      if (finalImageMatch) {
         const cleanTrailing = finalImageMatch[1].startsWith('/') ? finalImageMatch[1].slice(1) : finalImageMatch[1];
         return `${STATIC_URL}/${cleanTrailing}`;
      }
    }

    if (firstPath.startsWith('http') || firstPath.startsWith('blob:') || firstPath.startsWith('data:')) return firstPath;

    const cleanPath = firstPath.startsWith('/') ? firstPath.slice(1) : firstPath;
    return `${STATIC_URL}/${cleanPath}`;
  },

  async uploadImages(files: File[]) {
    const formData = new FormData();
    files.forEach(file => formData.append('images', file));
    
    const response = await fetch(`${BASE_URL}/uploads/images`, {
      method: 'POST',
      headers: { ...getAuthHeader() },
      body: formData,
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Image upload failed');
    return data;
  }
};
