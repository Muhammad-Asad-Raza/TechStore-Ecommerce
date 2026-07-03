import { useSearchParams } from 'react-router-dom';
import ProductGrid from '@/components/ProductGrid';

const PreBuilds = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-center text-center mb-20 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[11px] font-black uppercase tracking-[0.2em] mb-6 backdrop-blur-md">
          ✨ Pre-Calibrated Units
        </div>
        {/* <h1 className="text-6xl md:text-7xl font-black tracking-tighter mb-8 leading-none uppercase italic">
          Elite <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">War-Stations</span>
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-lg font-medium max-w-xl">
          Zero assembly required. Every unit is battle-tested, benchmarked, and ready for immediate deployment.
        </p> */}
      </div>
      
      <main>
        <ProductGrid 
          selectedCategory={null}
          productType="prebuild"
          searchQuery={searchQuery}
        />
      </main>
    </div>
  );
};

export default PreBuilds;
