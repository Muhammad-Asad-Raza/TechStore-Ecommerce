import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#030014] relative overflow-hidden">
      <div className="absolute inset-0 bg-violet-600/5 blur-[120px] rounded-full scale-150 animate-pulse" />
      <div className="text-center relative z-10 px-6">
        <h1 className="text-[12rem] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-violet-400 to-indigo-600 opacity-20 italic">404</h1>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase italic tracking-tighter mb-4">Critical <span className="text-violet-500">Error.</span></h2>
          <p className="text-slate-500 font-black uppercase tracking-[0.3em] text-[10px] mb-12">Target coordinate not found in imperial registry</p>
          <a 
            href="/" 
            className="inline-flex h-14 px-12 items-center justify-center rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-black uppercase tracking-[0.2em] text-xs shadow-[0_10px_30px_rgba(139,92,246,0.3)] transition-all hover:scale-[1.05]"
          >
            Return to Command Center
          </a>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
