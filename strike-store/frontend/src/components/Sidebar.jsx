// src/components/Sidebar.jsx
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useState } from 'react';

const Sidebar = () => {
  const location = useLocation();
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(true); // Default open for desktop

  // Helper to check active state
  const isActive = (path) => {
    if (path === '/dashboard') return location.pathname === '/dashboard';
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Toggle Button (Visible only on mobile) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2.5 bg-slate-800 text-white rounded-lg shadow-lg hover:bg-slate-700 transition border border-white/10"
      >
        <span className="material-icons-outlined">
          {isOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Sidebar Container */}
      <aside className={`w-64 flex-shrink-0 glass-sidebar border-r border-slate-800/60 flex flex-col fixed md:sticky top-0 h-screen z-40 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 bg-[#0f172a]/90 backdrop-blur-xl`}>

        {/* Header / Logo */}
        <div className="h-16 flex items-center px-6 border-b border-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="size-8 text-blue-500 flex items-center justify-center">
              <span className="material-symbols-outlined !text-[32px]">phishing</span>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white block">Strike Store</span>
              <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold block">Customer Panel</span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-4">Menu Utama</div>

          <Link
            to="/dashboard"
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden ${isActive('/dashboard')
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
          >
            {isActive('/dashboard') && (
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            )}
            <span className={`material-icons-outlined mr-3 text-[22px] ${!isActive('/dashboard') && 'group-hover:text-blue-400 transition-colors'}`}>dashboard</span>
            <span className="text-sm font-medium">Dashboard</span>
          </Link>

          <Link
            to="/"
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive('/')
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
          >
            <span className={`material-icons-outlined mr-3 text-[22px] ${!isActive('/') && 'group-hover:text-blue-400 transition-colors'}`}>storefront</span>
            <span className="text-sm font-medium">Home</span>
          </Link>

          <Link
            to="/products"
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive('/products')
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
          >
            <span className={`material-icons-outlined mr-3 text-[22px] ${!isActive('/products') && 'group-hover:text-blue-400 transition-colors'}`}>inventory_2</span>
            <span className="text-sm font-medium">Produk</span>
          </Link>

          <Link
            to="/orders"
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive('/orders')
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
          >
            <span className={`material-icons-outlined mr-3 text-[22px] ${!isActive('/orders') && 'group-hover:text-blue-400 transition-colors'}`}>receipt_long</span>
            <span className="text-sm font-medium">Pesanan Saya</span>
            {/* Note: In a real app, fetch pending count or similar here */}
          </Link>

          <Link
            to="/cart"
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive('/cart')
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
              }`}
          >
            <span className={`material-icons-outlined mr-3 text-[22px] ${!isActive('/cart') && 'group-hover:text-blue-400 transition-colors'}`}>shopping_cart</span>
            <span className="text-sm font-medium">Keranjang</span>
            {cart?.length > 0 && (
              <span className="ml-auto bg-blue-500/10 text-blue-400 py-0.5 px-2 rounded-md text-[10px] font-bold border border-blue-500/20">{cart.length}</span>
            )}
          </Link>

          <div className="pt-6 mt-6 border-t border-slate-800/60">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 px-4">Pengaturan</div>

            {user?.role === 'admin' && (
              <Link
                to="/admin"
                className="flex items-center px-4 py-3 rounded-xl text-amber-500 hover:text-white hover:bg-slate-800/50 transition-all duration-200 group"
              >
                <span className="material-icons-outlined mr-3 text-[22px] group-hover:text-amber-400 transition-colors">admin_panel_settings</span>
                <span className="text-sm font-medium">Admin Panel</span>
              </Link>
            )}

            <Link
              to="/profile" // Note: Check if this route exists, otherwise maybe mock or point to dashboard
              className="flex items-center px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all duration-200 group"
            >
              <span className="material-icons-outlined mr-3 text-[22px] group-hover:text-blue-400 transition-colors">person</span>
              <span className="text-sm font-medium">Profil</span>
            </Link>

            <button
              onClick={logout}
              className="w-full flex items-center px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/50 transition-all duration-200 group"
            >
              <span className="material-icons-outlined mr-3 text-[22px] group-hover:text-red-400 transition-colors">logout</span>
              <span className="text-sm font-medium">Log Out</span>
            </button>
          </div>
        </nav>

        {/* User Footer */}
        <div className="p-4 border-t border-slate-800/60">
          <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-800/50 transition-colors cursor-pointer group">
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center overflow-hidden group-hover:ring-2 group-hover:ring-blue-500/50 transition-all shadow-sm flex-shrink-0">
              <span className="font-bold text-sm text-blue-500">
                {user?.name?.charAt(0).toUpperCase() || 'C'}
              </span>
            </div>
            <div className="overflow-hidden flex-1">
              <p className="text-sm font-semibold text-white truncate group-hover:text-blue-400 transition-colors">{user?.name || 'Customer'}</p>
              <p className="text-[11px] text-slate-400 truncate">{user?.email || 'customer@example.com'}</p>
            </div>
            <button className="text-slate-500 hover:text-white transition-colors">
              <span className="material-icons-outlined text-lg">more_vert</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/50 z-30 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
