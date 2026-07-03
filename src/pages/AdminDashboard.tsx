import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/services/api';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductFormDialog } from '@/components/admin/ProductFormDialog';
import { CategoryFormDialog } from '@/components/admin/CategoryFormDialog';
import { PrebuildFormDialog } from '@/components/admin/PrebuildFormDialog';
import { CustomPCOptionDialog } from '@/components/admin/CustomPCOptionDialog';
import { OrderDetailsDialog } from '@/components/admin/OrderDetailsDialog';
import {
  Shield, Package, Tag, Layers, LayoutGrid, ShoppingCart, 
  Check, X, Clock, ChevronDown, Edit3, Trash2, Plus,
  Settings, BarChart3, RefreshCcw, Store, Cpu, TrendingUp,
  Users, User, DollarSign, Search, AlertCircle, CheckCircle2,
  XCircle, Eye, Monitor, MessageSquare, Truck, Mail, Phone
} from 'lucide-react';

const AdminDashboard = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState('moderation');
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [isPrebuildDialogOpen, setIsPrebuildDialogOpen] = useState(false);
  const [isCustomPCOptionDialogOpen, setIsCustomPCOptionDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const [isOrderDetailsOpen, setIsOrderDetailsOpen] = useState(false);
  const [viewingOrderId, setViewingOrderId] = useState<string | null>(null);

  // Redirect non-admins
  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <Shield className="w-16 h-16 text-muted-foreground/20 mx-auto mb-4" />
          <h2 className="text-2xl font-black mb-2">Access Denied</h2>
          <p className="text-muted-foreground mb-6">This page is restricted to administrators only.</p>
          <Button onClick={() => navigate('/')} className="rounded-xl font-bold">Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] text-slate-900 dark:text-slate-100 selection:bg-violet-500/30">
      {/* ── VIP Command Center Header ── */}
      <section className="relative pt-16 pb-24 overflow-hidden border-b border-slate-200 dark:border-white/5">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[140px] animate-pulse pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-fuchsia-600/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-10">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-black uppercase tracking-[0.25em] shadow-lg shadow-violet-500/5">
                <Shield className="w-4 h-4 animate-pulse" />  Admin Dashboard
              </div>
              <h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-none">
                TechStore <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 bg-clip-text text-transparent">Admin Dashboard</span>
              </h1>
              <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400 font-bold text-sm tracking-wide">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-pulse" />
                Admin Account: {user?.email}
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-5">
              <Button 
                onClick={() => { setEditingItem(null); setIsProductDialogOpen(true); }} 
                className="h-16 px-10 bg-gradient-to-br from-violet-600 to-indigo-700 hover:from-violet-500 hover:to-indigo-600 !text-white rounded-[1.25rem] font-black text-xs uppercase tracking-widest shadow-2xl shadow-violet-500/30 border-t border-slate-300 dark:border-white/20 active:scale-95 transition-all"
              >
                <Plus className="w-5 h-5 mr-2" /> Add Product
              </Button>
              <Button 
                onClick={() => { setEditingItem(null); setIsPrebuildDialogOpen(true); }} 
                variant="outline" 
                className="h-16 px-10 rounded-[1.25rem] font-black text-xs uppercase tracking-widest border-slate-200 dark:border-white/10 text-slate-900 dark:!text-white bg-slate-100/80 dark:bg-white/5 hover:bg-slate-200/80 dark:bg-white/10 hover:border-violet-500/50 shadow-xl active:scale-95 transition-all"
              >
                <Monitor className="w-5 h-5 mr-2" /> Add Pre-Build
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Tabs ── */}
      <div className="container mx-auto px-6 py-12">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-slate-300/50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 p-2 rounded-[2.5rem] border border-slate-200 dark:border-white/5 mb-16 flex flex-wrap gap-2 h-auto backdrop-blur-3xl sticky top-[115px] z-50 shadow-2xl shadow-black/50">
            <TabsTrigger value="moderation" className="rounded-[1.5rem] px-8 py-4 font-black text-[10px] uppercase tracking-[0.15em] dark:data-[state=active]:bg-violet-600 data-[state=active]:!text-white data-[state=active]:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2.5">
              <Store className="w-4 h-4" /> Marketplace
            </TabsTrigger>
            <TabsTrigger value="orders" className="rounded-[1.5rem] px-8 py-4 font-black text-[10px] uppercase tracking-[0.15em] dark:data-[state=active]:bg-violet-600 data-[state=active]:!text-white data-[state=active]:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2.5">
              <ShoppingCart className="w-4 h-4" /> Orders
            </TabsTrigger>
            <TabsTrigger value="products" className="rounded-[1.5rem] px-8 py-4 font-black text-[10px] uppercase tracking-[0.15em] dark:data-[state=active]:bg-violet-600 data-[state=active]:!text-white data-[state=active]:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2.5">
              <Package className="w-4 h-4" /> Products
            </TabsTrigger>
            <TabsTrigger value="prebuilds" className="rounded-[1.5rem] px-8 py-4 font-black text-[10px] uppercase tracking-[0.15em] dark:data-[state=active]:bg-violet-600 data-[state=active]:!text-white data-[state=active]:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2.5">
              <Monitor className="w-4 h-4" /> Pre-Builds
            </TabsTrigger>
            <TabsTrigger value="categories" className="rounded-[1.5rem] px-8 py-4 font-black text-[10px] uppercase tracking-[0.15em] dark:data-[state=active]:bg-violet-600 data-[state=active]:!text-white data-[state=active]:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2.5">
              <Layers className="w-4 h-4" /> Categories
            </TabsTrigger>
            <TabsTrigger value="custompc" className="rounded-[1.5rem] px-8 py-4 font-black text-[10px] uppercase tracking-[0.15em] dark:data-[state=active]:bg-violet-600 data-[state=active]:!text-white data-[state=active]:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2.5">
              <Cpu className="w-4 h-4" /> Custom PC
            </TabsTrigger>
            <TabsTrigger value="contacts" className="rounded-[1.5rem] px-8 py-4 font-black text-[10px] uppercase tracking-[0.15em] dark:data-[state=active]:bg-violet-600 data-[state=active]:!text-white data-[state=active]:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all flex items-center gap-2.5">
              <MessageSquare className="w-4 h-4" /> Contacts
            </TabsTrigger>
          </TabsList>

          {/* ══ Marketplace Moderation ══ */}
          <TabsContent value="moderation">
            <ModerationTab queryClient={queryClient} />
          </TabsContent>

          {/* ══ Orders Management ══ */}
          <TabsContent value="orders">
            <OrdersTab 
              queryClient={queryClient} 
              statusFilter={orderStatusFilter} 
              setStatusFilter={setOrderStatusFilter}
              onView={(id: string) => { setViewingOrderId(id); setIsOrderDetailsOpen(true); }}
            />
          </TabsContent>

          {/* ══ Products ══ */}
          <TabsContent value="products">
            <ProductsTab
              onAdd={() => { setEditingItem(null); setIsProductDialogOpen(true); }}
              onEdit={(p: any) => { setEditingItem(p); setIsProductDialogOpen(true); }}
              queryClient={queryClient}
            />
          </TabsContent>

          {/* ══ Pre-Builds ══ */}
          <TabsContent value="prebuilds">
            <PrebuildsTab
              onAdd={() => { setEditingItem(null); setIsPrebuildDialogOpen(true); }}
              onEdit={(p: any) => { setEditingItem(p); setIsPrebuildDialogOpen(true); }}
              queryClient={queryClient}
            />
          </TabsContent>

          {/* ══ Categories ══ */}
          <TabsContent value="categories">
            <CategoriesTab
              onAdd={() => { setEditingItem(null); setIsCategoryDialogOpen(true); }}
              onEdit={(c: any) => { setEditingItem(c); setIsCategoryDialogOpen(true); }}
              queryClient={queryClient}
            />
          </TabsContent>

          {/* ══ Custom PC Options ══ */}
          <TabsContent value="custompc">
            <CustomPCTab
              onAdd={() => { setEditingItem(null); setIsCustomPCOptionDialogOpen(true); }}
              onEdit={(o: any) => { setEditingItem(o); setIsCustomPCOptionDialogOpen(true); }}
              queryClient={queryClient}
            />
          </TabsContent>

          {/* ══ Contacts ══ */}
          <TabsContent value="contacts">
            <ContactsTab queryClient={queryClient} />
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialogs */}
      <ProductFormDialog open={isProductDialogOpen} onOpenChange={setIsProductDialogOpen} product={editingItem} />
      <CategoryFormDialog open={isCategoryDialogOpen} onOpenChange={setIsCategoryDialogOpen} category={editingItem} />
      <PrebuildFormDialog open={isPrebuildDialogOpen} onOpenChange={setIsPrebuildDialogOpen} prebuild={editingItem} />
      <CustomPCOptionDialog open={isCustomPCOptionDialogOpen} onOpenChange={setIsCustomPCOptionDialogOpen} option={editingItem} />
      <OrderDetailsDialog open={isOrderDetailsOpen} onOpenChange={setIsOrderDetailsOpen} orderId={viewingOrderId} />
    </div>
  );
};

// ══════════ Moderation Tab ══════════
const ModerationTab = ({ queryClient }: any) => {
  const { data, isLoading, refetch } = useQuery<any>({
    queryKey: ['admin-marketplace-listings'],
    queryFn: async () => {
      const res = await api.getProducts({ listingType: 'marketplace', limit: 100 });
      return res;
    }
  });

  const moderateMutation = useMutation({
    mutationFn: ({ id, marketplaceStatus, status }: any) =>
      api.moderateListing('product', id, { marketplaceStatus, status }),
    onSuccess: (_, vars) => {
      queryClient.invalidateQueries({ queryKey: ['admin-marketplace-listings'] });
      queryClient.invalidateQueries({ queryKey: ['marketplace-feed'] });
      toast({ title: `✅ Listing ${vars.marketplaceStatus}`, description: 'Marketplace status updated successfully.' });
    },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Failed', description: err.message })
  });

  const listings = data?.products || [];

  const statusBadge = (ms: string) => {
    const cfg: any = {
      pending: { cls: 'bg-amber-500/10 text-amber-600 border-amber-500/20', icon: <Clock className="w-3 h-3" />, label: 'Pending' },
      approved: { cls: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20', icon: <CheckCircle2 className="w-3 h-3" />, label: 'Approved' },
      rejected: { cls: 'bg-red-500/10 text-red-600 border-red-500/20', icon: <XCircle className="w-3 h-3" />, label: 'Rejected' },
    };
    const s = cfg[ms] || cfg.pending;
    return (
      <Badge className={`text-[9px] font-black uppercase border flex items-center gap-1 ${s.cls}`}>
        {s.icon} {s.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:!text-white">Marketplace Moderation</h2>
          <p className="text-slate-600 dark:text-slate-400 font-bold tracking-wide">Review products submitted by users for the marketplace.</p>
        </div>
        <Button variant="outline" size="sm" onClick={() => refetch()} className="h-12 px-8 rounded-2xl border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 font-black tracking-widest uppercase text-[10px] hover:bg-violet-600 hover:!text-white dark:!text-white hover:border-violet-500 transition-all duration-300 gap-2.5 shadow-xl">
          <RefreshCcw className="w-4 h-4" /> Refresh Listings
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-36 rounded-[2.5rem] bg-slate-100 dark:bg-white/[0.03] animate-pulse border border-slate-200 dark:border-white/5" />)}
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] backdrop-blur-sm">
          <Store className="w-24 h-24 text-violet-500/20 mx-auto mb-8" />
          <h3 className="text-3xl font-black opacity-30 tracking-tight">No Pending Listings</h3>
          <p className="text-slate-500 font-bold mt-2">There are no new listings to review.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {listings.map((item: any) => (
            <div key={item._id} className="group relative flex items-center justify-between p-7 rounded-[2.5rem] border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:bg-white/[0.08] hover:border-violet-500/40 transition-all duration-500 shadow-xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="flex items-center gap-6 relative z-10">
                <div className="w-24 h-24 rounded-3xl bg-slate-900 overflow-hidden shrink-0 border border-slate-200 dark:border-white/10 group-hover:border-violet-500/50 transition-all duration-500 shadow-2xl">
                  <img 
                    src={api.getImageUrl(item.image_urls || item.imageUrls || item.image_url || item.imageUrl || item.images)} 
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" 
                    alt={item.name} 
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = '/placeholder.svg';
                      (e.currentTarget as HTMLImageElement).classList.add('opacity-30', 'p-4');
                    }}
                  />
                </div>
                <div className="space-y-3">
                  <h3 className="font-black text-xl tracking-tight leading-none text-slate-900 dark:!text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">{item.name}</h3>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {statusBadge(item.marketplaceStatus || 'pending')}
                    <Badge variant="outline" className="text-[9px] font-black uppercase text-violet-400 border-violet-500/30 bg-violet-500/5">{item.condition || 'used'}</Badge>
                    <div className="text-sm font-black text-fuchsia-400 font-mono tracking-tighter">${item.price?.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 shrink-0 ml-4 relative z-10">
                {(item.marketplaceStatus !== 'approved') && (
                  <Button
                    size="sm"
                    className="h-12 px-8 bg-emerald-600 !text-white hover:bg-emerald-500 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-emerald-600/20 transition-all active:scale-95 border-b-4 border-emerald-800 hover:border-b-2 hover:translate-y-0.5"
                    onClick={() => moderateMutation.mutate({ id: item._id, marketplaceStatus: 'approved', status: 'published' })}
                    disabled={moderateMutation.isPending}
                  >
                    Authorize
                  </Button>
                )}
                {(item.marketplaceStatus !== 'rejected') && (
                  <Button
                    size="sm"
                    className="h-12 px-8 bg-red-600 !text-white hover:bg-red-500 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-red-600/20 transition-all active:scale-95 border-b-4 border-red-800 hover:border-b-2 hover:translate-y-0.5"
                    onClick={() => moderateMutation.mutate({ id: item._id, marketplaceStatus: 'rejected', status: 'draft' })}
                    disabled={moderateMutation.isPending}
                  >
                    Reject
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ══════════ Orders Tab ══════════
const OrdersTab = ({ queryClient, statusFilter, setStatusFilter, onView }: any) => {
  const { data, isLoading } = useQuery<any>({
    queryKey: ['admin-orders', statusFilter],
    queryFn: () => api.getAllOrders({ status: statusFilter === 'all' ? undefined : statusFilter, limit: 50 })
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status, paymentStatus }: any) => api.updateOrder(id, { status, paymentStatus }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      toast({ title: '✅ Order Updated', description: 'Order status has been updated.' });
    },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Failed', description: err.message })
  });

  const orders = data?.orders || data || [];
  const statuses = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];
  const statusColors: any = {
    pending: 'bg-amber-500 admin-status-badge shadow-amber-500/20',
    processing: 'bg-blue-500 admin-status-badge shadow-blue-500/20',
    shipped: 'bg-indigo-500 admin-status-badge shadow-indigo-500/20',
    delivered: 'bg-emerald-500 admin-status-badge shadow-emerald-500/20',
    cancelled: 'bg-red-500 admin-status-badge shadow-red-500/20',
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:!text-white">Order Management</h2>
          <p className="text-slate-600 dark:text-slate-400 font-bold tracking-wide">View and update the status of all customer orders.</p>
        </div>
        <div className="flex gap-2 flex-wrap bg-slate-100/80 dark:bg-white/5 p-2 rounded-2xl border border-slate-200 dark:border-white/5 backdrop-blur-3xl">
          {statuses.map(s => (
            <Button
              key={s}
              size="sm"
              variant={statusFilter === s ? 'default' : 'ghost'}
              onClick={() => setStatusFilter(s)}
              className={`rounded-xl px-5 h-10 font-black text-[10px] uppercase tracking-widest transition-all ${statusFilter === s ? 'bg-violet-600 !text-white shadow-lg shadow-violet-500/30' : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:!text-white hover:bg-slate-200/80 dark:bg-white/10'}`}
            >
              {s}
            </Button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-52 rounded-[2.5rem] bg-slate-100 dark:bg-white/[0.03] animate-pulse border border-slate-200 dark:border-white/5" />)}
        </div>
      ) : orders.length === 0 ? (
        <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] backdrop-blur-sm">
          <ShoppingCart className="w-24 h-24 text-violet-500/20 mx-auto mb-8" />
          <h3 className="text-3xl font-black opacity-30 tracking-tight">No Orders Found</h3>
          <p className="text-slate-500 font-bold mt-2">Filter state: {statusFilter}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {orders.map((order: any) => (
            <div key={order._id} className="group relative p-8 rounded-[3rem] border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:bg-white/[0.08] hover:border-violet-500/40 transition-all duration-500 shadow-xl flex flex-col justify-between overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              
              <div className="flex items-start justify-between gap-4 relative z-10">
                <div>
                  <div className="font-black text-[11px] uppercase tracking-[0.25em] text-violet-500 mb-2">OrderID-{order._id?.slice(-6).toUpperCase()}</div>
                  <div className="font-black text-2xl tracking-tighter leading-none mb-6 text-slate-900 dark:!text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">
                    #{order.orderNumber || 'PENDING-ID'}
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-violet-600/10 flex items-center justify-center border border-violet-500/20 group-hover:scale-110 transition-transform shadow-lg">
                        <User className="w-5 h-5 text-violet-400" />
                      </div>
                      <div>
                        <div className="text-sm font-black text-slate-900 dark:!text-white uppercase tracking-tight truncate max-w-[200px]">
                          {order.buyer?.name || order.user?.name || 'Guest User'}
                        </div>
                        <div className="text-[11px] font-bold text-slate-500 lowercase opacity-80 tracking-wide font-mono">
                          {order.buyer?.email || order.user?.email || 'N/A'}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black tracking-tighter text-violet-400 font-mono shadow-violet-500/20">${(order.total || order.totalAmount || 0).toLocaleString()}</div>
                  <div className="flex items-center gap-2 mt-3 justify-end flex-wrap max-w-[150px]">
                    <Badge className={`text-[9px] font-black uppercase admin-status-badge border-0 px-3 py-1 rounded-full shadow-lg ${statusColors[order.status] || 'bg-slate-500'}`}>
                      {order.status || 'pending'}
                    </Badge>
                    <Badge className={`text-[9px] font-black uppercase admin-status-badge border-0 px-3 py-1 rounded-full shadow-lg ${order.paymentStatus === 'paid' ? 'bg-emerald-500' : 'bg-amber-500'}`}>
                      {order.paymentStatus || 'unpaid'}
                    </Badge>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-8 mt-6 border-t border-slate-200 dark:border-white/5 relative z-10">
                <Button 
                   size="icon"
                   className="h-12 w-12 shrink-0 rounded-2xl bg-violet-600 !text-white hover:bg-violet-500 transition-all shadow-xl shadow-violet-600/20 active:scale-90"
                   onClick={() => onView(order._id)}
                >
                   <Eye className="w-5 h-5" />
                </Button>
                
                <div className="flex-1 grid grid-cols-2 gap-3">
                   <div className="relative group/select">
                      <Truck className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400 pointer-events-none group-hover/select:scale-110 transition-transform" />
                      <Select defaultValue={order.status || 'pending'} onValueChange={val => updateMutation.mutate({ id: order._id, status: val })}>
                         <SelectTrigger className="h-12 pl-10 rounded-2xl bg-slate-200/50 dark:bg-black/60 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-widest focus:ring-violet-500/40 hover:border-violet-500/50 transition-all">
                            <SelectValue />
                         </SelectTrigger>
                         <SelectContent className="bg-white dark:bg-[#0f0a25] border-slate-200 dark:border-white/10 rounded-[1.5rem] shadow-2xl backdrop-blur-xl">
                            {['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s => (
                               <SelectItem key={s} value={s} className="font-black text-[10px] uppercase tracking-widest text-slate-900 dark:text-slate-400 focus:text-violet-400 focus:bg-violet-500/10 cursor-pointer">{s}</SelectItem>
                            ))}
                         </SelectContent>
                      </Select>
                   </div>
                   <div className="relative group/select">
                      <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400 pointer-events-none group-hover/select:scale-110 transition-transform" />
                      <Select defaultValue={order.paymentStatus || 'unpaid'} onValueChange={val => updateMutation.mutate({ id: order._id, paymentStatus: val })}>
                         <SelectTrigger className="h-12 pl-10 rounded-2xl bg-slate-200/50 dark:bg-black/60 border-slate-200 dark:border-white/10 text-slate-900 dark:text-white text-[10px] font-black uppercase tracking-widest focus:ring-violet-500/40 hover:border-violet-500/50 transition-all">
                            <SelectValue />
                         </SelectTrigger>
                         <SelectContent className="bg-white dark:bg-[#0f0a25] border-slate-200 dark:border-white/10 rounded-[1.5rem] shadow-2xl backdrop-blur-xl">
                            {['unpaid', 'paid', 'refunded'].map(s => (
                               <SelectItem key={s} value={s} className="font-black text-[10px] uppercase tracking-widest text-slate-900 dark:text-slate-400 focus:text-violet-400 focus:bg-violet-500/10 cursor-pointer">{s}</SelectItem>
                            ))}
                         </SelectContent>
                      </Select>
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ══════════ Generic List Tab ══════════
const AdminListTab = ({ title, fetchFn, queryKey, onAdd, onEdit, onDelete, renderItem, addLabel }: any) => {
  const { data, isLoading } = useQuery<any>({ queryKey, queryFn: fetchFn });
  const items = data?.products || data?.categories || data?.prebuilts || data || [];

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:!text-white">{title}</h2>
        <Button onClick={onAdd} className="h-14 px-10 bg-gradient-to-r from-violet-600 to-indigo-700 hover:from-violet-500 hover:to-indigo-600 !text-white rounded-2xl font-black text-xs uppercase tracking-widest transition-all gap-2.5 shadow-2xl shadow-violet-500/30">
          <Plus className="w-5 h-5" /> {addLabel}
        </Button>
      </div>
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-32 rounded-[2.5rem] bg-slate-100 dark:bg-white/[0.03] animate-pulse border border-slate-200 dark:border-white/5" />)}
        </div>
      ) : items.length === 0 ? (
        <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02]">
          <Package className="w-24 h-24 text-violet-500/20 mx-auto mb-8" />
          <h3 className="text-3xl font-black opacity-30 tracking-tight">No items yet</h3>
          <Button onClick={onAdd} className="mt-8 bg-violet-600 hover:bg-violet-500 !text-white rounded-2xl font-black text-xs h-14 px-10 shadow-2l">{addLabel}</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-100">
          {items.map((item: any) => renderItem(item))}
        </div>
      )}
    </div>
  );
};

// ══════════ Products Tab ══════════
const ProductsTab = ({ onAdd, onEdit, queryClient }: any) => {
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteProduct(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-products'] }); toast({ title: '✅ Product Deleted' }); },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Failed', description: err.message })
  });

  return (
    <AdminListTab
      title="All Products"
      fetchFn={() => api.getProducts({ limit: 100 })}
      queryKey={['admin-products']}
      onAdd={onAdd}
      onEdit={onEdit}
      addLabel="New Product"
      renderItem={(item: any) => (
        <div key={item._id} className="group relative flex items-center justify-between p-6 rounded-[2.5rem] border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:bg-white/[0.08] hover:border-violet-500/40 transition-all duration-500 shadow-xl overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-20 h-20 rounded-[1.5rem] bg-black overflow-hidden shrink-0 border border-slate-200 dark:border-white/10 group-hover:border-violet-500/50 transition-all duration-500 shadow-2xl">
              <img src={api.getImageUrl(item.imageUrls || item.imageUrl)} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" alt={item.name} />
            </div>
            <div className="space-y-2">
              <div className="font-black text-lg tracking-tight leading-none text-slate-900 dark:!text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">{item.name}</div>
              <div className="flex items-center gap-2.5">
                <Badge variant="outline" className="text-[8px] uppercase font-black bg-violet-500/10 text-violet-400 border-violet-500/20">{item.listingType || 'catalog'}</Badge>
                <div className="text-[10px] text-slate-600 dark:text-slate-400 font-bold font-mono tracking-[0.1em]">
                  <span className="text-fuchsia-400">${item.price?.toLocaleString()}</span> • STOCK: {item.stock ?? 0}
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2.5 shrink-0 relative z-10">
            <Button size="icon" variant="outline" className="h-11 w-11 rounded-2xl border-violet-500/20 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:!text-white transition-all shadow-inner" onClick={() => onEdit(item)}><Edit3 className="w-5 h-5" /></Button>
            <Button size="icon" variant="ghost" className="h-11 w-11 rounded-2xl text-red-500 hover:bg-red-500 hover:!text-white border border-transparent hover:border-red-400 transition-all duration-300" onClick={() => { if(confirm('Purge asset from system?')) deleteMutation.mutate(item._id || item.id); }}>
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      )}
    />
  );
};

// ══════════ Pre-Builds Tab ══════════
const PrebuildsTab = ({ onAdd, onEdit, queryClient }: any) => {
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deletePrebuild(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-prebuilds'] }); toast({ title: '✅ Pre-Build Deleted' }); },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Failed', description: err.message })
  });

  return (
    <AdminListTab
      title="All Pre-Builds"
      fetchFn={() => api.getPrebuilts({ limit: 100 })}
      queryKey={['admin-prebuilds']}
      onAdd={onAdd}
      onEdit={onEdit}
      addLabel="New Pre-Build"
      renderItem={(item: any) => (
        <div key={item._id} className="group relative flex items-center justify-between p-7 rounded-[2.5rem] border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:bg-white/[0.08] hover:border-emerald-500/40 transition-all duration-500 shadow-xl overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-20 h-20 rounded-[1.5rem] bg-black overflow-hidden shrink-0 border border-slate-200 dark:border-white/10 group-hover:border-emerald-500/50 transition-all duration-500 shadow-2xl">
              <img src={api.getImageUrl(item.imageUrls || item.imageUrl)} className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" alt={item.title || item.name} />
            </div>
            <div className="space-y-2">
              <div className="font-black text-lg tracking-tight leading-none text-slate-900 dark:!text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{item.title || item.name}</div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="outline" className="text-[8px] uppercase font-black bg-emerald-500/10 text-emerald-400 border-emerald-500/20">{item.status || 'active'}</Badge>
                <div className="text-[10px] text-slate-600 dark:text-slate-400 font-bold font-mono tracking-[0.1em]">
                  <span className="text-emerald-400">${item.price?.toLocaleString()}</span> • {item.components?.length || 0} MODULES
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2.5 shrink-0 relative z-10">
            <Button size="icon" variant="outline" className="h-11 w-11 rounded-2xl border-emerald-500/20 bg-emerald-600/10 text-emerald-400 hover:bg-emerald-600 hover:!text-white transition-all shadow-inner" onClick={() => onEdit(item)}><Edit3 className="w-5 h-5" /></Button>
            <Button size="icon" variant="ghost" className="h-11 w-11 rounded-2xl text-red-500 hover:bg-red-500 hover:text-slate-900 dark:!text-white border border-transparent hover:border-red-400 transition-all duration-300" onClick={() => { if(confirm('Delete blueprint configuration?')) deleteMutation.mutate(item._id || item.id); }}>
              <Trash2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      )}
    />
  );
};

// ══════════ Categories Tab ══════════
const CategoriesTab = ({ onAdd, onEdit, queryClient }: any) => {
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteCategory(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-categories'] }); toast({ title: '✅ Category Deleted' }); },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Failed', description: err.message })
  });

  return (
    <AdminListTab
      title="All Categories"
      fetchFn={() => api.getCategories()}
      queryKey={['admin-categories']}
      onAdd={onAdd}
      onEdit={onEdit}
      addLabel="New Category"
      renderItem={(item: any) => (
        <div key={item._id} className="group relative flex items-center justify-between p-6 rounded-[2.5rem] border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:bg-white/[0.08] hover:border-violet-500/40 transition-all duration-500 shadow-xl overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          <div className="flex items-center gap-6 relative z-10">
            <div className="w-20 h-20 rounded-[1.5rem] bg-violet-900/20 flex items-center justify-center border border-slate-200 dark:border-white/10 group-hover:border-violet-500/50 transition-all duration-500 shadow-2xl">
              <Layers className="w-10 h-10 text-violet-400 opacity-40 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
            </div>
            <div className="space-y-2">
              <div className="font-black text-xl tracking-tight leading-none text-slate-900 dark:!text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors">{item.name}</div>
              <div className="flex items-center gap-2.5">
                <Badge variant="outline" className="text-[9px] uppercase font-black bg-violet-500/10 text-violet-400 border-violet-500/20">Class-{item._id?.slice(-4).toUpperCase()}</Badge>
                <div className="text-[10px] text-slate-600 dark:text-slate-400 font-bold font-mono tracking-widest">
                  ACTIVE NODES: {item.productCount || 0}
                </div>
              </div>
            </div>
          </div>
          <div className="flex gap-2.5 shrink-0 relative z-10">
             <Button size="icon" variant="outline" className="h-12 w-12 rounded-2xl border-violet-500/20 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:!text-white transition-all shadow-inner" onClick={() => onEdit(item)}><Edit3 className="w-5 h-5" /></Button>
             <Button size="icon" className="h-12 w-12 rounded-2xl bg-red-600 !text-white hover:bg-red-500 shadow-lg shadow-red-600/20" onClick={() => { if(confirm('Purge class from system?')) deleteMutation.mutate(item._id || item.id); }}>
               <Trash2 className="w-5 h-5" />
             </Button>
          </div>
        </div>
      )}
    />
  );
};

// ══════════ Custom PC Options Tab ══════════
const CustomPCTab = ({ onAdd, onEdit, queryClient }: any) => {
  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteCustomOption(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-custom-options'] }); toast({ title: '✅ Module Purged' }); },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Purge Failed', description: err.message })
  });

  const toggleActiveMutation = useMutation({
    mutationFn: ({ id, isActive }: any) => api.updateCustomOption(id, { isActive }),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-custom-options'] }); toast({ title: '✅ Matrix Updated' }); },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Update Failed', description: err.message })
  });

  const { data, isLoading } = useQuery<any>({
    queryKey: ['admin-custom-options'],
    queryFn: () => api.getCustomOptions({ limit: 100 })
  });

  const options = data?.options || data?.data || [];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:!text-white">Custom PC Builder Options</h2>
          <p className="text-slate-600 dark:text-slate-400 font-bold tracking-wide">Manage parts available in the PC configurator. Options must have <code className="bg-muted px-1 rounded font-black text-xs">isActive: true</code> to appear in the builder.</p>
        </div>
        <Button onClick={onAdd} className="h-14 px-10 bg-gradient-to-r from-violet-600 to-indigo-700 hover:from-violet-500 hover:to-indigo-600 !text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-2xl shadow-violet-500/30 text-[10px]">
          <Plus className="w-5 h-5 mr-1" /> Add Part Option
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-32 rounded-[2.5rem] bg-slate-100 dark:bg-white/[0.03] animate-pulse border border-slate-200 dark:border-white/5" />)}
        </div>
      ) : options.length === 0 ? (
        <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02]">
          <Cpu className="w-24 h-24 text-violet-500/20 mx-auto mb-8" />
          <h3 className="text-3xl font-black opacity-30 tracking-tight">No Custom PC Options</h3>
          <Button onClick={onAdd} className="mt-8 bg-violet-600 hover:bg-violet-500 !text-white rounded-2xl font-black text-xs h-14 px-10 shadow-xl">Add First Option</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {options.map((opt: any) => (
            <div key={opt._id} className="group relative flex items-center justify-between p-7 rounded-[2.5rem] border border-slate-200 dark:border-white/5 bg-slate-100 dark:bg-white/[0.04] hover:bg-slate-200 dark:bg-white/[0.08] hover:border-violet-500/40 transition-all duration-500 shadow-xl overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              <div className="flex items-center gap-6 relative z-10">
                <div className={`w-16 h-16 rounded-[1.25rem] flex items-center justify-center shrink-0 border border-slate-200 dark:border-white/10 ${opt.isActive ? 'bg-violet-600/20 group-hover:bg-violet-600/30' : 'bg-slate-900'} transition-all shadow-lg`}>
                  <Cpu className={`w-8 h-8 ${opt.isActive ? 'text-violet-400 opacity-100' : 'text-slate-600 opacity-40'}`} />
                </div>
                <div className="space-y-2">
                  <div className="font-black text-xl text-slate-900 dark:!text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors leading-none">{opt.title}</div>
                  <div className="flex items-center gap-2.5">
                    <Badge variant="outline" className={`text-[9px] uppercase font-black border-0 px-3 py-1 rounded-full ${opt.isActive ? 'bg-emerald-500 !text-white shadow-emerald-500/20 shadow-lg' : 'bg-slate-700 text-slate-600 dark:text-slate-400'}`}>
                      {opt.isActive ? 'ACTIVE' : 'OFFLINE'}
                    </Badge>
                    <span className="text-[10px] text-fuchsia-400 font-black font-mono tracking-tighter shadow-fuchsia-500/5">+${(opt.estimatedPrice || 0).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0 relative z-10">
                <Button
                  size="sm"
                  className={`h-11 px-5 rounded-xl font-black text-[10px] uppercase tracking-widest transition-all shadow-lg active:scale-95 ${opt.isActive ? 'bg-red-600 !text-white hover:bg-red-500 border-b-4 border-red-800' : 'bg-emerald-600 !text-white hover:bg-emerald-500 border-b-4 border-emerald-800'}`}
                  onClick={() => toggleActiveMutation.mutate({ id: opt._id, isActive: !opt.isActive })}
                >
                  {opt.isActive ? 'Disable' : 'Enable'}
                </Button>
                <Button size="icon" variant="outline" className="h-11 w-11 rounded-xl border-violet-500/20 bg-violet-600/10 text-violet-400 hover:bg-violet-600 hover:!text-white transition-all shadow-inner" onClick={() => onEdit(opt)}><Edit3 className="w-5 h-5" /></Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ══════════ Contacts Tab ══════════
const ContactsTab = ({ queryClient }: any) => {
  const [statusFilter, setStatusFilter] = useState('all');
  
  const { data, isLoading } = useQuery<any>({
    queryKey: ['admin-contacts', statusFilter],
    queryFn: () => api.getContacts({ 
      status: statusFilter === 'all' ? undefined : statusFilter, 
      limit: 50 
    })
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, status }: any) => api.updateContact(id, { status }),
    onSuccess: () => { 
      queryClient.invalidateQueries({ queryKey: ['admin-contacts'] }); 
      toast({ title: '✅ Comms Stream Updated' }); 
    },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Bridge Error', description: err.message })
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.deleteContact(id),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['admin-contacts'] }); toast({ title: '✅ Log Expunged' }); },
    onError: (err: any) => toast({ variant: 'destructive', title: 'Purge Failed', description: err.message })
  });

  const contacts = data?.contacts || [];
  const statusColors: any = {
    new: 'bg-violet-600 admin-status-badge shadow-violet-500/20',
    in_progress: 'bg-amber-600 admin-status-badge shadow-amber-500/20',
    resolved: 'bg-emerald-600 admin-status-badge shadow-emerald-500/20',
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-2">
          <h2 className="text-4xl font-black tracking-tight text-slate-900 dark:!text-white">Contact Submissions</h2>
          <p className="text-slate-600 dark:text-slate-400 font-bold tracking-wide">Review and manage support requests from users.</p>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={() => queryClient.invalidateQueries({ queryKey: ['admin-contacts'] })} className="h-12 px-6 rounded-2xl border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 font-black tracking-widest hover:bg-violet-600 hover:!text-white dark:!text-white transition-all shadow-xl">
            <RefreshCcw className="w-4 h-4 mr-2" />Refresh
          </Button>
          <div className="flex gap-2 bg-slate-100/80 dark:bg-white/5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/5 backdrop-blur-3xl">
            {['all', 'new', 'in_progress', 'resolved'].map(s => (
              <Button
                key={s}
                size="sm"
                variant={statusFilter === s ? 'default' : 'ghost'}
                onClick={() => setStatusFilter(s)}
                className={`rounded-xl px-5 h-10 font-black text-[9px] uppercase tracking-[0.15em] transition-all ${statusFilter === s ? 'bg-violet-600 !text-white shadow-lg' : 'text-slate-500 hover:!text-white hover:bg-slate-200/80 dark:bg-white/10 dark:hover:!text-white'}`}
              >
                {s.replace('_', ' ')}
              </Button>
            ))}
          </div>
        </div>
      </div>
      
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(6)].map((_, i) => <div key={i} className="h-44 rounded-[2.5rem] bg-slate-100 dark:bg-white/[0.03] animate-pulse border border-slate-200 dark:border-white/5" />)}
        </div>
      ) : contacts.length === 0 ? (
        <div className="text-center py-32 rounded-[3.5rem] border-2 border-dashed border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/[0.02] backdrop-blur-sm">
          <MessageSquare className="w-24 h-24 text-violet-500/20 mx-auto mb-8" />
          <h3 className="text-3xl font-black opacity-30 tracking-tight"></h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {contacts.map((c: any) => (
            <div key={c._id} className="group relative p-8 rounded-[3.5rem] border border-slate-200 dark:border-white/5 bg-white dark:bg-white/[0.04] hover:bg-slate-50 dark:bg-white/[0.08] hover:border-violet-500/40 transition-all duration-500 shadow-2xl overflow-hidden relative">
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-violet-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
               <div className="relative z-10 space-y-8">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-5">
                      <div className="w-14 h-14 rounded-full bg-violet-600/10 flex items-center justify-center border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.2)] group-hover:scale-110 transition-transform">
                        <User className="w-7 h-7 text-violet-400" />
                      </div>
                      <div>
                        <div className="font-black text-2xl text-slate-900 dark:!text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors leading-none mb-1.5">{c.name}</div>
                        <div className="text-[12px] font-bold text-violet-400 font-mono tracking-wider opacity-80">{c.email}</div>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      <Badge className={`text-[9px] font-black uppercase border-0 px-4 py-1.5 rounded-full shadow-xl admin-status-badge transition-colors duration-300 ${statusColors[c.status] || statusColors.new}`}>
                        {c.status || 'new'}
                      </Badge>
                      {c.phone && <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] opacity-60">{c.phone}</div>}
                    </div>
                  </div>
                  
                  <div className="p-7 rounded-[2rem] bg-slate-50 dark:bg-black/50 border border-slate-200 dark:border-white/5 text-base text-slate-700 dark:text-slate-300 font-medium leading-relaxed min-h-[120px] shadow-inner transition-all duration-300">
                    "{c.message}"
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-white/5">
                    <div className="flex gap-3">
                      {c.status !== 'in_progress' && (
                        <Button size="sm" className="h-11 px-6 rounded-2xl bg-amber-600 !text-white font-black text-[9px] uppercase tracking-widest shadow-xl shadow-amber-600/20 active:scale-95 transition-all"
                          onClick={() => updateMutation.mutate({ id: c._id, status: 'in_progress' })}>
                          In Progress
                        </Button>
                      )}
                      {c.status !== 'resolved' && (
                        <Button size="sm" className="h-11 px-6 rounded-2xl bg-emerald-600 !text-white font-black text-[9px] uppercase tracking-widest shadow-xl shadow-emerald-600/20 active:scale-95 transition-all"
                          onClick={() => updateMutation.mutate({ id: c._id, status: 'resolved' })}>
                          Resolve
                        </Button>
                      )}
                    </div>
                    <div className="flex gap-3">
                      <Button 
                         size="icon" 
                         className="h-11 w-11 bg-violet-600 !text-white hover:bg-violet-500 rounded-2xl shadow-xl active:scale-90 transition-all border-t border-slate-300 dark:border-white/20"
                         onClick={() => window.location.href = `mailto:${c.email}`}
                      >
                        <Mail className="w-5 h-5" />
                      </Button>
                      <Button 
                        size="icon" 
                        className="h-11 w-11 bg-red-600 !text-white hover:bg-red-500 rounded-2xl shadow-xl active:scale-90 transition-all border-t border-slate-300 dark:border-white/20"
                        onClick={() => { if(confirm('Erase transmission record?')) deleteMutation.mutate(c._id); }}
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>
                  </div>
               </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
