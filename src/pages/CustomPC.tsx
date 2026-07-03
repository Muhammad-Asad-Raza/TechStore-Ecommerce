import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { api } from '@/services/api';
import { useLocalCart } from '@/hooks/useLocalCart';
import { toast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Settings, 
  Cpu, 
  Monitor, 
  Zap, 
  Box, 
  CheckCircle2, 
  ShoppingCart,
  Loader2,
  ChevronRight,
  Info
} from 'lucide-react';
import { motion } from 'framer-motion';

const CustomPC = () => {
  const navigate = useNavigate();
  const { addItem } = useLocalCart();
  const [selections, setSelections] = useState<Record<string, any>>({});
  
  // Fetch Builder Data (Categories with their Options)
  const { data: groups = [], isLoading } = useQuery({
    queryKey: ['builder-data'],
    queryFn: () => api.getBuilderData()
  });

  const [isAdding, setIsAdding] = useState(false);

  const handleSelect = (categoryId: string, option: any) => {
    setSelections(prev => {
      const isCurrentlySelected = prev[categoryId]?._id === option._id;
      if (isCurrentlySelected) {
        const next = { ...prev };
        delete next[categoryId];
        return next;
      }
      return { ...prev, [categoryId]: option };
    });
    
    const isSelected = selections[categoryId]?._id === option._id;
    if (!isSelected) {
      toast({
        description: `${option.title} selected.`,
        className: "bg-violet-600 text-white border-0 shadow-2xl"
      });
    }
  };

  const totalPrice = Object.values(selections).reduce((sum, opt) => sum + (opt.estimatedPrice || 0), 0);
  const hasSelections = Object.keys(selections).length > 0;
  const isComplete = groups.length > 0 && Object.keys(selections).length === groups.length;

  const handleAddToCart = async () => {
    if (!hasSelections) {
      toast({ variant: "destructive", title: "Empty Blueprint", description: "Please select at least one component to proceed." });
      return;
    }

    setIsAdding(true);
    try {
      const productInfo = {
        id: `custom_pc_${Date.now()}`,
        name: "Custom PC Configuration",
        price: totalPrice,
        stock_quantity: 1,
        customSelections: Object.values(selections).map(s => s._id || s.id)
      };

      await addItem(productInfo as any, 1, 'custom_pc');
      setSelections({});
      navigate('/cart');
    } catch (error: any) {
       toast({ variant: "destructive", title: "Cart Error", description: error.message });
    } finally {
      setIsAdding(false);
    }
  };

  const getCategoryIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('cpu') || n.includes('processor')) return <Cpu className="w-5 h-5" />;
    if (n.includes('gpu') || n.includes('graphics')) return <Monitor className="w-5 h-5" />;
    if (n.includes('psu') || n.includes('power')) return <Zap className="w-5 h-5" />;
    return <Box className="w-5 h-5" />;
  };

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 bg-slate-50 dark:bg-[#030014]">
        <div className="relative">
          <Loader2 className="w-16 h-16 text-violet-500 animate-spin" />
          <div className="absolute inset-0 blur-2xl bg-violet-500/20 rounded-full animate-pulse" />
        </div>
        <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px]">Loading Components...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014] py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-600/10 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 rounded-full blur-[120px] animate-pulse" />
      </div>

      {/* ── Header ── */}
      <div className="max-w-5xl mx-auto text-center mb-24 space-y-8 relative z-10 px-4">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full bg-violet-600 border border-violet-500/20 text-white text-[10px] font-black uppercase tracking-[0.3em] shadow-[0_10px_30px_rgba(139,92,246,0.3)] admin-status-badge"
        >
          <Settings className="w-4 h-4" /> 
          Build Station
        </motion.div>
        {/* <h1 className="text-6xl md:text-8xl font-black tracking-tighter capitalize italic leading-[0.8] text-slate-900 dark:!text-white">
          Custom <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-500 drop-shadow-[0_0_20px_rgba(139,92,246,0.3)]">PC.</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-2xl mx-auto font-bold uppercase tracking-widest leading-relaxed opacity-70">
          Configure Your Ultra-High Performance Machine
        </p> */}
        {/* <h1 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-[0.8] text-white">
          Build Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-500 drop-shadow-[0_0_20px_rgba(139,92,246,0.3)]">PC.</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg md:text-xl max-w-3xl mx-auto font-bold uppercase tracking-widest leading-relaxed">
          Choose the best components for your dream build. 
          Real-time pricing and compatibility check included.
        </p> */}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-7xl mx-auto px-4 relative">
        {/* ── Category Quick-Nav (Left Column) ── */}
          <div className="hidden lg:block lg:col-span-2 space-y-4 sticky top-32 h-[80vh] overflow-y-auto pr-4 custom-scrollbar">
            <div className="flex flex-col gap-2">
              {groups.map((group: any, idx: number) => {
                const isSelected = !!selections[group.category?._id];
                return (
                  <motion.div 
                    key={idx} 
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-3 group cursor-pointer p-2.5 rounded-2xl transition-all duration-300 hover:bg-violet-600/10 border border-transparent hover:border-violet-500/10"
                    onClick={() => {
                      const container = document.getElementById('components-container');
                      const target = document.getElementById(`step-${idx}`);
                      if (container && target) {
                        const topPos = target.offsetTop;
                        container.scrollTo({
                          top: topPos - 20,
                          behavior: 'smooth'
                        });
                      }
                    }}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-500 shrink-0 ${isSelected ? 'bg-violet-600 text-white shadow-lg' : 'bg-slate-200/50 dark:bg-white/5 text-slate-400 group-hover:text-violet-400 shadow-inner'}`}>
                      <div className="scale-75">{getCategoryIcon(group.category?.name || "")}</div>
                    </div>
                    <div className="flex flex-col overflow-hidden">
                       <span className={`text-[10px] font-black uppercase tracking-widest transition-colors ${isSelected ? 'text-violet-500' : 'text-slate-500 group-hover:text-slate-300'}`}>{group.category?.name}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

        {/* ── Main Builder Section (Middle Column) ── */}
        <div id="components-container" className="lg:col-span-6 space-y-16 max-h-[80vh] overflow-y-auto pr-6 custom-scrollbar scroll-smooth relative">
          {groups.map((group: any, gIdx: number) => (
            <section key={group.category?._id || gIdx} id={`step-${gIdx}`} className="space-y-8 pb-10 border-b border-slate-200 dark:border-white/5 last:border-0 relative">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 rounded-[1.5rem] bg-slate-900 flex items-center justify-center text-white shadow-2xl shadow-slate-900/60 border border-violet-500/20 group hover:border-violet-500/50 transition-all duration-500 relative">
                  <div className="absolute inset-0 bg-violet-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">{getCategoryIcon(group.category?.name || "")}</div>
                </div>
                <div>
                  <h3 className="text-4xl font-black tracking-tighter text-slate-900 dark:!text-white drop-shadow-sm italic uppercase">{group.category?.name}</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-violet-600 animate-pulse" />
                    <p className="text-[10px] text-violet-500 font-black uppercase tracking-[0.5em] opacity-60">Phase {gIdx + 1}</p>
                  </div>
                </div>
                <div className="ml-auto">
                  {selections[group.category?._id] && (
                    <Badge className="bg-violet-600 text-white border-0 px-5 py-2.5 rounded-xl gap-2 font-black uppercase tracking-[0.2em] text-[10px] shadow-xl shadow-violet-500/20 admin-status-badge animate-fade-in">                      <CheckCircle2 className="w-4 h-4" /> Integrated
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {group.options?.map((option: any) => {
                  const isSelected = selections[group.category?._id]?._id === option._id;
                  return (
                    <Card 
                      key={option._id}
                      className={`cursor-pointer transition-all duration-500 border rounded-[2rem] overflow-hidden group shadow-2xl ${
                        isSelected 
                        ? 'border-violet-500 bg-violet-600/[0.05] shadow-[0_0_30px_rgba(139,92,246,0.3)] ring-1 ring-violet-500' 
                        : 'border-slate-200 dark:border-white/5 hover:border-violet-500/40 bg-slate-100/40 dark:bg-[#0a0026]/40 backdrop-blur-xl'
                      }`}
                      onClick={() => handleSelect(group.category._id, option)}
                    >
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                           <div className="w-12 h-12 rounded-xl bg-slate-100/80 dark:bg-white/5 flex items-center justify-center group-hover:bg-violet-600/10 transition-colors">
                              <Box className={`w-5 h-5 ${isSelected ? 'text-violet-400' : 'text-slate-500'}`} />
                           </div>
                           <div className="text-right">
                              <p className="text-2xl font-black tracking-tight text-white">${option.estimatedPrice}</p>
                              <p className="text-[10px] text-violet-400 font-bold uppercase tracking-widest mt-0.5">PRICE</p>
                           </div>
                        </div>
                        <h4 className="font-black text-xl mb-1 line-clamp-1 text-white group-hover:text-violet-400 transition-colors">{option.title}</h4>
                        <div className="flex flex-wrap gap-2 mt-4">
                           {option.brand && <Badge variant="secondary" className="text-[9px] font-black px-3 py-1 bg-violet-500/10 text-violet-300 border border-violet-500/20">{option.brand}</Badge>}
                           {option.series && <Badge variant="secondary" className="text-[9px] font-black px-3 py-1 bg-fuchsia-500/10 text-fuchsia-300 border border-fuchsia-500/20">{option.series}</Badge>}
                        </div>
                        
                        <div className="mt-6">
                          <Button 
                            variant={isSelected ? "default" : "outline"}
                            className={`w-full h-12 rounded-2xl font-black uppercase tracking-[0.2em] text-[10px] transition-all duration-300 ${
                              isSelected 
                              ? 'bg-emerald-500 hover:bg-emerald-600 text-white border-0 shadow-[0_5px_15px_rgba(16,185,129,0.3)] admin-status-badge' 
                              : 'bg-slate-900 text-white hover:bg-violet-600 hover:border-violet-500 admin-status-badge'
                            }`}
                          >
                            {isSelected ? (
                              <span className="flex items-center gap-2"><CheckCircle2 className="w-3.5 h-3.5" /> Selected</span>
                            ) : (
                              "Select Component"
                            )}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* ── Summary Sidebar ── */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-6">
            <Card className="rounded-[2.5rem] border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-[#0a0026]/80 text-white shadow-2xl p-2 relative overflow-hidden group backdrop-blur-3xl">
               <div className="absolute top-0 right-0 w-32 h-32 bg-violet-600/20 blur-[60px] rounded-full -mr-16 -mt-16 group-hover:bg-violet-600/30 transition-all duration-700" />
               <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-600/10 blur-[50px] rounded-full -ml-12 -mb-12" />
               
               <div className="p-10 space-y-10 relative z-10">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black text-violet-400 uppercase tracking-[0.4em]">Build Summary</p>
                    <h3 className="text-4xl font-black tracking-tighter uppercase italic">Your Build</h3>
                  </div>

                  <div className="space-y-6">
                    {groups.map((group: any) => {
                      const selection = selections[group.category?._id];
                      return (
                        <div key={group.category?._id} className="flex justify-between items-center gap-6 py-4 border-b border-slate-200 dark:border-white/5 last:border-0 relative group/line">
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm transition-all duration-500 ${selection ? 'bg-violet-600 text-white shadow-[0_0_15px_rgba(139,92,246,0.4)]' : 'bg-slate-100/80 dark:bg-white/5 text-slate-700 shadow-inner'}`}>
                              {getCategoryIcon(group.category?.name || "")}
                            </div>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest line-clamp-1 group-hover/line:text-slate-300 transition-colors">{group.category?.name}</span>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <span className={`text-[11px] font-black tracking-[0.1em] uppercase ${selection ? 'text-violet-400' : 'text-slate-800 italic'}`}>
                              {selection ? selection.title : 'Not Selected'}
                            </span>
                            {selection && (
                              <span className="text-[9px] font-bold text-violet-500/60 uppercase tracking-widest group-hover/line:text-violet-500 transition-colors">
                                Click to Change
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <Separator className="bg-slate-100/80 dark:bg-white/5" />

                  <div className="flex justify-between items-end">
                    <div>
                      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Total Price</p>
                      <p className="text-5xl font-black tracking-tighter text-white">${totalPrice.toLocaleString()}</p>
                    </div>
                    {!isComplete && (
                       <Badge className="bg-amber-500/10 text-amber-500 border border-amber-500/20 font-black text-[9px] px-3 py-1 rounded-md uppercase tracking-widest mb-2">Incomplete</Badge>
                    )}
                  </div>

                  <Button 
                    disabled={!hasSelections || isAdding}
                    onClick={handleAddToCart}
                    className="w-full h-16 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white transition-all font-black uppercase tracking-[0.3em] text-xs shadow-[0_10px_30px_rgba(139,92,246,0.3)] active:scale-95 flex items-center gap-4 overflow-hidden group/btn admin-status-badge"
                  >
                    {isAdding ? (
                      <Loader2 className="w-6 h-6 animate-spin" />
                    ) : (
                      <>
                        <ShoppingCart className="w-5 h-5 group-hover/btn:rotate-12 transition-transform" />
                        Add to Cart
                        <ChevronRight className="w-5 h-5 ml-auto group-hover/btn:translate-x-2 transition-transform" />
                      </>
                    )}
                  </Button>

                  <div className="flex items-start gap-4 p-5 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/5 shadow-inner">
                     <Info className="w-5 h-5 text-violet-500 flex-shrink-0 mt-0.5" />
                      <p className="text-[9px] text-slate-500 font-black leading-relaxed uppercase tracking-[0.1em]"> 
                        Compatibility verified. All components are tested for seamless integration and local availability.
                      </p>
                  </div>
               </div>
            </Card>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default CustomPC;

