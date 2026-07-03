import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { useLocalCart } from '@/hooks/useLocalCart';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import CategorySidebar from '@/components/CategorySidebar';
import ProductDetailDialog from '@/components/ProductDetailDialog';
import { SellProductDialog } from '@/components/marketplace/SellProductDialog';
import { 
  ShoppingCart, Eye, Star, Plus, Package, 
  Tag, Loader2, Search, Store, CheckCircle2, Clock, XCircle
} from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

const Marketplace = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || null;
  const searchQuery = searchParams.get('q') || '';
  const { user } = useAuth();
  const { addItem } = useLocalCart();

  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sellDialogOpen, setSellDialogOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [sortBy, setSortBy] = useState('newest');

  const handleCategorySelect = (categoryId: string | null) => {
    const params = new URLSearchParams(searchParams);
    if (categoryId) params.set('category', categoryId);
    else params.delete('category');
    setSearchParams(params);
  };

  // ── Fetch Marketplace Feed (approved + published only from backend) ──
  const { data: feedData, isLoading } = useQuery({
    queryKey: ['marketplace-feed', selectedCategory, searchQuery],
    queryFn: async () => {
      const data = await api.getMarketplaceFeed();
      return data;
    },
    enabled: !!user
  });

  const rawProducts: any[] = feedData?.products || [];
  const rawBuilds: any[] = feedData?.builds || [];

  // Combine and apply local filtering
  const combined = [
    ...rawProducts.map(p => ({ ...p, _type: 'product' })),
    ...rawBuilds.map(b => ({ ...b, _type: 'build', name: b.title || b.name }))
  ].filter(item => {
    const q = localSearch.toLowerCase();
    const matchesSearch = !q || item.name?.toLowerCase().includes(q) || item.description?.toLowerCase().includes(q);
    const matchesCat = !selectedCategory || 
      item.category?._id === selectedCategory || 
      item.category?.id === selectedCategory ||
      item.category === selectedCategory;
    return matchesSearch && matchesCat;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return (a.price || 0) - (b.price || 0);
    if (sortBy === 'price-desc') return (b.price || 0) - (a.price || 0);
    return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
  });

  const formatPrice = (p: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(p);

  const handleAddToCart = (item: any) => {
    addItem(item);
    toast({ title: '✅ Added to Cart', description: `${item.name} has been added!` });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014]">
      {/* ── Hero Banner ── */}
      <section className="relative overflow-hidden bg-white dark:bg-[#05001a] py-20 border-b border-slate-200 dark:border-white/5">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="animate-fade-in-up">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[11px] font-black uppercase tracking-[0.2em] mb-6 backdrop-blur-md">
                <Store className="w-3.5 h-3.5" /> Marketplace Feed
              </div>
              <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6 uppercase italic leading-none">
                Buy & <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">Sell Components</span>
              </h1>
              <p className="text-slate-600 dark:text-slate-400 font-medium max-w-xl text-lg leading-relaxed">
                The peer-to-peer exchange for high-quality hardware. 
                All listings are reviewed by our team for authenticity.
              </p>
            </div>
            {user && (
              <Button
                onClick={() => setSellDialogOpen(true)}
                className="h-16 px-10 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-black text-sm uppercase tracking-[0.3em] shadow-[0_0_20px_rgba(139,92,246,0.4)] gap-3 active:scale-95 transition-all shrink-0 hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                Sell Product
              </Button>
            )}
          </div>

          {/* ── Search + Sort Bar ── */}
          <div className="flex gap-4 mt-12 max-w-3xl">
            <div className="relative flex-1">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400" />
              <Input
                placeholder="Search marketplace..."
                value={localSearch}
                onChange={e => setLocalSearch(e.target.value)}
                className="h-14 pl-14 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-white placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 rounded-2xl focus:border-violet-500/50 focus:bg-slate-200/80 dark:bg-white/10 transition-all font-medium"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="h-14 w-44 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-slate-800 dark:text-white/80 rounded-2xl hover:bg-slate-200/80 dark:bg-white/10 transition-all font-bold uppercase tracking-widest text-[11px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-100 dark:bg-[#0a0026] border-violet-500/30 text-white">
                <SelectItem value="newest" className="font-bold uppercase tracking-widest text-[10px]">Newest Listings</SelectItem>
                <SelectItem value="price-asc" className="font-bold uppercase tracking-widest text-[10px]">Price: Low-High</SelectItem>
                <SelectItem value="price-desc" className="font-bold uppercase tracking-widest text-[10px]">Price: High-Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </section>

      {/* ── Main Grid ── */}
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-40">
              <CategorySidebar
                selectedCategory={selectedCategory}
                onCategorySelect={handleCategorySelect}
              />
            </div>
          </aside>

          {/* Products */}
          <main className="lg:col-span-9">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-black tracking-tight">
                  {combined.length} Active Listings
                </h2>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest mt-0.5">
                  All items are admin-approved
                </p>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="h-80 rounded-3xl bg-muted animate-pulse" />
                ))}
              </div>
            ) : combined.length === 0 ? (
              <div className="py-24 text-center rounded-[3rem] border-2 border-dashed border-border/40">
                <Package className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
                <h3 className="text-xl font-black mb-2">No Listings Found</h3>
                <p className="text-muted-foreground font-medium mb-6 max-w-xs mx-auto">
                  No approved marketplace items match your search. Try adjusting your filters.
                </p>
                {user && (
                  <Button
                    onClick={() => setSellDialogOpen(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black px-8"
                  >
                    Be the First to List!
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {combined.map((item, idx) => (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group"
                  >
                    <div className="rounded-3xl border border-border/60 bg-card/60 backdrop-blur-sm overflow-hidden hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5 transition-all duration-300">
                      {/* Image */}
                      <div
                        className="relative aspect-square bg-muted overflow-hidden cursor-pointer"
                        onClick={() => { setSelectedProduct(item); setDialogOpen(true); }}
                      >
                        <img
                          src={api.getImageUrl(item.imageUrls || item.imageUrl || item.image_url)}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

                        {/* Badges */}
                        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                          <Badge className="bg-slate-300/80 dark:bg-white/90 text-slate-900 border-0 text-[9px] font-black px-2 py-0.5 uppercase">
                            {item.condition || 'Used'}
                          </Badge>
                          {item._type === 'build' && (
                            <Badge className="bg-violet-600 text-white border-0 text-[9px] font-black px-2 py-0.5 uppercase">
                              Pre-Build
                            </Badge>
                          )}
                        </div>

                        {/* Eye button */}
                        <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button size="icon" variant="secondary" className="h-8 w-8 rounded-full bg-slate-300/80 dark:bg-white/90 text-slate-900 border-0 shadow-xl">
                            <Eye className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-5">
                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">
                          {item._type === 'build' ? 'Pre-Build System' : (item.category?.name || 'PC Part')}
                        </p>
                        <h3
                          className="font-black text-base mb-1 line-clamp-1 cursor-pointer hover:text-blue-600 transition-colors"
                          onClick={() => { setSelectedProduct(item); setDialogOpen(true); }}
                        >
                          {item.name}
                        </h3>

                        <div className="flex items-center gap-0.5 mb-3">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'fill-muted/20 text-muted/20'}`} />
                          ))}
                          <span className="text-[10px] font-bold text-muted-foreground ml-1">4.0</span>
                        </div>

                        <div className="flex items-end justify-between">
                          <div>
                            <div className="text-xl font-black tracking-tighter text-white">{formatPrice(item.price || 0)}</div>
                            <div className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                              Availability: {item.stock ?? item.stock_quantity ?? 1} Units
                            </div>
                          </div>
                          <Button
                            size="sm"
                            className="h-11 px-6 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-black text-[11px] uppercase tracking-[0.2em] gap-2 active:scale-95 transition-all shadow-[0_5px_15px_rgba(139,92,246,0.3)] hover:scale-105"
                            onClick={() => handleAddToCart(item)}
                          >
                            <ShoppingCart className="w-4 h-4" />
                            Add to Cart
                          </Button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Product Detail Dialog */}
      <ProductDetailDialog
        product={selectedProduct}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />

      {/* Sell Product Dialog */}
      <SellProductDialog
        open={sellDialogOpen}
        onOpenChange={setSellDialogOpen}
      />
    </div>
  );
};

export default Marketplace;
