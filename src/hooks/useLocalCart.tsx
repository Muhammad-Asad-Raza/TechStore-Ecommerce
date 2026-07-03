import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '@/services/api';
import { useAuth } from './useAuth';
import { toast } from '@/hooks/use-toast';

interface Product {
  id: string;
  _id?: string;
  name: string;
  price: number;
  finalPrice?: number;
  image_url?: string;
  image_urls?: string[];
  stock_quantity: number;
  categories?: { name: string };
}

interface CartItem {
  productId: string;
  quantity: number;
  product: Product;
}

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  totalAmount: number;
  addItem: (product: Product, quantity?: number, customType?: 'product' | 'prebuilt' | 'custom_pc') => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  loading: boolean;
}

const LocalCartContext = createContext<CartContextType | undefined>(undefined);

export const LocalCartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  const mapCartItems = (items: any[]) => items.map((item: any) => {
    const p = item.product || item.prebuilt || {};
    
    // Safely evaluate potential price sources
    const pBase = p.price ?? item.price ?? item.unitPrice ?? 0;
    const pFinal = p.finalPrice ?? pBase;

    const safeBasePrice = !isNaN(Number(pBase)) ? Number(pBase) : 0;
    const safeFinalPrice = !isNaN(Number(pFinal)) ? Number(pFinal) : safeBasePrice;

    return {
      productId: p._id || p.id || item._id, // use cart items ID if product is null (e.g. customized systems)
      quantity: Number(item.quantity) || 1,
      itemType: item.itemType || 'product',
      product: {
        ...p,
        id: p._id || p.id || item._id,
        name: item.title || p.name || item.name || 'System Component',
        price: safeBasePrice,
        finalPrice: safeFinalPrice,
        customSelections: item.customSelections || [],
        image_urls: p.image_urls || p.imageUrls || p.images || p.imageUrl || item.imageUrl || null
      }
    };
  });

  // Load cart on mount or user change
  useEffect(() => {
    const loadCart = async () => {
      setLoading(true);
      try {
        if (user) {
          const backendCart = await api.getCart();
          if (backendCart && backendCart.items) {
            // Map backend cart items to our frontend structure
            setItems(mapCartItems(backendCart.items));
          }
        } else {
          const savedCart = localStorage.getItem('droptech_cart');
          if (savedCart) {
            setItems(JSON.parse(savedCart));
          }
        }
      } catch (error) {
        console.error('Failed to load cart:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCart();
  }, [user]);

  // Save to localStorage whenever items change (for guests)
  useEffect(() => {
    if (!user) {
      localStorage.setItem('droptech_cart', JSON.stringify(items));
    }
  }, [items, user]);

  const addItem = async (product: any, quantity: number = 1, customType?: 'product' | 'prebuilt' | 'custom_pc') => {
    if (!user) {
      toast({ title: "Authentication Required", description: "Please sign in to add items to your cart" });
      navigate('/auth');
      return;
    }

    try {
      let itemType = customType || 'product';
      if (!customType) {
        if (product._type === 'build' || (product.components && Array.isArray(product.components))) {
          itemType = 'prebuilt';
        }
      }

      if (user) {
        const payload: any = { itemType, quantity };
        
        if (itemType === 'prebuilt') {
          payload.prebuiltId = product.id || product._id;
        } else if (itemType === 'custom_pc') {
          payload.title = product.name || "Custom PC";
          payload.customSelections = product.customSelections || [];
        } else {
          payload.productId = product.id || product._id;
        }

        await api.addToCart(payload);
        
        // Refetch or update locally
        const updatedCart = await api.getCart();
        setItems(mapCartItems(updatedCart.items));
      }
      toast({ title: "Inventory provisioned", description: `${product.name} added to your queue.` });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Cart Error", description: error.message });
    }
  };

  const updateQuantity = async (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }

    try {
      if (user) {
        // We need the internal cart item ID for the PATCH request, or the backend might support productId
        // Current documentation says PATCH /api/cart/items/:itemId. 
        // Let's find the itemId in our state.
        const backendCart = await api.getCart();
        const itemToUpdate = backendCart.items.find((i: any) => 
            (i.product?._id && i.product._id === productId) || 
            (i.product?.id && i.product.id === productId) || 
            (i.prebuilt?._id && i.prebuilt._id === productId) || 
            (i.prebuilt?.id && i.prebuilt.id === productId) || 
            (i._id === productId)
        );
        
        if (itemToUpdate) {
          await api.updateCartItem(itemToUpdate._id, quantity);
          const updatedCart = await api.getCart();
          setItems(mapCartItems(updatedCart.items));
        }
      } else {
        setItems(prev => prev.map(item => 
          item.productId === productId ? { ...item, quantity } : item
        ));
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Update Failed", description: error.message });
    }
  };

  const removeFromCart = async (productId: string) => {
    try {
      if (user) {
        const backendCart = await api.getCart();
        const itemToRemove = backendCart.items.find((i: any) => 
            (i.product?._id && i.product._id === productId) || 
            (i.product?.id && i.product.id === productId) || 
            (i.prebuilt?._id && i.prebuilt._id === productId) || 
            (i.prebuilt?.id && i.prebuilt.id === productId) || 
            (i._id === productId)
        );
        if (itemToRemove) {
          await api.removeFromCart(itemToRemove._id);
          const updatedCart = await api.getCart();
          setItems(mapCartItems(updatedCart.items));
        }
      } else {
        setItems(prev => prev.filter(item => item.productId !== productId));
      }
      toast({ title: "System purged", description: "Item removed from queue." });
    } catch (error: any) {
      toast({ variant: "destructive", title: "Removal Failed", description: error.message });
    }
  };

  const clearCart = async () => {
    try {
      if (user) {
        await api.clearCart();
        setItems([]);
      } else {
        setItems([]);
      }
    } catch (error: any) {
      toast({ variant: "destructive", title: "Clear Failed", description: error.message });
    }
  };

  const itemCount = items.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);
  const totalAmount = items.reduce((sum, item) => sum + ((item.product.finalPrice ?? item.product.price ?? 0) * (Number(item.quantity) || 1)), 0);

  return (
    <LocalCartContext.Provider value={{ items, itemCount, totalAmount, addItem, updateQuantity, removeFromCart, clearCart, loading }}>
      {children}
    </LocalCartContext.Provider>
  );
};

export const useLocalCart = () => {
  const context = useContext(LocalCartContext);
  if (context === undefined) {
    throw new Error('useLocalCart must be used within a LocalCartProvider');
  }
  return context;
};
