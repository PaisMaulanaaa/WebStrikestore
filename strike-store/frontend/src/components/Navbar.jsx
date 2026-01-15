import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useModal } from '../context/ModalContext';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { getTotalItems } = useCart();
  const { openAuthModal } = useModal();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);

  // Check if we are on the landing page
  const isLandingPage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Determine background class
  const navClass = isLandingPage
    ? `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#0b0e14]/90 backdrop-blur-md border-b border-white/5' : 'bg-transparent'}`
    : `sticky top-0 z-50 w-full transition-all duration-300 bg-[#0b0e14]/90 backdrop-blur-md border-b border-white/5`;

  return (
    <header className={navClass}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between w-full">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 text-white">
          <div className="size-8 text-primary">
            <span className="material-symbols-outlined !text-[32px]">phishing</span>
          </div>
          <h2 className="text-white text-xl font-bold tracking-tight">Strike Store</h2>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10">
          <Link to="/" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Home</Link>
          <Link to="/products" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Produk</Link>
          {user && !isAdmin && (
            <Link to="/orders" className="text-white/80 hover:text-white text-sm font-medium transition-colors">
              Pesanan Saya
            </Link>
          )}
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Cart - Show if not admin */}
          {!isAdmin && (
            <Link
              to="/cart"
              className="relative p-2 text-white/80 hover:text-primary transition-colors"
            >
              <ShoppingCart size={22} />
              {getTotalItems() > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                  {getTotalItems()}
                </span>
              )}
            </Link>
          )}

          {user ? (
            <div className="flex items-center gap-3">
              {/* User Menu */}
              <div className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-lg border border-white/10">
                <User size={16} className="text-primary" />
                <span className="text-sm font-medium text-white max-w-[100px] truncate">{user.name}</span>
              </div>

              {isAdmin && (
                <Link to="/admin" className="p-2 text-white/80 hover:text-primary transition-colors" title="Dashboard">
                  <LayoutDashboard size={20} />
                </Link>
              )}

              <button onClick={logout} className="p-2 text-white/80 hover:text-red-500 transition-colors" title="Logout">
                <LogOut size={20} />
              </button>
            </div>
          ) : (
            <button onClick={() => openAuthModal('login')} className="flex items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold shadow-lg shadow-primary/20">
              <span className="truncate">Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
