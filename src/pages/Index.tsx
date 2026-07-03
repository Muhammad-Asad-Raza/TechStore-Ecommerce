import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Cpu, Truck, Shield, Headset, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CategorySidebar from '@/components/CategorySidebar';
import ProductGrid from '@/components/ProductGrid';
import { useAuth } from '@/hooks/useAuth';
import { Lock } from 'lucide-react';

const Index = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category') || null;
  const searchQuery = searchParams.get('q') || '';
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCategorySelect = (categoryId: string | null) => {
    const params = new URLSearchParams(searchParams);
    if (categoryId) {
      params.set('category', categoryId);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  const features = [
    {
      icon: <Truck className="w-5 h-5" />,
      title: 'Free Shipping',
      desc: 'On orders above $500',
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: 'Secure Payment',
      desc: '100% protected checkout',
    },
    {
      icon: <Headset className="w-5 h-5" />,
      title: '24/7 Support',
      desc: 'Expert help anytime',
    },
    {
      icon: <Cpu className="w-5 h-5" />,
      title: 'Genuine Parts',
      desc: 'Authentic components',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#030014]">
      {/* ── Hero Section ── */}
      <section className="relative overflow-hidden pt-20 pb-32">
        {/* Decorative blurs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-violet-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none animate-pulse delay-1000" />

        <div className="container mx-auto px-4 py-16 md:py-24 relative z-10">
          <div className="text-center max-w-4xl mx-auto animate-fade-in-up">
            {/* Tagline chip */}
            <div className="inline-flex items-center gap-2 bg-violet-500/10 border border-violet-500/20 rounded-full px-6 py-2 text-xs font-bold uppercase tracking-widest text-violet-400 mb-8 backdrop-blur-md">
              <Sparkles className="w-4 h-4 fill-violet-400/20" />
              <span>Your Trusted Tech Partner</span>
            </div>

            {/* <h1 className="text-5xl sm:text-6xl md:text-8xl font-black tracking-tighter mb-8 leading-[0.9] uppercase italic">
              Build Your Dream{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-fuchsia-400 to-indigo-400 drop-shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                PC Setup
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
             Premium processors, graphics cards, memory kits, and everything you need 
              to build a powerhouse — at prices that won't break the bank.
            </p> */}

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
              <Button
                size="lg"
                className="bg-violet-600 hover:bg-violet-700 text-white shadow-[0_0_25px_rgba(139,92,246,0.4)] px-10 py-8 text-lg font-black uppercase tracking-widest rounded-2xl group transition-all duration-300 hover:scale-105 active:scale-95"
                onClick={() => document.getElementById('products-section')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Shop Now
                <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Link to="/custom-pc">
                <Button
                  size="lg"
                  className="px-10 py-8 text-lg font-black uppercase tracking-widest rounded-2xl bg-white/80 dark:bg-white/5 border-2 border-slate-200 dark:border-white/20 hover:bg-white dark:bg-white/10 hover:border-violet-500 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 text-slate-800 dark:text-white shadow-xl group hover:scale-105 active:scale-95"
                >
                  <Cpu className="w-6 h-6 mr-3 text-violet-600 dark:text-violet-400 group-hover:scale-110 group-hover:rotate-12 transition-transform" />
                  Custom PC
                </Button>
              </Link>
            </div>
          </div>

          {/* Feature Badges */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {features.map((f, idx) => (
              <div
                key={idx}
                className="bg-slate-100/80 dark:bg-white/5 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-3xl p-6 flex flex-col items-center text-center gap-4 group hover:bg-slate-200/80 dark:bg-white/10 hover:border-violet-500/30 transition-all duration-500 transform hover:-translate-y-2"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 border border-violet-500/20 flex items-center justify-center text-violet-400 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-[0_0_15px_rgba(139,92,246,0)] group-hover:shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                  {f.icon}
                </div>
                <div>
                  <div className="text-xs font-black uppercase tracking-widest text-white mb-1">{f.title}</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter leading-tight">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section id="products-section" className="container mx-auto px-4 py-10 relative">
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

          {/* Product Grid */}
          <main className="lg:col-span-9">
            <div className="mb-12">
              <div className="flex items-center gap-4 mb-3">
                <div className="h-10 w-1.5 bg-gradient-to-b from-violet-500 to-indigo-600 rounded-full" />
                <h2 className="text-3xl font-black uppercase italic tracking-tighter">
                  {selectedCategory ? 'Categories' : 'All Products'}
                </h2>
              </div>
              <p className="text-slate-500 ml-[1.5rem] font-bold uppercase tracking-widest text-[10px]">
                Browse our full selection of premium PC components and hardware.
              </p>
            </div>

            <ProductGrid
              selectedCategory={selectedCategory}
              listingType="catalog"
              searchQuery={searchQuery}
            />
          </main>
        </div>
      </section>
    </div>
  );
};

export default Index;
