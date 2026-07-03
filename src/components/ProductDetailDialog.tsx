import { ReactNode } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  ShoppingCart, Star, Package, Zap, Shield, Truck, 
  Info, Cpu, LayoutGrid, DollarSign, Database,
  ArrowRight, Heart, Share2, Component
} from 'lucide-react';
import { useLocalCart } from '@/hooks/useLocalCart';
import { api } from '@/services/api';
import { Separator } from '@/components/ui/separator';

interface ProductDetailDialogProps {
  product: any | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const ProductDetailDialog = ({ product, open, onOpenChange }: ProductDetailDialogProps) => {
  const { addItem } = useLocalCart();

  if (!product) return null;

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

  const getProductImage = (product: any) => {
    const urls = product.imageUrls || product.image_urls;
    const url = product.imageUrl || product.image_url;
    return api.getImageUrl(urls && urls.length > 0 ? urls : url);
  };

  const isPrebuild = product._type === 'build' || !!product.components;

  const handleAddToCart = () => {
    addItem(product, 1, isPrebuild ? 'prebuilt' : 'product');
    onOpenChange(false);
  };

  const stock = product.stock ?? product.stock_quantity ?? 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden border border-violet-500/30 shadow-[0_0_100px_rgba(139,92,246,0.25)] rounded-[2.5rem] bg-slate-50/95 dark:bg-[#0d0921]/95 backdrop-blur-3xl max-h-[90vh] flex flex-col">
        {/* Deep Inner Glow */}
        <div className="absolute inset-0 bg-violet-500/[0.03] pointer-events-none" />
        
        {/* Dynamic Top Gradient Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-violet-600 via-indigo-700 to-fuchsia-600 shrink-0 opacity-20" />

        
        <div className="flex-1 overflow-y-auto custom-scrollbar">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            {/* ── Left Side: Visual Assets ── */}
            <div className="p-8 lg:p-10 bg-slate-100 dark:bg-white/[0.02]">

              <div className="relative aspect-square rounded-[2rem] overflow-hidden shadow-2xl group">
                <img
                  src={getProductImage(product)}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                
                {/* Floating Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <Badge className="bg-slate-300/80 dark:bg-white/90 text-slate-900 border-0 font-black text-[10px] px-3 py-1 shadow-xl uppercase tracking-widest">
                    {product.condition || 'New'}
                  </Badge>
                  {isPrebuild && (
                    <Badge className="bg-violet-600 text-white border-0 font-black text-[10px] px-3 py-1 shadow-xl uppercase tracking-widest rounded-lg">
                      Pre-built PC
                    </Badge>
                  )}
                </div>

                <div className="absolute top-4 right-4 flex gap-2">
                   <Button size="icon" variant="secondary" className="rounded-full h-10 w-10 glass hover:bg-white text-slate-900 border-0 shadow-xl">
                      <Heart className="w-4 h-4" />
                   </Button>
                   <Button size="icon" variant="secondary" className="rounded-full h-10 w-10 glass hover:bg-white text-slate-900 border-0 shadow-xl">
                      <Share2 className="w-4 h-4" />
                   </Button>
                </div>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-3 mt-8">
                 {[
                   { icon: <Shield className="w-4 h-4" />, label: "Warranty", text: "2-Year Coverage" },
                   { icon: <Truck className="w-4 h-4" />, label: "Shipping", text: "Global Delivery" },
                   { icon: <Zap className="w-4 h-4" />, label: "Quality", text: "Performance Tested" }
                 ].map((item, i) => (
                   <div key={i} className="flex flex-col items-center text-center p-4 rounded-2xl bg-slate-200/50 dark:bg-white/[0.03] border border-slate-300/50 dark:border-white/5 shadow-inner group/indicator transition-all hover:bg-slate-200 dark:hover:bg-white/[0.07]">
                      <div className="text-violet-500 mb-1">{item.icon}</div>
                      <p className="text-[8px] font-black uppercase tracking-widest opacity-50">{item.label}</p>
                      <p className="text-[10px] font-bold">{item.text}</p>
                   </div>
                 ))}
              </div>
            </div>

            {/* ── Right Side: Asset Specifications ── */}
            <div className="p-8 lg:p-10 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                 <div className="w-12 h-12 rounded-2xl bg-violet-600/10 flex items-center justify-center text-violet-500 border border-violet-500/20 shadow-inner">
                    <Info className="w-5 h-5" />
                 </div>
                 <div>
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Product Information</h3>
                    <p className="text-[11px] font-black text-violet-500 uppercase tracking-widest">Premium Hardware Selection</p>
                 </div>
              </div>

              <DialogTitle className="text-3xl font-black tracking-tighter mb-2 leading-none text-slate-900 dark:text-white">
                {product.name}
              </DialogTitle>
              
              <div className="flex items-center gap-4 mb-6">
                 <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < 4 ? 'fill-yellow-400 text-yellow-400' : 'fill-muted/20 text-muted/20'}`} />
                    ))}
                 </div>
                 <Separator orientation="vertical" className="h-4" />
                 <span className="text-[11px] font-black text-muted-foreground uppercase tracking-widest">
                    SKU: {product._id?.slice(-8).toUpperCase() || 'DT-GENERIC'}
                 </span>
              </div>

              {/* Price & Stock Display */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                 <div className="bg-slate-100 dark:bg-[#0a0026] text-slate-900 dark:text-white rounded-2xl p-5 border border-slate-300 dark:border-white/5 shadow-2xl relative overflow-hidden group/price">
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] opacity-50 mb-1">Retail Price</div>
                    <div className="text-2xl font-black">{formatPrice(product.price)}</div>
                 </div>
                 <div className="bg-muted/40 rounded-2xl p-4 flex flex-col justify-center">
                    <div className="text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">Stock Availability</div>
                    <div className="flex items-center gap-2">
                       <div className={`w-2 h-2 rounded-full ${stock > 0 ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'} shadow-[0_0_8px_rgba(16,185,129,0.5)]`} />
                       <span className="text-base font-black uppercase tracking-tighter text-foreground">
                          {stock > 0 ? `${stock} Units` : 'Out of Stock'}
                       </span>
                    </div>
                 </div>
              </div>

              {/* Functional Attributes */}
              <div className="space-y-6 flex-1">
                 <div>
                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Product Description</Label>
                    <p className="text-sm font-medium leading-relaxed mt-2 text-muted-foreground/90">
                      {product.description || 'No detailed architectural description available for this specific hardware configuration.'}
                    </p>
                 </div>

                 {isPrebuild && product.components && product.components.length > 0 && (
                   <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Included Components</Label>
                      <div className="grid grid-cols-1 gap-2">
                         {product.components.map((comp: any, i: number) => {
                           const componentName = comp.label || comp.name || comp.product_id?.name || 'Standard Component';
                           const componentPrice = comp.unitPrice || comp.price || 0;
                           const componentQty = comp.unitQuantity || comp.quantity || 1;
                           
                           return (
                             <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-violet-600/5 border border-slate-200 dark:border-white/5 hover:border-violet-500/30 transition-all group shadow-inner">
                                <div className="flex items-center gap-4">
                                   <Component className="w-5 h-5 text-violet-500 transition-transform group-hover:rotate-12" />
                                   <div className="flex flex-col">
                                      <span className="text-[11px] font-black uppercase tracking-[0.1em] text-white">{componentName}</span>
                                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{componentQty} Unit{componentQty > 1 ? 's' : ''} • {formatPrice(componentPrice)} Each</span>
                                   </div>
                                </div>
                                <div className="text-[12px] font-black text-violet-400 italic">
                                   {formatPrice(componentPrice * componentQty)}
                                </div>
                             </div>
                           );
                         })}
                      </div>
                   </div>
                 )}

                 {product.specifications && Object.entries(product.specifications).length > 0 && (
                   <div className="space-y-3">
                      <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Specifications</Label>
                      <div className="grid grid-cols-2 gap-2">
                        {Object.entries(product.specifications).slice(0, 4).map(([key, value]: any, i) => (
                           <div key={i} className="p-3 rounded-xl border border-border/40 bg-muted/20">
                              <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-1">{key}</p>
                              <p className="text-[11px] font-bold truncate">{value}</p>
                           </div>
                        ))}
                      </div>
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>

        {/* ── Action Footer ── */}
        <DialogFooter className="p-10 pt-4 flex flex-col sm:flex-row gap-4 shrink-0 bg-slate-100 dark:bg-white/[0.02] border-t border-slate-200 dark:border-white/5">

           <Button 
             variant="ghost" 
             onClick={() => onOpenChange(false)}
             className="h-16 px-10 rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] text-slate-600 dark:text-slate-500 hover:text-slate-900 hover:bg-slate-200 dark:hover:text-white dark:hover:bg-white/[0.05] transition-all"
           >
             Close Window
           </Button>
           <Button 
             size="lg"
             disabled={stock === 0}
             onClick={handleAddToCart}
             className="flex-1 h-16 bg-violet-600 hover:bg-violet-500 text-white rounded-2xl font-black text-[11px] uppercase tracking-[0.3em] shadow-[0_10px_40px_rgba(139,92,246,0.25)] active:scale-95 transition-all group border border-white/10"
           >
             Add To Cart
             <ShoppingCart className="w-5 h-5 ml-4 group-hover:scale-110 group-hover:-rotate-12 transition-transform" />
           </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

const Label = ({ children, className }: any) => <div className={`text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1 mb-2 ${className}`}>{children}</div>;

export default ProductDetailDialog;
