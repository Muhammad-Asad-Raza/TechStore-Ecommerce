import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Package, Monitor, Cpu, Info, Loader2, CreditCard, Truck, User } from 'lucide-react';

interface OrderDetailsDialogProps {
  orderId: string | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const OrderDetailsDialog = ({ orderId, open, onOpenChange }: OrderDetailsDialogProps) => {
  const { data: order, isLoading } = useQuery<any>({
    queryKey: ['order-details', orderId],
    queryFn: () => api.getOrderById(orderId as string),
    enabled: !!orderId && open
  });

  if (!orderId) return null;

  const o = order?.order || order;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl p-0 overflow-hidden border-border/40 shadow-2xl rounded-[2.5rem] bg-background">
        <DialogHeader className="p-8 pb-4 bg-muted/30 border-b border-border/40">
          <div className="flex items-center justify-between mb-2">
            <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20 font-black text-[10px] uppercase tracking-widest px-3 py-1">
              Order Details
            </Badge>
            <div className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
              #{o?.orderNumber || o?._id?.slice(-10)?.toUpperCase()}
            </div>
          </div>
          <DialogTitle className="text-3xl font-black tracking-tighter">
            Order Information
          </DialogTitle>
          <DialogDescription className="font-medium text-muted-foreground mt-2">
             Review customer details, shipping information, and the exact parts selected for this order.
          </DialogDescription>
        </DialogHeader>

        <div className="p-8 max-h-[70vh] overflow-y-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              <p className="text-sm font-black text-muted-foreground uppercase tracking-widest text-[10px]">Retrieving secure logs...</p>
            </div>
          ) : !o ? (
            <div className="text-center py-12 text-muted-foreground font-medium">Failed to retrieve order details.</div>
          ) : (
            <div className="space-y-8">
               {/* Metadata Section */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-muted/40 border border-border/40 space-y-3">
                     <div className="flex items-center gap-2 text-blue-600 font-black uppercase text-[10px] tracking-widest mb-2"><User className="w-4 h-4"/> Customer Identity</div>
                     <p className="font-bold">{o.buyer?.name || o.user?.name || o.shippingAddress?.fullName || 'Guest Customer'}</p>
                     <p className="text-sm text-muted-foreground font-medium">{o.buyer?.email || o.user?.email || o.email || o.shippingAddress?.email || 'No email provided'}</p>
                     <p className="text-[10px] text-muted-foreground/40 font-mono tracking-tight">User UID: {o.buyer?._id || o.user?._id || 'N/A'}</p>
                  </div>
                  <div className="p-5 rounded-2xl bg-muted/40 border border-border/40 space-y-3">
                     <div className="flex items-center gap-2 text-blue-600 font-black uppercase text-[10px] tracking-widest mb-2"><Truck className="w-4 h-4"/> Shipping Node</div>
                     <p className="font-bold">{o.shippingAddress?.streetAddress || ''}</p>
                     <p className="text-sm text-muted-foreground font-medium">{o.shippingAddress?.city}, {o.shippingAddress?.state} {o.shippingAddress?.zipCode}</p>
                  </div>
               </div>

               {/* Items Section */}
               <div>
                  <h3 className="font-black text-lg mb-4 flex items-center gap-2">
                     <Package className="w-5 h-5 text-blue-600" />
                     Ordered Items ({o.items?.length || 0})
                  </h3>
                  <div className="space-y-4">
                     {o.items?.map((item: any, i: number) => {
                       const p = item.product || {};
                       const isCustomPC = item.itemType === 'custom_pc' || p._type === 'custom_pc';
                       const isPrebuild = item.itemType === 'prebuilt' || p._type === 'build';

                       return (
                         <div key={i} className="p-5 rounded-2xl border border-border/60 bg-card/60">
                            <div className="flex items-start justify-between mb-3">
                               <div>
                                 <div className="flex items-center gap-2 mb-1">
                                    <Badge variant="outline" className="text-[9px] font-black uppercase tracking-widest">
                                       {item.itemType || p._type || 'product'}
                                    </Badge>
                                 </div>
                                 <h4 className="font-black text-base">{item.title || p.name || 'Unknown Product'}</h4>
                               </div>
                               <div className="text-right">
                                  <div className="font-black text-lg">${(item.unitPrice || item.price || item.unit_price || p.price || 0).toLocaleString()}</div>
                                  <div className="text-[10px] font-bold text-muted-foreground uppercase">Qty: {item.quantity}</div>
                               </div>
                            </div>

                            {/* Show Custom Selections if Custom PC */}
                            {isCustomPC && (item.customSelections?.length > 0 || item.configuration?.length > 0) && (
                              <div className="mt-4 pt-4 border-t border-border/40">
                                 <div className="flex items-center gap-2 mb-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                    <Cpu className="w-3.5 h-3.5" /> Blueprint Components
                                 </div>
                                 <div className="grid grid-cols-1 gap-2">
                                    {(item.customSelections || item.configuration).map((opt: any, idx: number) => (
                                       <div key={idx} className="flex justify-between items-center bg-blue-500/5 border border-blue-500/10 p-2.5 rounded-xl">
                                          <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-md bg-blue-500/10 flex items-center justify-center text-blue-600 text-[10px]"><Monitor className="w-3 h-3"/></div>
                                            <span className="text-xs font-bold">{opt.title || opt.name || opt._id || opt}</span>
                                          </div>
                                          {opt.estimatedPrice && <span className="text-[11px] font-black text-blue-600">+${opt.estimatedPrice}</span>}
                                       </div>
                                    ))}
                                 </div>
                              </div>
                            )}

                            {/* Show Integrated Components if Prebuild */}
                            {isPrebuild && p.components?.length > 0 && (
                              <div className="mt-4 pt-4 border-t border-border/40">
                                 <div className="flex items-center gap-2 mb-3 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                                    <Info className="w-3.5 h-3.5" /> Integrated Parts
                                 </div>
                                 <div className="grid grid-cols-1 gap-2">
                                    {p.components.map((comp: any, idx: number) => {
                                      const compName = comp.label || comp.name || comp.product_id?.name || 'Standard Component';
                                      return (
                                        <div key={idx} className="flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/10 p-2.5 rounded-xl text-xs font-bold">
                                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                                           {compName}
                                        </div>
                                      );
                                    })}
                                 </div>
                              </div>
                            )}
                         </div>
                       );
                     })}
                  </div>
               </div>

               {/* Financials */}
               <div className="flex justify-between items-end pt-4 border-t border-border/40">
                  <div className="flex items-center gap-2 text-muted-foreground font-black uppercase text-[10px] tracking-widest"><CreditCard className="w-4 h-4"/> Financial Total</div>
                  <div className="text-3xl font-black">${(o.total || o.totalAmount || o.total_amount || 0).toLocaleString()}</div>
               </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
