import { Link, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { 
  ShoppingCart, Trash2, Plus, Minus, ArrowLeft, ArrowRight,
  Package, ShieldCheck, Truck, CreditCard, Zap, Star, MapPin, Settings
} from 'lucide-react';
import { useLocalCart } from '@/hooks/useLocalCart';
import { api } from '@/services/api';
import { toast } from '@/hooks/use-toast';
import { useState } from 'react';

const Cart = () => {
  const { items, itemCount, totalAmount, updateQuantity, removeFromCart, clearCart } = useLocalCart();
  const navigate = useNavigate();
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [address, setAddress] = useState({ fullName: '', phone: '', line1: '', city: '', state: '', postalCode: '', country: 'Pakistan' });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

  const getProductImage = (product: any) => {
    const urls = product.imageUrls || product.image_urls;
    const url = product.imageUrl || product.image_url;
    return api.getImageUrl(urls && urls.length > 0 ? urls : url);
  };

  const handleCheckout = async () => {
    setIsCheckingOut(true);
    try {
      await api.checkout({
        paymentMethod: 'cod',
        shippingFee: shippingCost,
        tax: 0,
        discount: 0,
        shippingAddress: address,
        items: items.map(item => ({
          productId: item.productId, // alias for standard product / custom
          prebuiltId: item.itemType === 'prebuilt' ? item.productId : undefined,
          quantity: item.quantity || 1,
          itemType: item.itemType || 'product',
          price: item.product.finalPrice || item.product.price || 0,
          title: item.product.name,
          customSelections: item.product.customSelections || []
        }))
      });
      clearCart();
      toast({ title: '✅ Order Placed!', description: 'Your order has been confirmed. Check My Orders for tracking.' });
      setCheckoutOpen(false);
      navigate('/orders');
    } catch (err: any) {
      toast({ variant: 'destructive', title: 'Checkout Failed', description: err.message });
    } finally {
      setIsCheckingOut(false);
    }
  };

  const FREE_SHIPPING_THRESHOLD = 500;
  const shippingCost = totalAmount >= FREE_SHIPPING_THRESHOLD ? 0 : 29.99;
  const orderTotal = totalAmount + shippingCost;
  
  // Calculate progress towards free shipping
  const shippingProgress = Math.min((totalAmount / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const amountToFreeShipping = FREE_SHIPPING_THRESHOLD - totalAmount;

  // ── Elite Empty Cart ──
  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 dark:bg-[#030014] relative overflow-hidden">
        {/* Decorative background orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="text-center max-w-md mx-auto px-6 relative z-10 animate-fade-in-up">
          <div className="w-28 h-28 mx-auto mb-8 rounded-[2rem] bg-gradient-to-br from-muted/50 to-muted flex items-center justify-center shadow-inner group">
            <ShoppingCart className="w-12 h-12 text-muted-foreground group-hover:scale-110 transition-transform duration-500" />
          </div>
          <h2 className="text-3xl font-black mb-3 tracking-tight">Your cart is empty</h2>
          <p className="text-muted-foreground mb-10 leading-relaxed font-medium">
            Looks like your setup is missing its components. Start building your dream machine today!
          </p>
          <Link to="/#products-section">
            <Button size="lg" className="rounded-2xl px-10 h-16 bg-violet-600 hover:bg-violet-700 text-white font-black uppercase tracking-[0.2em] shadow-[0_10px_30px_rgba(139,92,246,0.3)] group transition-all duration-300">
              <ArrowLeft className="w-5 h-5 mr-3 group-hover:-translate-x-2 transition-transform" />
              Return to Shop
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] pb-20">
      {/* ── Page Header ── */}
      <div className="bg-white dark:bg-[#05001a] border-b border-slate-200 dark:border-white/5 mb-12">
        <div className="container mx-auto px-4 py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="animate-fade-in text-left">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-8 w-1 bg-gradient-to-b from-violet-500 to-indigo-600 rounded-full" />
                <span className="text-xs font-black uppercase tracking-[0.4em] text-violet-400">Checkout Process</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black tracking-tighter uppercase italic">Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">Cart.</span></h1>
              <p className="text-slate-500 mt-4 font-bold uppercase tracking-widest text-[11px]">
                You have <span className="text-white">{itemCount} items</span> in your cart
              </p>
            </div>
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={clearCart}
              className="w-fit text-slate-500 hover:text-red-500 hover:bg-red-500/10 transition-all rounded-xl border border-slate-200 dark:border-white/5 hover:border-red-500/30 font-black uppercase tracking-widest text-[10px] px-6 h-12"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Empty Cart
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* ── Cart Items List ── */}
          <div className="lg:col-span-8 space-y-6">
            {/* Free Shipping Progress */}
            <Card className="border-slate-200 dark:border-white/10 bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-sm overflow-hidden rounded-[2rem] shadow-xl">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-2xl ${totalAmount >= FREE_SHIPPING_THRESHOLD ? 'bg-emerald-500/10 text-emerald-400' : 'bg-violet-500/10 text-violet-400'} border border-slate-200 dark:border-white/5 shadow-inner`}>
                      <Truck className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black uppercase tracking-widest text-sm text-white">
                        {totalAmount >= FREE_SHIPPING_THRESHOLD 
                          ? 'Free Shipping Unlocked! 🎉' 
                          : `Add ${formatPrice(amountToFreeShipping)} more for free shipping`}
                      </h4>
                      <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mt-1">Fast and secure delivery to your door</p>
                    </div>
                  </div>
                  <span className="text-sm font-black text-violet-400 uppercase tracking-tighter">{Math.round(shippingProgress)}%</span>
                </div>
                <Progress value={shippingProgress} className="h-3 bg-slate-100/80 dark:bg-white/5 rounded-full overflow-hidden [&>div]:bg-violet-500" />
              </CardContent>
            </Card>

            <div className="space-y-4">
              {items.map((item) => (
                <Card key={item.productId} className="group overflow-hidden border-violet-500/30 bg-slate-100/80 dark:bg-white/5 backdrop-blur-md rounded-[2rem] shadow-xl hover:border-violet-500/60 transition-all duration-500">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row">
                      {/* Product Image */}
                      {item.itemType === 'custom_pc' ? (
                        <div className="sm:w-48 sm:h-48 h-56 relative overflow-hidden bg-[#0d0033] flex items-center justify-center p-6 group">
                           <div className="absolute inset-0 bg-violet-600/20 blur-2xl rounded-full animate-pulse" />
                           <div className="w-full h-full relative z-10 p-6 rounded-[2rem] bg-slate-100 dark:bg-[#0a0026] border border-violet-500/20 flex flex-col items-center justify-center gap-3 shadow-2xl">
                              <Settings className="w-10 h-10 text-violet-400 group-hover:rotate-180 transition-transform duration-1000" />
                              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-center text-violet-500/70 leading-tight">TechStore<br/>Architect</span>
                           </div>
                        </div>
                      ) : (
                        <div className="sm:w-48 sm:h-48 h-56 relative overflow-hidden bg-slate-100/80 dark:bg-white/5">
                          <img
                            src={getProductImage(item.product)}
                            alt={item.product.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                          />
                        </div>
                      )}

                      {/* Product Details */}
                      <div className="flex-1 p-8 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-6">
                            <div className="flex-1 min-w-0">
                              {item.product.categories && (
                                <Badge variant="secondary" className="bg-violet-500/10 text-violet-400 border border-violet-500/20 text-[10px] font-black uppercase tracking-widest h-6 mb-3 rounded-lg px-3">
                                  {item.product.categories.name}
                                </Badge>
                              )}
                              <h3 className="font-black text-xl leading-tight truncate text-violet-400 uppercase italic">
                                {item.product.name}
                              </h3>
                              <p className="text-xs font-black uppercase tracking-[0.2em] text-slate-500 mt-2">
                                {item.product.finalPrice && item.product.finalPrice < item.product.price ? (
                                  <>
                                    <span className="line-through mr-3 opacity-40">{formatPrice(item.product.price)}</span>
                                    <span className="text-violet-400">{formatPrice(item.product.finalPrice)}</span>
                                  </>
                                ) : (
                                  <span>Unit Price: {formatPrice(item.product.price)}</span>
                                )}
                              </p>
                              
                              {/* Inject specific details for Custom PC Builder */}
                              {item.itemType === 'custom_pc' && item.product.customSelections && item.product.customSelections.length > 0 && (
                                <div className="mt-6 p-4 rounded-2xl bg-violet-500/5 border border-violet-500/10 space-y-3">
                                  {item.product.customSelections.map((selection: any, i: number) => (
                                    <div key={i} className="flex items-start gap-3 text-xs">
                                      <div className="w-2 h-2 rounded-full bg-violet-500 mt-1 shadow-[0_0_8px_rgba(139,92,246,0.6)]" />
                                      <div className="flex flex-col">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-violet-400/60 leading-none mb-1">
                                          {selection.category?.name || "Module"}
                                        </span>
                                        <span className="font-bold text-white tracking-tight">
                                          {selection.title || selection.option?.title || "Unknown Component"}
                                        </span>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className="text-right">
                              <span className="text-2xl font-black tracking-tighter text-white">
                                {formatPrice((item.product.finalPrice ?? item.product.price) * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-between mt-8">
                          <div className="flex items-center bg-slate-100/80 dark:bg-white/5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-inner">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-10 w-10 rounded-xl hover:bg-violet-500/10 hover:text-violet-400 transition-all"
                              onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            >
                              <Minus className="w-4 h-4" />
                            </Button>
                            <span className="w-14 text-center font-black text-sm text-white">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-10 w-10 rounded-xl hover:bg-violet-500/10 hover:text-violet-400 transition-all"
                              onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                              disabled={item.quantity >= item.product.stock_quantity}
                            >
                              <Plus className="w-4 h-4" />
                            </Button>
                          </div>

                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all font-black uppercase tracking-widest text-[10px] px-4"
                            onClick={() => removeFromCart(item.productId)}
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Remove
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Loyalty / Trust Footer */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              {[
                { icon: <ShieldCheck className="w-4 h-4" />, text: "1 Year Standard Warranty", color: "blue" },
                { icon: <Star className="w-4 h-4" />, text: "Expert Build Support", color: "violet" },
                { icon: <Package className="w-4 h-4" />, text: "Tested Components", color: "indigo" }
              ].map((benefit, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                  <div className={`p-2 rounded-lg bg-slate-50 dark:bg-[#030014] shadow-sm text-violet-500`}>
                    {benefit.icon}
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">{benefit.text}</span>
                </div>
              ))}
            </div>

            {/* ── VIP Continue Shopping CTA ── */}
            <div className="pt-6 animate-fade-in" style={{ animationDelay: '400ms' }}>
              <Link to="/#products-section" className="group block">
                <div className="relative p-[1px] rounded-[2rem] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent group-hover:via-blue-500/40 transition-all duration-1000 group-hover:duration-500 animate-gradient-x" />
                  
                  <div className="relative bg-card/40 backdrop-blur-xl border border-border/40 rounded-[2rem] p-8 flex flex-col md:flex-row items-center justify-between gap-6 group-hover:border-blue-500/30 transition-all duration-500 shadow-2xl shadow-blue-500/5">
                    <div className="flex items-center gap-6">
                      <div className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-500 group-hover:scale-110 transition-transform duration-500">
                        <ShoppingCart className="w-8 h-8" />
                      </div>
                      <div className="text-center md:text-left">
                        <h3 className="text-xl font-black tracking-tight text-white uppercase italic">Looking for more?</h3>
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px]">Continue exploring our selection of premium hardware</p>
                      </div>
                    </div>
                    
                    <Button 
                      variant="ghost" 
                      className="h-14 px-8 rounded-xl bg-violet-500/5 hover:bg-violet-500 text-violet-400 hover:text-white font-black transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]"
                    >
                      Continue Shopping
                      <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform duration-500" />
                    </Button>
                  </div>
                </div>
              </Link>
            </div>
          </div>

          {/* ── Order Summary Sidebar ── */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36 space-y-4">
              <Card className="border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-[#0a0026]/80 backdrop-blur-xl shadow-2xl rounded-[2.5rem] overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-violet-500 via-indigo-500 to-blue-500" />
                <CardHeader className="pt-8 px-8 pb-4">
                  <CardTitle className="text-2xl font-black tracking-tighter flex items-center gap-3 text-white uppercase italic">
                    <CreditCard className="w-7 h-7 text-violet-400" />
                    Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-8 pt-0 space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="font-bold text-slate-600 dark:text-slate-400 tracking-wide uppercase text-[10px]">Subtotal ({itemCount} items)</span>
                      <span className="font-black text-white">{formatPrice(totalAmount)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-bold text-slate-600 dark:text-slate-400 tracking-wide uppercase text-[10px]">Shipping Fee</span>
                      {shippingCost === 0 ? (
                        <Badge className="bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/10 border-0 font-black text-[10px]">FREE</Badge>
                      ) : (
                        <span className="font-black text-white">{formatPrice(shippingCost)}</span>
                      )}
                    </div>
                  </div>

                  <Separator className="bg-border/40" />

                  <div className="space-y-1">
                    <div className="flex justify-between items-end">
                      <span className="font-black tracking-widest uppercase text-[12px] text-slate-600 dark:text-slate-400">Grand Total</span>
                      <span className="text-4xl font-black tracking-tighter text-white">
                        {formatPrice(orderTotal)}
                      </span>
                    </div>
                    <p className="text-[10px] text-right text-slate-500 font-bold uppercase tracking-widest">USD</p>
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full h-18 rounded-[1.25rem] bg-violet-600 hover:bg-violet-700 text-white font-black text-lg uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(139,92,246,0.3)] group transition-all duration-500 py-8"
                    onClick={() => setCheckoutOpen(true)}
                  >
                    <Zap className="w-5 h-5 mr-3 fill-white" />
                    Checkout
                  </Button>

                  <div className="flex items-center justify-center gap-4 py-2">
                    <div className="flex items-center gap-2 opacity-30 grayscale contrast-125">
                      <div className="w-8 h-5 bg-foreground/20 rounded-md" />
                      <div className="w-8 h-5 bg-foreground/20 rounded-md" />
                      <div className="w-8 h-5 bg-foreground/20 rounded-md" />
                      <div className="w-8 h-5 bg-foreground/20 rounded-md" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-[#0a0026]/80 backdrop-blur-xl shadow-2xl rounded-2xl">
                 {/* <CardContent className="p-4 flex gap-2">
                    <Input placeholder="PROMO CODE" className="h-10 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 font-bold text-xs uppercase tracking-widest rounded-xl text-white placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 focus:border-violet-500/50" />
                    <Button variant="outline" className="h-10 px-4 font-bold text-xs rounded-xl border-slate-200 dark:border-white/10 text-white hover:bg-slate-200/80 dark:bg-white/10 hover:text-white">Apply</Button>
                 </CardContent> */}
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* ── Checkout Address Modal ── */}
      <CheckoutModal
        open={checkoutOpen}
        onOpenChange={setCheckoutOpen}
        address={address}
        setAddress={setAddress}
        onConfirm={handleCheckout}
        isLoading={isCheckingOut}
        formatPrice={formatPrice}
        total={orderTotal}
      />
    </div>
  );
};

// ── Checkout Address Dialog ──
const CheckoutModal = ({ open, onOpenChange, address, setAddress, onConfirm, isLoading, formatPrice, total }: any) => (
  <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="sm:max-w-[420px] rounded-[2.5rem] p-0 border-slate-200 dark:border-white/10 shadow-[0_32px_80px_rgba(0,0,0,0.8)] bg-slate-100/95 dark:bg-[#0a0026]/95 backdrop-blur-2xl flex flex-col max-h-[90vh] overflow-hidden text-white">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 z-10" />
      
      <DialogHeader className="px-8 pt-8 pb-4 text-left shrink-0">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-500/10 flex items-center justify-center text-violet-400 border border-violet-500/20 shadow-inner shrink-0">
            <MapPin size={24} />
          </div>
          <div>
            <DialogTitle className="text-2xl font-black tracking-tighter uppercase italic">Shipping</DialogTitle>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.3em] mt-1">Delivery Details</p>
          </div>
        </div>
      </DialogHeader>

      <div className="px-8 pb-4 space-y-3 overflow-y-auto flex-1 custom-scrollbar">
        {[
          { key: 'fullName', label: 'Full Name', placeholder: 'Muhammad Ahmed' },
          { key: 'phone', label: 'Phone Number', placeholder: '+92 300 1234567' },
          { key: 'line1', label: 'Address Line', placeholder: 'House #45, Street 6, DHA' },
          { key: 'city', label: 'City', placeholder: 'Karachi' },
          { key: 'postalCode', label: 'Postal Code', placeholder: '74200' },
        ].map((f) => (
          <div key={f.key} className="space-y-1">
            <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">{f.label}</Label>
            <Input
              placeholder={f.placeholder}
              className="h-11 bg-slate-100/80 dark:bg-white/10 border-slate-200 dark:border-white/10 rounded-xl font-bold text-sm placeholder:text-slate-600 focus:border-violet-500/50 transition-all px-4"
              value={address[f.key]}
              onChange={(e) => setAddress({ ...address, [f.key]: e.target.value })}
            />
          </div>
        ))}

        <div className="flex items-center justify-between p-4 bg-slate-100/80 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10 mt-6 shadow-inner">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-600 dark:text-slate-400">Total Price</span>
          <span className="text-2xl font-black text-violet-400 tracking-tighter">{formatPrice(total)}</span>
        </div>
        
        <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium pt-2 pb-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          Payment Method: Cash on Delivery (COD)
        </div>
      </div>

      <DialogFooter className="px-8 py-5 shrink-0 bg-slate-100 dark:bg-[#0a0026] border-t border-slate-200 dark:border-white/5 flex-row gap-4">
        <Button variant="ghost" onClick={() => onOpenChange(false)} className="flex-1 h-12 rounded-xl font-black text-[10px] uppercase tracking-[0.3em] text-slate-500 hover:text-white hover:bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/5 transition-all">
          Cancel
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isLoading || !address.fullName || !address.line1 || !address.city}
          className="flex-1 h-12 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-black text-[10px] uppercase tracking-[0.3em] shadow-xl shadow-violet-500/20 active:scale-95 transition-all"
        >
          {isLoading ? 'Processing...' : 'Confirm Order'}
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
);

export default Cart;
