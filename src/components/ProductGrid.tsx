import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ShoppingCart,
  Eye,
  Star,
  ChevronLeft,
  ChevronRight,
  Package,
  Trash2,
  Edit3,
  Plus,
  LayoutGrid,
  Zap,
  AlertCircle
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useLocalCart } from '@/hooks/useLocalCart';
import { useAuth } from '@/hooks/useAuth';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import ProductDetailDialog from '@/components/ProductDetailDialog';
import { toast } from '@/hooks/use-toast';
import { PrebuildFormDialog } from './admin/PrebuildFormDialog';
import { ProductFormDialog } from './admin/ProductFormDialog';

interface ProductGridProps {
  selectedCategory: string | null;
  productType?: 'regular' | 'prebuild' | 'custom-build';
  listingType?: 'catalog' | 'marketplace' | 'all';
  searchQuery?: string;
}

const ITEMS_PER_PAGE = 8;

const ProductGrid = ({ selectedCategory, productType, listingType = 'all', searchQuery }: ProductGridProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const { isAdmin } = useAuth();
  const { addItem } = useLocalCart();
  const queryClient = useQueryClient();

  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isPrebuildDialogOpen, setIsPrebuildDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<any>(null);

  const isCustom = selectedCategory === 'cat-custom-build-components';
  const activeType = isCustom ? 'custom-build' : productType === 'prebuild' ? 'prebuild' : 'regular';

  // Derive activeCategory and type for the API call
  const activeCategory = selectedCategory;
  const type = productType;

  // Actual data fetching from API
  const { data, isLoading, error } = useQuery({
    queryKey: ["products", activeCategory, searchQuery, currentPage, activeType, listingType],
    queryFn: () => {
      const filters = {
        category: activeCategory === 'all' ? null : activeCategory,
        search: searchQuery || undefined,
        page: currentPage,
        limit: ITEMS_PER_PAGE,
      };

      if (activeType === 'prebuild') {
        return api.getPrebuilts(filters);
      }
      
      return api.getProducts({
        ...filters,
        listingType: listingType as any
      });
    },
  });

  const products = data?.products || [];
  const totalItems = data?.total || 0;
  const totalPages = data?.pages || 1;
  
  const deleteProductMutation = useMutation({
    mutationFn: (id: string) => {
      if (activeType === 'custom-build') return api.deleteCustomBuildProduct(id);
      if (activeType === 'prebuild') return api.deletePrebuild(id);
      return api.deleteProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast({ title: "Operation Successful", description: "Successfully removed item." });
    },
    onError: (err: any) => {
      toast({ variant: "destructive", title: "Action Failed", description: err.message });
    }
  });
  
  // Product detail dialog state
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    // Reset to page 1 on filter change
    setCurrentPage(1);
  }, [selectedCategory, productType, searchQuery]);

  // No need to slice locally as API handles pagination
  const currentItems = products;

  const [selectedProductForDelete, setSelectedProductForDelete] = useState<any>(null);
  const [isDeleteAlertOpen, setIsDeleteAlertOpen] = useState(false);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);

  const getProductImage = (product: any) =>
    api.getImageUrl(product.image_urls && product.image_urls.length > 0 ? product.image_urls : product.image_url);

  const handleView = (product: any) => {
    setSelectedProduct(product);
    setDialogOpen(true);
  };

  const gridRef = useRef<HTMLDivElement>(null);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    
    // Smooth scroll to the top of the product list instead of absolute page top
    if (gridRef.current) {
      const yOffset = -120; // Offset for sticky header
      const element = gridRef.current;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="rounded-xl overflow-hidden border bg-card">
            <div className="aspect-square bg-muted animate-shimmer" />
            <div className="p-4 space-y-3">
              <div className="h-5 bg-muted rounded animate-pulse w-3/4" />
              <div className="h-4 bg-muted rounded animate-pulse w-1/2" />
              <div className="h-4 bg-muted rounded animate-pulse w-2/3" />
              <div className="h-9 bg-muted rounded animate-pulse mt-4" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="text-center py-20 animate-fade-in">
        <div className="w-32 h-32 mx-auto mb-10 rounded-[2.5rem] bg-violet-600/5 flex items-center justify-center border border-violet-500/10 shadow-inner">
          <Package className="w-16 h-16 text-violet-500/20" />
        </div>
        <h3 className="text-3xl font-black mb-3 uppercase italic tracking-tighter">No Products Found</h3>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest max-w-xs mx-auto leading-relaxed">
          We couldn't find any products matching your selection. Try adjusting your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10" ref={gridRef}>
      {isAdmin && (
        <div className="flex flex-col sm:flex-row justify-between items-center bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl p-8 rounded-[2.5rem] border border-violet-500/20 shadow-2xl shadow-violet-500/5 stagger-item">
          <div className="flex items-center gap-5 mb-4 sm:mb-0">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-violet-500/30">
              <Zap className="w-7 h-7" />
            </div>
            <div className="flex flex-col">
              <h3 className="text-xl font-black uppercase tracking-tighter bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent italic">Admin Controls</h3>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">Manage Your Inventory</p>
            </div>
          </div>
          <Button 
            className="h-14 px-10 rounded-2xl bg-white text-slate-950 hover:bg-violet-50 font-black text-[10px] uppercase tracking-[0.2em] shadow-2xl transition-all active:scale-95 flex items-center gap-4 overflow-hidden group"
            onClick={() => {
              setEditingProduct(null);
              if (activeType === 'prebuild') {
                setIsPrebuildDialogOpen(true);
              } else {
                setIsProductDialogOpen(true);
              }
            }}
          >
            <div className="w-6 h-6 rounded-lg bg-slate-950/5 flex items-center justify-center group-hover:rotate-90 transition-transform duration-500">
              <Plus className="w-4 h-4" />
            </div>
           Add New Product
          </Button>
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
        {currentItems.map((product) => (
          <Card key={product.id} className="card-premium group overflow-hidden border-slate-200 dark:border-white/5 bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl shadow-2xl rounded-[2rem] transition-all duration-500 hover:border-violet-500/30 flex flex-col h-full hover:-translate-y-2">
            {/* Image Section */}
            <div className="relative aspect-[4/3] overflow-hidden bg-muted">
              <img
                src={getProductImage(product)}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = '/placeholder.svg';
                  (e.currentTarget as HTMLImageElement).classList.add('opacity-30', 'p-8');
                }}
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              {/* Floating Badges */}
              <div className="absolute top-3 right-3 flex flex-col items-end gap-2 animate-float">
                {(product.stock || 0) > 0 && (product.stock || 0) <= 10 && (
                  <Badge className="bg-orange-500/90 hover:bg-orange-500 border-0 text-[10px] font-bold py-1 shadow-lg shadow-orange-500/20">
                    LOW STOCK
                  </Badge>
                )}
                {product.discountPercent > 0 && (
                  <Badge className="bg-emerald-500/90 hover:bg-emerald-500 border-0 text-[10px] font-bold py-1 shadow-lg shadow-emerald-500/20">
                    {product.discountPercent}% OFF
                  </Badge>
                )}
              </div>

              {/* Quick View Button */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0 text-white">
                <Button 
                  size="sm" 
                  variant="secondary" 
                  className="rounded-full shadow-2xl bg-slate-200/80 dark:bg-white/10 backdrop-blur-md hover:bg-slate-300/80 dark:bg-white/20 admin-status-badge font-black uppercase tracking-widest text-[9px] px-6 h-11 border border-slate-200 dark:border-white/10 transition-all duration-300"
                  onClick={() => handleView(product)}
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Details
                </Button>
              </div>
            </div>

            {/* Content Section */}
            <CardHeader className="p-4 pb-2">
              <div className="flex items-center gap-1.5 mb-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-3 h-3 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'fill-muted text-muted'}`} />
                ))}
                <span className="text-[11px] font-medium text-muted-foreground ml-1">4.5</span>
              </div>
              
              <CardTitle className="text-base font-black leading-tight line-clamp-2 text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors uppercase italic tracking-tighter">
                {product.name}
              </CardTitle>
            </CardHeader>

            <CardContent className="px-4 py-0 flex-grow flex flex-col">
               {product.categories && (
                <Badge variant="secondary" className="bg-violet-600/10 text-violet-400 hover:bg-violet-600/20 border-0 text-[9px] px-3 h-6 mb-3 rounded-lg font-black uppercase tracking-[0.2em] w-fit">
                  {product.categories.name}
                </Badge>
              )}
              {product.description && (
                <CardDescription className="line-clamp-2 text-xs leading-relaxed text-muted-foreground/80 mb-4">
                  {product.description}
                </CardDescription>
              )}
            </CardContent>

            <CardFooter className="p-4 pt-4 mt-auto flex flex-col gap-3">
              <div className="flex items-center justify-between w-full">
                <div className="flex flex-col">
                  {product.finalPrice && product.finalPrice < product.price ? (
                    <div className="flex flex-col">
                      <span className="text-sm line-through text-muted-foreground font-semibold">
                        {formatPrice(product.price)}
                      </span>
                      <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-transparent">
                        {formatPrice(product.finalPrice)}
                      </span>
                    </div>
                  ) : (
                    <span className="text-2xl font-black tracking-tighter bg-gradient-to-r from-violet-400 to-indigo-500 bg-clip-text text-transparent">
                      {formatPrice(product.price)}
                    </span>
                  )}
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${(product.stock || 0) > 0 ? 'bg-emerald-500' : 'bg-red-500'} shadow-[0_0_8px_rgba(16,185,129,0.5)]`} />
                    <span className={`text-[10px] font-bold uppercase tracking-tight ${(product.stock || 0) > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                      {(product.stock || 0) > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                </div>
              </div>

               <div className="flex gap-2 w-full mt-1">
                {isAdmin ? (
                  <>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 h-11 rounded-xl border-violet-500/20 bg-violet-600 admin-status-badge hover:bg-violet-700 text-[9px] font-black uppercase tracking-widest transition-all shadow-inner"
                      onClick={() => {
                        setEditingProduct(product);
                        if (activeType === 'prebuild') {
                          setIsPrebuildDialogOpen(true);
                        } else {
                          setIsProductDialogOpen(true);
                        }
                      }}
                    >
                      <Edit3 className="w-3.5 h-3.5 mr-2" />
                      Edit
                    </Button>
                    <Button 
                      variant="destructive"
                      size="sm" 
                      className="flex-1 h-11 rounded-xl text-[9px] font-black uppercase tracking-widest admin-status-badge transition-all shadow-lg shadow-red-500/10"
                      onClick={() => {
                        setSelectedProductForDelete(product);
                        setIsDeleteAlertOpen(true);
                      }}
                      disabled={deleteProductMutation.isPending}
                    >
                      <Trash2 className="w-3.5 h-3.5 mr-2" />
                      Delete
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      size="sm" 
                      className="flex-1 h-11 rounded-xl bg-violet-600 admin-status-badge hover:bg-violet-700 text-[9px] font-black uppercase tracking-widest transition-all shadow-inner"
                      onClick={() => handleView(product)}
                    >
                      View
                    </Button>
                    <Button 
                      size="sm" 
                      className="flex-[1.5] h-11 rounded-xl bg-violet-600 hover:bg-violet-700 admin-status-badge shadow-xl shadow-violet-500/20 border-0 text-[10px] font-black uppercase tracking-widest group"
                      onClick={() => addItem(product, 1, activeType === 'prebuild' ? 'prebuilt' : 'product')}
                      disabled={(product.stock || 0) === 0}
                    >
                      <ShoppingCart className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                      Add To Cart
                    </Button>
                  </>
                )}
              </div>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-6">
          <Button
            variant="outline"
            size="icon"
            className="rounded-xl h-11 w-11 border-slate-200 dark:border-white/5 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200/80 dark:bg-white/10 text-slate-900 dark:text-white transition-all disabled:opacity-10"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div className="flex items-center gap-1.5">
            {[...Array(totalPages)].map((_, i) => {
              const pageIdx = i + 1;
              return (
                <Button
                  key={pageIdx}
                  variant={currentPage === pageIdx ? "default" : "ghost"}
                  size="sm"
                  className={`h-11 w-11 rounded-xl font-black text-xs transition-all duration-300 uppercase tracking-widest ${
                    currentPage === pageIdx 
                      ? "bg-violet-600 admin-status-badge shadow-xl shadow-violet-500/30 scale-110" 
                      : "text-slate-600 dark:text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/80 dark:hover:bg-white/5"
                  }`}
                  onClick={() => handlePageChange(pageIdx)}
                >
                  {pageIdx}
                </Button>
              );
            })}
          </div>

          <Button
            variant="outline"
            size="icon"
            className="rounded-xl h-11 w-11 border-slate-200 dark:border-white/5 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200/80 dark:bg-white/10 text-slate-900 dark:text-white transition-all disabled:opacity-10"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      )}

      {/* Product Detail Modal */}
      <ProductDetailDialog
        product={selectedProduct}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
      />
      <ProductFormDialog
        open={isProductDialogOpen}
        onOpenChange={setIsProductDialogOpen}
        product={editingProduct}
        type={activeType as any}
      />
      <PrebuildFormDialog
        open={isPrebuildDialogOpen}
        onOpenChange={setIsPrebuildDialogOpen}
        prebuild={editingProduct}
      />
      {/* VIP Delete Confirmation */}
      <AlertDialog open={isDeleteAlertOpen} onOpenChange={setIsDeleteAlertOpen}>
        <AlertDialogContent className="rounded-[2.5rem] border-border/40 bg-background/80 backdrop-blur-2xl shadow-2xl p-0 overflow-hidden">
          <div className="p-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-red-500/10 flex items-center justify-center text-red-500 border border-red-500/20">
                <AlertCircle className="w-8 h-8" />
              </div>
              <div>
                <AlertDialogTitle className="text-2xl font-black tracking-tighter">Delete <span className="text-red-500">Product</span></AlertDialogTitle>
                <AlertDialogDescription className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">
                  This action cannot be undone
                </AlertDialogDescription>
              </div>
            </div>
            
            <p className="text-muted-foreground font-medium mb-2">
              Are you sure you want to delete <span className="text-foreground font-black">"{selectedProductForDelete?.name}"</span> from the database?
            </p>
            <p className="text-xs text-red-500/60 font-medium">
              This action is irreversible and will permanently delete this product from your database.
            </p>
          </div>
          
          <AlertDialogFooter className="bg-muted/30 p-6 flex items-center gap-3">
            <AlertDialogCancel className="h-12 px-6 rounded-xl border-border/60 font-bold bg-transparent text-xs uppercase tracking-widest">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => {
                if (selectedProductForDelete) {
                  deleteProductMutation.mutate(selectedProductForDelete.id || selectedProductForDelete._id);
                }
              }}
              className="h-12 px-8 rounded-xl bg-red-600 hover:bg-red-700 text-white font-black text-xs uppercase tracking-widest shadow-xl shadow-red-500/20 animate-pulse-subtle"
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ProductGrid;
