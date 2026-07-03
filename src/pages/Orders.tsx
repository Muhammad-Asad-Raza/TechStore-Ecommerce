import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { 
  Package, Search, Filter, ArrowRight, 
  ExternalLink, Truck, CheckCircle2, Clock,
  MoreVertical, RefreshCcw, HelpCircle, ShoppingBag,
  CreditCard, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { format } from 'date-fns';

const Orders = () => {
  const { user } = useAuth();

  const { data: ordersData, isLoading } = useQuery({
    queryKey: ['my-orders'],
    queryFn: () => api.getMyOrders(),
    enabled: !!user
  });

  // API returns { orders: [...] }
  const orders = ordersData?.orders || ordersData || [];

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'shipped': return <Truck className="w-3 h-3 mr-1" />;
      case 'delivered': return <CheckCircle2 className="w-3 h-3 mr-1" />;
      case 'pending': return <Clock className="w-3 h-3 mr-1" />;
      default: return <Package className="w-3 h-3 mr-1" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'shipped': return 'bg-violet-500/10 text-violet-400 border-violet-500/20';
      case 'delivered': return 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20';
      case 'cancelled': return 'bg-red-500/10 text-red-600 border-red-500/20';
      default: return 'bg-amber-500/10 text-amber-600 border-amber-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] py-16 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        
        {/* ── Page Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-black tracking-tighter flex items-center gap-4 text-white uppercase italic">
              <ShoppingBag className="w-12 h-12 text-violet-500 fill-violet-500/20" />
              My <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">Orders.</span>
            </h1>
            <p className="text-muted-foreground font-medium">
              Track and manage your past purchases.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-violet-400 transition-colors" />
              <Input 
                placeholder="Search for orders..." 
                className="pl-12 h-12 w-full md:w-72 rounded-2xl border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 focus:border-violet-500/50 focus:bg-slate-200/80 dark:bg-white/10 transition-all font-bold text-white uppercase text-[10px] tracking-widest placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20"
              />
            </div>
            <Button variant="outline" className="h-12 rounded-2xl border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200/80 dark:bg-white/10 text-white font-black uppercase tracking-widest text-[10px] px-6">
              <Filter className="w-4 h-4 mr-2" /> Filter
            </Button>
          </div>
        </div>

        {/* ── Orders List ── */}
        <div className="space-y-6">
          {isLoading ? (
            <div className="space-y-4">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-40 rounded-[2rem] bg-muted animate-pulse" />
              ))}
            </div>
          ) : orders.length > 0 ? (
            orders.map((order: any, idx: number) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group relative rounded-[2.5rem] border border-slate-200 dark:border-white/10 overflow-hidden shadow-2xl bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl hover:border-violet-500/40 transition-all duration-500"
              >
                {/* Status Bar */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-violet-600 opacity-20 group-hover:opacity-100 transition-opacity shadow-[0_0_20px_rgba(139,92,246,0.6)]" />
                
                <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
                  {/* Order Meta */}
                  <div className="md:w-1/4 space-y-4">
                    <div>
                      {/* Order Number */}
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Order ID</h3>
                      <div className="font-black text-lg tracking-tight select-all">
                        #{(order.orderNumber || order._id)?.slice(-8)?.toUpperCase()}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="w-4 h-4" />
                      <span className="text-xs font-bold uppercase">{format(new Date(order.createdAt), 'MMM dd, yyyy')}</span>
                    </div>

                    <Badge className={`h-7 px-3 rounded-full font-black text-[9px] uppercase tracking-widest border-0 ${getStatusColor(order.status)}`}>
                      {getStatusIcon(order.status)}
                      {order.status}
                    </Badge>
                  </div>

                  {/* Items Summary */}
                  <div className="flex-1 space-y-4">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Order Items ({order.items?.length || 0})</h3>
                    <div className="grid grid-cols-1 gap-2">
                       {order.items?.map((item: any, i: number) => (
                         <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-300/80 dark:bg-white/40 dark:bg-white/5 border border-slate-300 dark:border-white/20">
                            <div className="font-bold text-sm truncate max-w-[200px]">
                              {item.title || item.name || item.product?.name || item.prebuilt?.title || 'Item'}
                            </div>
                            <div className="flex items-center gap-3">
                               <span className="text-[10px] font-black text-muted-foreground">QTY: {item.quantity}</span>
                               <span className="text-sm font-black text-violet-400 tracking-tighter">${item.unitPrice || item.price || 0}</span>
                            </div>
                         </div>
                       ))}
                    </div>
                  </div>

                  {/* Pricing & Actions */}
                  <div className="md:w-1/4 flex flex-col justify-between items-end gap-6 text-right">
                    <div>
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">Total Price</h3>
                        <div className="text-3xl font-black tracking-tighter text-slate-950 dark:text-white">${(order.total || order.totalAmount || order.total_amount || 0)?.toLocaleString()}</div>
                    </div>
                    
                    <div className="flex flex-col gap-2 w-full">
                       <Button size="sm" className="w-full h-12 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-violet-500/20 transition-all hover:scale-[1.02]">
                          Track Shipment <Truck className="w-4 h-4 ml-3" />
                       </Button>
                       <Button variant="ghost" size="sm" className="w-full h-10 rounded-xl font-bold text-[10px] uppercase tracking-widest">
                          Invoice PDF <ExternalLink className="w-3.5 h-3.5 ml-2" />
                       </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-24 text-center border border-slate-200 dark:border-white/10 rounded-[3rem] bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl">
              <div className="w-24 h-24 bg-violet-600/10 rounded-[2rem] flex items-center justify-center mx-auto mb-8 text-violet-500 shadow-inner">
                <Package className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black mb-4 uppercase italic tracking-tighter">No Orders Found</h3>
              <p className="text-muted-foreground font-medium mb-8 max-w-xs mx-auto">
                You haven't placed any orders yet. Start shopping to see your history here.
              </p>
              <Button 
                onClick={() => window.location.href = '/marketplace'}
                className="h-14 px-10 rounded-2xl bg-slate-950 text-white font-black text-xs uppercase tracking-[0.2em] shadow-2xl hover:bg-slate-900 active:scale-95 transition-all"
              >
                Start Shopping
              </Button>
            </div>
          )}
        </div>

        {/* ── Help Module ── */}
        <div className="flex justify-center pt-8">
           <div className="inline-flex items-center gap-6 px-6 py-3 rounded-full bg-slate-900/5 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <p className="text-xs font-bold text-muted-foreground">Need help with an order?</p>
              <button className="text-[10px] font-black uppercase tracking-widest text-blue-600 hover:text-blue-700 underline flex items-center gap-2">
                Contact Support <HelpCircle className="w-3.5 h-3.5" />
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};

export default Orders;
