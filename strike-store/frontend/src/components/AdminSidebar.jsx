// src/components/AdminSidebar.jsx
import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AdminSidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(true);
  const { user, logout } = useAuth();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: 'dashboard' },
    { name: 'Produk', path: '/admin/products', icon: 'inventory_2' },
    { name: 'Pesanan', path: '/admin/orders', icon: 'shopping_cart', badge: '12' },
    { name: 'Pelanggan', path: '/admin/customers', icon: 'group' }, // New link, might not exist yet but good for future
  ];

  const systemItems = [
    { name: 'Pengaturan', path: '/admin/settings', icon: 'settings' },
  ];

  const isActive = (path) => {
    if (path === '/admin') return location.pathname === '/admin';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-slate-800 text-white rounded-lg shadow-lg hover:bg-slate-700 transition border border-white/10"
      >
        <span className="material-symbols-outlined">
          {isOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Sidebar */}
      <aside className={`fixed lg:sticky top-0 left-0 w-64 h-screen flex flex-col border-r border-white/10 glass-panel z-40 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="h-16 flex items-center px-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="size-8 text-primary flex items-center justify-center">
              <span className="material-symbols-outlined !text-[32px]">phishing</span>
            </div>
            <span className="text-lg font-bold tracking-tight text-white">Strike Store</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 flex flex-col gap-1">
          <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Admin Panel</p>

          {menuItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl group transition-all duration-200 ${active
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                <span className={`material-symbols-outlined text-[20px] font-medium ${!active && 'group-hover:scale-110 transition-transform'}`}>
                  {item.icon}
                </span>
                <span className="text-sm font-medium">{item.name}</span>
                {item.badge && (
                  <span className="ml-auto bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full">{item.badge}</span>
                )}
              </Link>
            );
          })}

          <div className="mt-8">
            <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">System</p>
            {systemItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 1024) setIsOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 group transition-all duration-200"
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                <span className="text-sm font-medium">{item.name}</span>
              </Link>
            ))}

            <button
              onClick={logout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 group transition-all duration-200"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              <span className="text-sm font-medium">Log Out</span>
            </button>
          </div>
        </div>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-white/10">
          <div className="bg-surface-dark border border-white/10 rounded-xl p-3 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold relative">
              {user?.name?.charAt(0) || 'A'}
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-surface-dark rounded-full"></div>
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="text-sm font-semibold text-white truncate">{user?.name || 'Admin'}</span>
              <span className="text-xs text-slate-400 truncate">Super Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default AdminSidebar;

