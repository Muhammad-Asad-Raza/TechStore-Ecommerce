import { Outlet } from 'react-router-dom';
import Header from './Header';
import { AuthProvider } from '@/hooks/useAuth';
import { LocalCartProvider } from '@/hooks/useLocalCart';

const Layout = () => {
  return (
    <AuthProvider>
      <LocalCartProvider>
        <div className="min-h-screen bg-slate-50 dark:bg-[#030014] text-slate-900 dark:text-slate-100 selection:bg-violet-500/30 font-sans antialiased">
          <Header />
          <main className="relative">
            <Outlet />
          </main>
        </div>
      </LocalCartProvider>
    </AuthProvider>
  );
};

export default Layout;