// src/pages/CustomerDashboard.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { ordersAPI } from '../services/api';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setError(null);
      const response = await ordersAPI.getMyOrders();
      setOrders(response.data || []);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError(error.response?.data?.message || 'Gagal memuat data pesanan');
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.status === 'pending').length;
  const processingOrders = orders.filter(o => o.status === 'packing' || o.status === 'shipped').length; // Not directly used in template but good to have
  const completedOrders = orders.filter(o => o.status === 'completed').length;
  const cancelledOrders = orders.filter(o => o.status === 'cancelled').length;

  const totalRevenue = orders
    .filter(o => o.status === 'completed')
    .reduce((sum, order) => sum + (order.totalPrice || 0), 0);

  // Helper for status styling
  const getStatusStyles = (status) => {
    switch (status) {
      case 'pending':
        return {
          badge: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
          dot: 'bg-amber-500 animate-pulse',
          text: 'Menunggu Konfirmasi'
        };
      case 'completed':
        return {
          badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
          dot: 'bg-emerald-500',
          text: 'Selesai'
        };
      case 'cancelled':
        return {
          badge: 'bg-red-500/10 text-red-400 border-red-500/20',
          dot: 'bg-red-500',
          text: 'Dibatalkan'
        };
      case 'packing':
        return {
          badge: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
          dot: 'bg-blue-500',
          text: 'Sedang Dikemas'
        };
      case 'shipped':
        return {
          badge: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
          dot: 'bg-indigo-500',
          text: 'Dikirim'
        };
      default:
        return {
          badge: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
          dot: 'bg-slate-500',
          text: status
        };
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 transition-all duration-300">
      {/* Header */}
      <header className="h-16 glass-nav border-b border-slate-800/60 flex items-center justify-between px-6 md:px-10 sticky top-0 z-30 bg-[#0f172a]/70 backdrop-blur-xl">
        <div className="flex items-center flex-1 mr-4">
          <div className="relative w-full max-w-lg hidden md:block">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <span className="material-icons-outlined text-slate-500 text-lg">search</span>
            </span>
            <input
              className="bg-slate-900/50 border border-slate-700/80 text-slate-200 text-sm rounded-xl focus:ring-1 focus:ring-blue-500 focus:border-blue-500 block w-full pl-10 p-2.5 placeholder-slate-500 transition-all hover:bg-slate-800/50"
              placeholder="Cari pesanan, produk, atau tagihan..."
              type="text"
            />
          </div>
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <button className="md:hidden p-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-blue-400 transition-colors">
            <span className="material-icons-outlined">search</span>
          </button>
          <button className="relative p-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-blue-400 transition-colors">
            <span className="material-icons-outlined">notifications</span>
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-[#0f172a] shadow-sm"></span>
          </button>
          <button className="p-2.5 rounded-xl text-slate-400 hover:bg-slate-800 hover:text-blue-400 transition-colors" title="Bantuan">
            <span className="material-icons-outlined">help_outline</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 bg-gradient-to-b from-[#0f172a] to-[#0b1120]">

        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              Selamat datang, {user?.name || 'Customer'}! <span className="animate-bounce inline-block text-2xl">👋</span>
            </h3>
            <p className="text-slate-400 mt-1 max-w-2xl text-sm leading-relaxed">
              Kelola pesanan Anda, cek status pengiriman, dan temukan produk terbaru.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={fetchOrders}
              disabled={loading}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium text-slate-300 transition-all shadow-sm flex items-center gap-2"
            >
              <span className={`material-icons-outlined text-lg ${loading ? 'animate-spin' : ''}`}>refresh</span>
              Refresh
            </button>
            <button
              onClick={() => navigate('/products')}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-500 border border-transparent rounded-lg text-sm font-medium text-white transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2 hover:translate-y-[-1px]"
            >
              <span className="material-icons-outlined text-lg">add_shopping_cart</span>
              Belanja Baru
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-xl flex items-center gap-2">
            <span className="material-icons-outlined">error_outline</span>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Orders */}
          <div className="bg-slate-800/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group hover:bg-slate-800/60 transition-all duration-300 hover:shadow-md hover:shadow-blue-900/10 hover:border-slate-600/50">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                <span className="material-icons-outlined text-3xl">shopping_bag</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-700/50 text-slate-300 border border-slate-600/30">Total</span>
            </div>
            <div>
              <span className="block text-slate-400 text-sm font-medium mb-1">Total Pesanan</span>
              <div className="text-3xl font-bold text-white tracking-tight">{loading ? '...' : totalOrders}</div>
            </div>
          </div>

          {/* Pending Orders */}
          <div className="bg-slate-800/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group hover:bg-slate-800/60 transition-all duration-300 hover:shadow-md hover:shadow-amber-900/10 hover:border-slate-600/50">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                <span className="material-icons-outlined text-3xl">schedule</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-700/50 text-slate-300 border border-slate-600/30">Pending</span>
            </div>
            <div>
              <span className="block text-slate-400 text-sm font-medium mb-1">Menunggu Konfirmasi</span>
              <div className="text-3xl font-bold text-white tracking-tight">{loading ? '...' : pendingOrders}</div>
            </div>
          </div>

          {/* Completed Orders */}
          <div className="bg-slate-800/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group hover:bg-slate-800/60 transition-all duration-300 hover:shadow-md hover:shadow-emerald-900/10 hover:border-slate-600/50">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors duration-300">
                <span className="material-icons-outlined text-3xl">check_circle</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-700/50 text-slate-300 border border-slate-600/30">Selesai</span>
            </div>
            <div>
              <span className="block text-slate-400 text-sm font-medium mb-1">Pesanan Selesai</span>
              <div className="text-3xl font-bold text-white tracking-tight">{loading ? '...' : completedOrders}</div>
            </div>
          </div>

          {/* Cancelled Orders */}
          <div className="bg-slate-800/40 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 shadow-sm relative overflow-hidden group hover:bg-slate-800/60 transition-all duration-300 hover:shadow-md hover:shadow-red-900/10 hover:border-slate-600/50">
            <div className="flex justify-between items-start mb-4">
              <div className="p-3 rounded-xl bg-red-500/10 text-red-400 group-hover:bg-red-500 group-hover:text-white transition-colors duration-300">
                <span className="material-icons-outlined text-3xl">cancel</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded bg-slate-700/50 text-slate-300 border border-slate-600/30">Batal</span>
            </div>
            <div>
              <span className="block text-slate-400 text-sm font-medium mb-1">Dibatalkan</span>
              <div className="text-3xl font-bold text-white tracking-tight">{loading ? '...' : cancelledOrders}</div>
            </div>
          </div>
        </div>

        {/* Revenue Card (Only show if there are completed orders) */}
        {completedOrders > 0 && (
          <div className="w-full rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 p-8 border border-blue-800/30 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h4 className="text-blue-300 font-semibold text-xs mb-3 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
                  Total Pengeluaran Selesai
                </h4>
                <div className="text-4xl md:text-5xl font-bold text-white tracking-tight mb-2">
                  Rp {totalRevenue.toLocaleString('id-ID')}
                </div>
                <p className="text-blue-200/60 font-light text-sm">
                  Dari <span className="text-white font-semibold">{completedOrders} pesanan</span> yang telah selesai diverifikasi.
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center backdrop-blur-md border border-white/10 shadow-inner">
                  <span className="material-icons-outlined text-4xl text-blue-300">verified</span>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-blue-600 rounded-full mix-blend-overlay filter blur-[100px] opacity-40"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 bg-indigo-600 rounded-full mix-blend-overlay filter blur-[80px] opacity-30"></div>
          </div>
        )}

        {/* Recent Orders Table */}
        <div className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-slate-700/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-800/20">
            <div>
              <h3 className="text-lg font-bold text-white">Pesanan Terbaru</h3>
              <p className="text-sm text-slate-400 mt-1">Status terkini dari pesanan Anda</p>
            </div>
            <button
              onClick={() => navigate('/orders')}
              className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors group"
            >
              Lihat Semua
              <span className="material-icons-outlined ml-1 text-lg group-hover:translate-x-1 transition-transform">chevron_right</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/40 border-b border-slate-700/50">
                  <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Order ID</th>
                  <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Tanggal</th>
                  <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Total</th>
                  <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700/50">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="py-8 text-center text-slate-500 text-sm">
                      Belum ada pesanan terbaru.
                    </td>
                  </tr>
                ) : (
                  orders.slice(0, 5).map((order) => {
                    const statusStyle = getStatusStyles(order.status);
                    return (
                      <tr key={order.id} className="hover:bg-slate-700/20 transition-colors group">
                        <td className="py-4 px-6">
                          <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                            #{order.id?.substring(0, 8).toUpperCase()}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center text-sm text-slate-300">
                            <span className="material-icons-outlined text-xs mr-2 text-slate-500">calendar_today</span>
                            {new Date(order.createdAt).toLocaleDateString('id-ID', {
                              day: '2-digit', month: 'short', year: 'numeric'
                            })}
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span className="text-sm font-medium text-white">
                            Rp {(order.totalPrice || 0).toLocaleString('id-ID')}
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border shadow-sm ${statusStyle.badge}`}>
                            <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${statusStyle.dot}`}></span>
                            {statusStyle.text}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-right">
                          <button
                            onClick={() => navigate('/orders')}
                            className="p-2 text-slate-400 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors"
                          >
                            <span className="material-icons-outlined text-lg">more_horiz</span>
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer in Dashboard */}
        <div className="mt-auto pt-6 border-t border-slate-800/60 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>© 2026 Strike Store. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Help Center</a>
          </div>
        </div>

      </main>
    </div>
  );
};

export default CustomerDashboard;
