import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, ShoppingCart, User, Phone, Mail, Menu, X, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/hooks/useAuth';
import { useLocalCart } from '@/hooks/useLocalCart';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/services/api';
import { useSearchParams } from 'react-router-dom';
import ProductDetailDialog from '@/components/ProductDetailDialog';
import { ThemeToggle } from '@/components/ThemeToggle';

const Header = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [searchCategory, setSearchCategory] = useState<string>(searchParams.get('category') || 'all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, profile, signOut } = useAuth();
  const { itemCount } = useLocalCart();
  const navigate = useNavigate();
  const location = useLocation();

  // Scroll detection for sticky header shadow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Dynamic categories from API
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => api.getCategories()
  });

  const selectableCategories = categories.filter((c: any) => {
    const isParent = categories.some((child: any) => child.parent_id === c.id);
    return !isParent;
  });

  // Search state
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);
  
  // Dialog state for search results
  const [selectedProductForView, setSelectedProductForView] = useState<any | null>(null);
  const [isProductDialogOpen, setIsProductDialogOpen] = useState(false);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const getProductImage = (imageUrls: string[] | string | null) =>
    api.getImageUrl(imageUrls);

  const formatPrice = (price: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(price);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams);
    if (searchQuery.trim()) {
      params.set('q', searchQuery.trim());
    } else {
      params.delete('q');
    }
    
    if (searchCategory !== 'all') {
      params.set('category', searchCategory);
    } else {
      params.delete('category');
    }
    
    setSearchParams(params);
    if (location.pathname !== '/' && location.pathname !== '/marketplace' && location.pathname !== '/pre-builds') {
      navigate(`/?${params.toString()}`);
    }
    setShowDropdown(false);
  };

  const handleCategoryChange = (value: string) => {
    setSearchCategory(value);
    const params = new URLSearchParams(searchParams);
    if (value !== 'all') {
      params.set('category', value);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
    
    if (location.pathname !== '/' && location.pathname !== '/marketplace' && location.pathname !== '/pre-builds') {
      navigate(`/?${params.toString()}`);
    }
  };

  // Sync with URL params
  useEffect(() => {
    const q = searchParams.get('q') || '';
    const cat = searchParams.get('category') || 'all';
    setSearchQuery(q);
    setSearchCategory(cat);
  }, [searchParams]);

  // Real-time search update (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      // Only auto-update URL params if we are already on a catalog page
      if (location.pathname === '/' || location.pathname === '/marketplace' || location.pathname === '/pre-builds') {
        if (searchQuery.trim() !== (searchParams.get('q') || '')) {
          const params = new URLSearchParams(searchParams);
          if (searchQuery.trim()) {
            params.set('q', searchQuery.trim());
          } else {
            params.delete('q');
          }
          setSearchParams(params);
        }
      }
    }, 400); // 400ms delay for performance
    return () => clearTimeout(timer);
  }, [searchQuery, searchParams, setSearchParams, location.pathname]);

  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2 || !user) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const productsPromise = api.getProducts({ 
          search: q, 
          category: searchCategory === 'all' ? null : searchCategory 
        });
        
        const prebuiltsPromise = api.getPrebuilts({ 
          search: q 
        });

        const [productsData, prebuiltsData] = await Promise.all([productsPromise, prebuiltsPromise]);
        
        const combined = [
          ...(productsData.products || []),
          ...(prebuiltsData.products || [])
        ];

        setSuggestions(combined.slice(0, 10)); // Limit to top 10 combined
        setShowDropdown(true);
      } catch (err) {
        console.error("Search failed:", err);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery, searchCategory, user]);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Marketplace', path: '/marketplace' },
    { name: 'Pre-Builds', path: '/pre-builds' },
    { name: 'Custom PC', path: '/custom-pc' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`sticky top-0 z-50 bg-slate-50/80 dark:bg-[#030014]/80 backdrop-blur-xl transition-all duration-300 border-b border-slate-200 dark:border-white/5 ${
        scrolled ? 'shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-violet-500/20' : ''
      }`}
    >
      {/* ── Top Bar ── */}
      <div className="bg-white dark:bg-[#05001a] text-slate-800 dark:text-white/90 border-b border-slate-200 dark:border-white/5">
        <div className="container mx-auto px-4 py-2">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-600 via-indigo-700 to-fuchsia-600 rounded-xl flex items-center justify-center shadow-[0_0_25px_rgba(139,92,246,0.4)] group-hover:shadow-[0_0_40px_rgba(139,92,246,0.6)] transition-all duration-500 transform group-hover:rotate-12">
                  <Zap className="w-6 h-6 text-white fill-white/20" />
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
              </div>
              <span className="text-2xl font-black tracking-tighter uppercase italic">
                Tech<span className="text-violet-500">Store</span>
              </span>
            </Link>

            {/* Contact + Auth */}
            <div className="flex items-center space-x-6">
              {/* Contact (hidden on mobile) */}
              <div className="hidden lg:flex items-center space-x-6 text-[11px] font-bold uppercase tracking-widest text-slate-600 dark:text-white/50">
                <div className="flex items-center space-x-2 hover:text-violet-400 transition-colors cursor-pointer group">
                  <Phone className="w-3.5 h-3.5 group-hover:animate-pulse" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="w-px h-3 bg-slate-200/80 dark:bg-white/10" />
                <div className="flex items-center space-x-2 hover:text-violet-400 transition-colors cursor-pointer group">
                  <Mail className="w-3.5 h-3.5 group-hover:animate-bounce" />
                  <span>info@techstore.com</span>
                </div>
              </div>

              {/* Auth */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="bg-slate-100/80 dark:bg-white/5 hover:bg-violet-500/20 text-slate-800 dark:text-white/80 hover:text-white border border-slate-200 dark:border-white/10 transition-all">
                      <User className="w-4 h-4 mr-2 text-violet-400" />
                      <span className="hidden md:inline font-bold uppercase tracking-tighter text-white">My Profile</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 p-3 bg-slate-100/95 dark:bg-[#0a0026]/95 backdrop-blur-2xl border-violet-500/30 text-white shadow-[0_10px_40px_rgba(0,0,0,0.7)]">
                    <div className="px-3 py-3 border-b border-slate-200 dark:border-white/5 mb-2 bg-gradient-to-br from-violet-900/20 to-transparent rounded-t-lg">
                      <p className="text-sm font-bold truncate">{profile?.full_name || 'User'}</p>
                      <p className="text-[10px] text-muted-foreground truncate">{user?.email}</p>
                      <Badge variant="secondary" className="mt-1 text-[9px] h-4">
                        {profile?.role === 'admin' ? '🛡️ Admin' : '💎 VIP Member'}
                      </Badge>
                    </div>
                    <DropdownMenuItem className="cursor-pointer" onClick={() => navigate('/profile')}>
                       <User className="mr-2 h-4 w-4" /> Account Settings
                    </DropdownMenuItem>
                    <DropdownMenuItem className="cursor-pointer" onClick={() => navigate('/orders')}>
                       <ShoppingCart className="mr-2 h-4 w-4" /> My Orders
                    </DropdownMenuItem>
                    {profile?.role === 'admin' && (
                      <DropdownMenuItem className="cursor-pointer text-violet-400 focus:text-violet-300 font-black bg-violet-500/10 mt-1" onClick={() => navigate('/admin')}>
                        🛡️ Admin Dashboard
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem className="cursor-pointer text-red-500 focus:text-red-500" onClick={signOut}>
                       Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  size="sm"
                  className="bg-violet-600 hover:bg-violet-700 text-white font-bold uppercase tracking-widest px-6 shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all hover:scale-105"
                  onClick={() => navigate('/auth')}
                >
                  Sign In
                </Button>
              )}
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>

      {/* ── Search Bar ── */}
      <div className="border-b border-slate-200 dark:border-white/5 bg-slate-50/50 dark:bg-[#030014]/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-3">
          <form onSubmit={handleSearch} className="flex items-center gap-3 max-w-3xl mx-auto">
            <Select value={searchCategory} onValueChange={handleCategoryChange}>
              <SelectTrigger className="w-44 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:bg-slate-200/80 dark:bg-white/10 text-slate-800 dark:text-white/80 transition-all rounded-xl focus:ring-violet-500/50">
                <SelectValue placeholder="Categories" />
              </SelectTrigger>
              <SelectContent className="bg-slate-100 dark:bg-[#0a0026] border-violet-500/30 text-slate-800 dark:text-white/80">
                <SelectItem value="all">All Categories</SelectItem>
                {selectableCategories.map((c) => (
                  <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <div className="flex-1 relative" ref={searchWrapRef}>
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-400" />
              <Input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-4 bg-slate-100/80 dark:bg-white/5 border-slate-200 dark:border-white/10 text-white placeholder:text-slate-600 dark:text-slate-400 dark:text-white/20 focus:border-violet-500/50 focus:bg-slate-200/80 dark:bg-white/10 transition-all rounded-xl h-11"
              />

              {/* Search Dropdown */}
              {showDropdown && (
                <div className="absolute z-50 mt-2 w-full rounded-xl border bg-popover text-popover-foreground shadow-xl shadow-foreground/[0.06] overflow-hidden animate-fade-in">
                  <div className="max-h-96 overflow-auto">
                    {suggestions.length === 0 && (
                      <div className="px-5 py-4 text-sm text-muted-foreground text-center">
                        No results found for "{searchQuery}"
                      </div>
                    )}
                    {suggestions.length > 0 && (
                      <ul className="divide-y divide-border/50">
                        {suggestions.map((p) => (
                          <li
                            key={p.id}
                            className="p-3.5 hover:bg-accent/50 cursor-pointer transition-colors"
                            onClick={() => {
                              setSelectedProductForView(p);
                              setIsProductDialogOpen(true);
                              setShowDropdown(false);
                            }}
                          >
                            <div className="flex items-center gap-3.5">
                              <img
                                src={getProductImage(p.image_urls)}
                                alt={p.name}
                                className="h-12 w-12 rounded-lg object-cover ring-1 ring-border/50"
                              />
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between">
                                  <span className="font-medium truncate mr-2 text-sm">{p.name}</span>
                                  <span className="text-sm font-bold text-primary">{formatPrice(p.price)}</span>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-1">
                                  <div className="flex items-center gap-0.5">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-3 h-3 text-yellow-400">
                                      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.787 1.401 8.168L12 18.896l-7.335 3.869 1.401-8.168L.132 9.21l8.2-1.192z" />
                                    </svg>
                                    <span>4.5</span>
                                  </div>
                                  {p.categories?.name && (
                                    <Badge variant="outline" className="h-4 px-1.5 text-[10px]">
                                      {p.categories.name}
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              )}
            </div>

            <Button type="submit" className="bg-violet-600 hover:bg-violet-700 text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] border-0 px-8 rounded-xl h-11 transition-all">
              <Search className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>

      {/* ── Navigation ── */}
      <div className="border-b border-slate-200 dark:border-white/5 bg-slate-50/30 dark:bg-[#030014]/30 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <nav className="hidden lg:flex items-center space-x-2 py-0">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative px-5 py-4 text-[13px] font-bold uppercase tracking-[0.2em] transition-all duration-300 ${
                    isActive(item.path)
                      ? 'text-violet-600 dark:text-violet-400'
                      : 'text-slate-600 dark:text-white/40 hover:text-violet-600 dark:hover:text-white'
                  }`}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-violet-500 to-transparent" />
                  )}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>

            {/* Cart */}
            <Link
              to="/cart"
              className="flex items-center space-x-2 py-3 px-3 rounded-lg hover:bg-accent/60 transition-all duration-200 group"
            >
              <div className="relative">
                <ShoppingCart className="w-5 h-5 text-violet-400 group-hover:text-white transition-colors" />
                {user && itemCount > 0 && (
                  <span className="absolute -top-2 -right-2.5 h-5 min-w-5 px-1 rounded-full bg-fuchsia-600 text-white text-[10px] font-black flex items-center justify-center shadow-lg shadow-fuchsia-500/40">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="hidden md:inline text-[11px] font-black uppercase tracking-[0.2em] text-white hover:text-violet-400 transition-colors">
                Cart
              </span>
            </Link>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="lg:hidden py-3 border-t animate-fade-in">
              <div className="flex flex-col space-y-1">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`text-sm font-medium py-2.5 px-4 rounded-lg transition-colors ${
                      isActive(item.path)
                        ? 'text-primary bg-accent'
                        : 'text-muted-foreground hover:text-primary hover:bg-accent/60'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* Product Detail Modal for Search Results */}
      <ProductDetailDialog
        product={selectedProductForView}
        open={isProductDialogOpen}
        onOpenChange={(open) => {
          setIsProductDialogOpen(open);
          if (!open) setTimeout(() => setSelectedProductForView(null), 300);
        }}
      />
    </header>
  );
};

export default Header;
