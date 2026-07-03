import { useAuth } from '@/hooks/useAuth';
import { motion } from 'framer-motion';
import { 
  User, Mail, Phone, MapPin, ShieldCheck, 
  Package, History, Bell, CreditCard, 
  Settings, LogOut, Camera, Star, Zap,
  TrendingUp, ShoppingBag, LayoutGrid, DollarSign,
  CheckCircle2, Clock, XCircle, Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { format } from 'date-fns';
import { useState } from 'react';
import { SellProductDialog } from '@/components/marketplace/SellProductDialog';

const Profile = () => {
  const { user, profile, signOut } = useAuth();
  const [sellOpen, setSellOpen] = useState(false);

  const { data: dashboardData } = useQuery({
    queryKey: ['user-dashboard'],
    queryFn: () => api.getUserDashboard(),
    enabled: !!user
  });

  // Destructure for easier access
  const dashboard = dashboardData?.dashboard || dashboardData || {};

  const { data: inventoryData } = useQuery({
    queryKey: ['user-inventory'],
    queryFn: () => api.getMyInventory(),
    enabled: !!user
  });

  const { data: purchasesData } = useQuery({
    queryKey: ['user-purchases'],
    queryFn: () => api.getMyPurchases(),
    enabled: !!user
  });

  const stats = [
    { label: 'Orders Placed', value: dashboard?.ordersPlaced || '0', icon: <Package className="w-4 h-4" /> },
    { label: 'Inventory', value: dashboard?.inventoryCount || '0', icon: <LayoutGrid className="w-4 h-4" /> },
    { label: 'Total Spent', value: `$${(dashboard?.totalSpent || 0).toLocaleString()}`, icon: <DollarSign className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] py-16 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* ── Top Header Card ── */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative rounded-[2.5rem] border border-slate-200 dark:border-white/10 overflow-hidden shadow-2xl bg-white dark:bg-slate-950 text-slate-900 dark:text-white"
        >
          {/* Background Glows */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 blur-[100px] -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-600/10 blur-[100px] -ml-32 -mb-32" />

          <div className="p-8 md:p-12 relative z-10">
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start text-center md:text-left">
              <div className="relative group">
                <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-violet-600 to-indigo-700 p-1.5 shadow-[0_0_40px_rgba(139,92,246,0.3)]">
                  <div className="w-full h-full rounded-full bg-slate-100 dark:bg-[#0a0026] flex items-center justify-center text-5xl md:text-6xl font-black text-slate-900 dark:text-white uppercase italic tracking-tighter shadow-inner">
                    {(profile?.name || user?.email || "?").charAt(0)}
                  </div>
                </div>
              </div>

              <div className="flex-1 space-y-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-3">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tighter uppercase italic">{profile?.name || 'Valued Member'}</h1>
                    <Badge variant="secondary" className="bg-violet-500/10 text-violet-400 border border-violet-500/20 px-4 py-1 rounded-lg font-black uppercase tracking-[0.2em] text-[10px]">
                      {profile?.role === 'admin' ? '🛡️ Administrator' : '💎 Elite Member'}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground font-medium flex items-center justify-center md:justify-start gap-2">
                    <Mail className="w-4 h-4" /> {user?.email}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
                  {stats.map((stat, idx) => (
                    <div key={idx} className="bg-slate-50 dark:bg-white/5 rounded-[1.5rem] p-6 border border-slate-200 dark:border-white/10 backdrop-blur-sm group hover:border-violet-500/50 transition-all duration-500 shadow-inner">
                      <div className="flex items-center gap-3 mb-2 text-slate-500 dark:text-slate-400 uppercase tracking-[0.2em] text-[9px] font-black group-hover:text-violet-500 dark:group-hover:text-violet-400">
                        {stat.icon}
                        {stat.label}
                      </div>
                      <div className="text-3xl font-black text-slate-900 dark:text-white tracking-tighter">{stat.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-4 w-full md:w-auto">
                <Button className="h-12 rounded-xl border-violet-500/20 bg-violet-600/10 hover:bg-violet-600 hover:text-white text-violet-400 font-black uppercase tracking-widest text-[10px] transition-all shadow-inner">
                  <Settings className="w-4 h-4 mr-2" /> Edit Profile
                </Button>
                <Button variant="destructive" className="h-12 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-red-500/20" onClick={signOut}>
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </Button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── Tabs Section ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <Tabs defaultValue="dashboard" className="w-full">
              <TabsList className="bg-slate-100/80 dark:bg-white/5 p-1.5 rounded-2xl border border-slate-200 dark:border-white/10 mb-10 flex overflow-x-auto w-full md:w-fit gap-2">
                <TabsTrigger value="dashboard" className="rounded-xl px-8 py-3 font-black text-[10px] uppercase tracking-[0.2em] admin-status-badge data-[state=active]:bg-violet-600 data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 flex items-center gap-2 transition-all">
                  <LayoutGrid className="w-4 h-4" /> Dashboard
                </TabsTrigger>
                <TabsTrigger value="inventory" className="rounded-xl px-8 py-3 font-black text-[10px] uppercase tracking-[0.2em] admin-status-badge data-[state=active]:bg-violet-600 data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 flex items-center gap-2 transition-all">
                  <ShoppingBag className="w-4 h-4" /> My Products
                </TabsTrigger>
                <TabsTrigger value="purchases" className="rounded-xl px-8 py-3 font-black text-[10px] uppercase tracking-[0.2em] admin-status-badge data-[state=active]:bg-violet-600 data-[state=active]:shadow-lg data-[state=active]:shadow-violet-500/20 flex items-center gap-2 transition-all">
                  <History className="w-4 h-4" /> History
                </TabsTrigger>
              </TabsList>

              <TabsContent value="dashboard" className="mt-0 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="bg-white dark:bg-[#0d0033] border border-slate-200 dark:border-violet-500/20 text-slate-900 dark:text-white rounded-[2.5rem] overflow-hidden relative group p-8 shadow-2xl">
                    <CardHeader className="p-0 mb-6">
                      <Zap className="w-10 h-10 text-violet-500/20 absolute top-6 right-6 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700" />
                      <CardTitle className="text-slate-900 dark:text-white text-2xl uppercase italic tracking-tighter">Sales Activity</CardTitle>
                      <CardDescription className="text-violet-500 dark:text-violet-400/50 text-[10px] uppercase font-bold tracking-widest mt-1">Track your earnings</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="text-5xl font-black mb-2 tracking-tighter">${(dashboard?.totalSalesAmount || 0).toLocaleString()}</div>
                      <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">Total Revenue</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white dark:bg-[#0f0a21] border border-slate-200 dark:border-white/5 rounded-[2.5rem] overflow-hidden relative group p-8">
                    <CardHeader className="p-0 mb-6">
                      <TrendingUp className="w-10 h-10 text-emerald-500/10 absolute top-6 right-6" />
                      <CardTitle className="text-slate-900 dark:text-white text-2xl uppercase italic tracking-tighter">Inventory Overview</CardTitle>
                      <CardDescription className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Manage your active products</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 space-y-5">
                      <div className="flex justify-between items-center border-b border-slate-200 dark:border-white/5 pb-3">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Components</span>
                        <span className="text-2xl font-black text-slate-900 dark:text-white">{dashboard?.productInventoryCount || '0'}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Builds</span>
                        <span className="text-2xl font-black text-slate-900 dark:text-white">{dashboard?.buildInventoryCount || '0'}</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>

              <TabsContent value="inventory" className="mt-0">
                <div className="bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-10 shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-2xl font-black flex items-center gap-3 uppercase italic tracking-tighter">
                      <LayoutGrid className="w-6 h-6 text-violet-500" />
                      My Inventory
                    </h3>
                    <Button
                      size="sm"
                      onClick={() => setSellOpen(true)}
                      className="bg-violet-600 hover:bg-violet-700 admin-status-badge rounded-xl h-11 px-6 font-black text-[10px] uppercase tracking-[0.2em] shadow-lg shadow-violet-500/20"
                    >
                      <Plus className="w-4 h-4 mr-2" /> Sell Product
                    </Button>
                  </div>
                  <div className="space-y-4">
                    {inventoryData?.products?.length > 0 ? (
                      inventoryData.products.map((item: any) => {
                        const ms = item.marketplaceStatus || 'pending';
                        const statusConfig = {
                          approved: { icon: <CheckCircle2 className="w-3 h-3" />, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20', label: 'Approved' },
                          pending: { icon: <Clock className="w-3 h-3" />, color: 'text-amber-400 bg-amber-500/10 border-amber-500/20', label: 'Pending' },
                          rejected: { icon: <XCircle className="w-3 h-3" />, color: 'text-red-400 bg-red-500/10 border-red-500/20', label: 'Rejected' },
                        }[ms] || { icon: <Clock className="w-3 h-3" />, color: 'text-slate-500 bg-slate-100/80 dark:bg-white/5', label: ms };
                        return (
                          <div key={item._id} className="flex items-center justify-between p-5 rounded-[2rem] bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-violet-500/30 transition-all group overflow-hidden relative shadow-inner">
                            <div className="absolute inset-0 bg-violet-600/0 group-hover:bg-violet-600/5 transition-colors" />
                            <div className="flex items-center gap-5 relative z-10">
                              <div className="w-14 h-14 rounded-xl bg-muted overflow-hidden shrink-0">
                                <img 
                                  src={api.getImageUrl(item.image_urls || item.imageUrls || item.image_url || item.imageUrl || item.images)} 
                                  className="w-full h-full object-cover" 
                                  alt={item.name} 
                                  onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).src = '/placeholder.svg';
                                    (e.currentTarget as HTMLImageElement).classList.add('opacity-30', 'p-2');
                                  }}
                                />
                              </div>
                              <div>
                                <div className="font-black text-sm mb-1">{item.name}</div>
                                <div className="flex items-center gap-2">
                                  <Badge className={`text-[9px] font-black uppercase border flex items-center gap-1 ${statusConfig.color}`}>
                                    {statusConfig.icon} {statusConfig.label}
                                  </Badge>
                                  <span className="text-[10px] text-muted-foreground font-bold uppercase">{item.condition || 'used'}</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-right shrink-0">
                              <div className="font-black text-lg">${item.price?.toLocaleString()}</div>
                              <div className="text-[10px] text-muted-foreground uppercase font-bold">{item.stock ?? 0} in stock</div>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="text-center py-20 bg-slate-100/80 dark:bg-white/5 rounded-[2rem] border border-slate-200 dark:border-white/5">
                        <Package className="w-16 h-16 text-slate-800 mx-auto mb-6" />
                        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-8">No products found.</p>
                        <Button onClick={() => setSellOpen(true)} className="h-14 px-10 bg-violet-600 hover:bg-violet-700 text-white rounded-2xl font-black text-[10px] uppercase tracking-[0.3em] shadow-xl shadow-violet-500/20">
                          <Plus className="w-4 h-4 mr-2" /> Add First Product
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="purchases" className="mt-0">
                <div className="bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl border border-slate-200 dark:border-white/10 rounded-[2.5rem] p-10 shadow-2xl space-y-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-black flex items-center gap-3 uppercase italic tracking-tighter text-slate-900 dark:text-white">
                      <History className="w-6 h-6 text-violet-500" />
                      Purchase History
                    </h3>
                  </div>
                  
                  <div className="space-y-4">
                    {(() => {
                      const purchases = purchasesData?.purchases || purchasesData?.orders || [];
                      if (!purchases.length) return (
                        <div className="text-center py-20 bg-slate-100/80 dark:bg-white/5 rounded-[2rem] border border-dashed border-slate-200 dark:border-white/10">
                          <ShoppingBag className="w-16 h-16 text-slate-800 mx-auto mb-6 opacity-20" />
                          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">No transactions recorded yet.</p>
                        </div>
                      );
                      return purchases.map((p: any) => (
                        <div key={p._id} className="flex items-center justify-between p-6 rounded-[2rem] bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/5 hover:border-violet-500/30 transition-all group overflow-hidden relative shadow-inner">
                          <div className="absolute inset-0 bg-violet-600/0 group-hover:bg-violet-600/5 transition-colors" />
                          <div className="flex items-center gap-6 relative z-10">
                             <div className="w-14 h-14 rounded-2xl bg-violet-600/10 flex items-center justify-center text-violet-400 border border-violet-500/20 shadow-lg group-hover:scale-110 transition-transform">
                               <Package className="w-7 h-7" />
                             </div>
                             <div>
                              <div className="font-black text-xl text-slate-900 dark:text-white group-hover:text-violet-600 dark:group-hover:text-violet-400 transition-colors uppercase italic tracking-tighter mb-1.5">
                                Order #{(p.orderNumber || p._id || "DT-000").slice(-8).toUpperCase()}
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">
                                  {p.items?.length || 0} Artifacts
                                </span>
                                <Badge className={`text-[9px] font-black uppercase px-3 py-1 border-0 rounded-full shadow-lg admin-status-badge ${
                                  p.status === 'delivered' ? 'bg-emerald-500' : 
                                  p.status === 'cancelled' ? 'bg-red-500' : 'bg-amber-500'
                                }`}>
                                  {p.status || 'Processing'}
                                </Badge>
                              </div>
                             </div>
                          </div>
                          <div className="text-right shrink-0 relative z-10">
                            <div className="font-black text-3xl text-slate-900 dark:text-white tracking-tighter font-mono">
                              ${(p.total || p.totalAmount || p.total_amount || 0).toLocaleString()}
                            </div>
                            <div className={`text-[10px] font-black uppercase tracking-widest mt-1.5 ${p.paymentStatus === 'paid' ? 'text-emerald-500' : 'text-amber-500'}`}>
                              STATUS: {p.paymentStatus || 'UNPAID'}
                            </div>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-950 text-slate-900 dark:text-white rounded-[2.5rem] p-8 space-y-8 shadow-2xl relative overflow-hidden border border-slate-200 dark:border-white/5 group">
               <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:bg-emerald-500/20 transition-all" />
               <DollarSign className="w-32 h-32 text-slate-200 dark:text-white/5 absolute -bottom-8 -right-8 rotate-12 transition-colors" />
               
               <div className="space-y-1 relative z-10">
                 <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500 dark:text-emerald-400">My Wallet</h4>
                 <div className="pt-2">
                   <p className="text-5xl font-black tracking-tighter">${(dashboard?.totalSpent || 0).toLocaleString()}</p>
                   <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1">Wallet Balance</p>
                 </div>
               </div>
               
               <Separator className="bg-slate-200 dark:bg-white/10" />
               
               <div className="space-y-3 relative z-10">
                 <Button className="w-full h-16 rounded-2xl bg-emerald-500 hover:bg-emerald-600 dark:hover:bg-emerald-400 admin-status-badge font-black uppercase tracking-[0.2em] text-[10px] transition-all active:scale-95 shadow-[0_5px_20px_rgba(16,185,129,0.3)]">
                    Add Funds
                 </Button>
                 <Button variant="ghost" className="w-full h-12 rounded-2xl text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/5 font-black uppercase tracking-widest text-[9px]">
                    Transaction History
                 </Button>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sell Item Dialog */}
      <SellProductDialog open={sellOpen} onOpenChange={setSellOpen} />
    </div>
  );
};

// ── Mini Components ──
const Card = ({ children, className }: any) => <div className={`p-8 border-slate-200 dark:border-white/10 rounded-[2.5rem] bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-3xl shadow-2xl ${className}`}>{children}</div>;
const CardHeader = ({ children }: any) => <div className="space-y-1.5 mb-4">{children}</div>;
const CardTitle = ({ children, className }: any) => <h3 className={`font-black text-lg ${className}`}>{children}</h3>;
const CardDescription = ({ children, className }: any) => <p className={`text-sm text-muted-foreground ${className}`}>{children}</p>;
const CardContent = ({ children }: any) => <div>{children}</div>;

export default Profile;
