import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import SalesDownloadModal from '../../components/SalesDownloadModal';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, ordersRes] = await Promise.all([
          adminAPI.getStats(),
          adminAPI.getOrders() // Fetch recent orders (assuming backend supports default sort by date desc)
        ]);
        setStats(statsRes.data);
        // If ordersRes.data is wrapped in an object like { orders: [], ... }, adjust access. 
        // Assuming it returns array or object with orders property. 
        // Safely handling both cases or assuming standard response format.
        setRecentOrders(Array.isArray(ordersRes.data) ? ordersRes.data.slice(0, 5) : (ordersRes.data.orders || []).slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatCurrency = (value) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value);

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-background-dark">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  // Calculate trends (mocked for now as backend might not provide percentage yet)
  const trends = {
    products: { value: '+12%', positive: true },
    orders: { value: '+8%', positive: true },
    pending: { value: '-2%', positive: false }, // Lower is better for pending? Or assuming "Needs Attention" context
    revenue: { value: '+15%', positive: true }
  };

  return (
    <div className="flex-1 flex flex-col h-screen relative overflow-hidden bg-background-dark font-display text-slate-100">
      {/* Top Navbar */}
      <header className="h-16 w-full flex items-center justify-between px-6 border-b border-white/10 bg-background-dark/80 backdrop-blur-md z-10 sticky top-0">
        <div className="flex items-center gap-4 lg:hidden">
          <span className="text-lg font-bold text-white">Strike Store</span>
        </div>
        {/* Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-4">
          <div className="relative w-full group">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary transition-colors material-symbols-outlined text-[20px]">search</span>
            <input
              className="w-full bg-surface-dark border border-white/10 rounded-xl py-2 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              placeholder="Search orders, products, or customers..."
              type="text"
            />
          </div>
        </div>
        {/* Right Actions */}
        <div className="flex items-center gap-4 ml-auto">
          <button className="relative p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-background-dark"></span>
          </button>
          <button className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
            <span className="material-symbols-outlined">help</span>
          </button>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-10 scroll-smooth">
        <div className="w-full flex flex-col gap-8">
          {/* Page Heading */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-black text-white tracking-tight mb-1">Selamat datang kembali, {user?.name?.split(' ')[0] || 'Admin'}</h1>
              <p className="text-slate-400">Berikut adalah ringkasan toko Anda hari ini.</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-400 flex items-center gap-1">
                <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                {new Date().toLocaleDateString('id-ID', { month: 'long', day: 'numeric', year: 'numeric' })}
              </span>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {/* Total Products */}
            <div className="bg-surface-dark border border-white/10 p-5 rounded-xl flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 shadow-lg hover:shadow-primary/10 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[80px] text-blue-500">inventory_2</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500">
                  <span className="material-symbols-outlined">inventory_2</span>
                </div>
                <span className="text-slate-300 font-medium text-sm">Total Produk</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">{stats?.totalProducts || 0}</h3>
                <p className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span>
                  {trends.products.value} dari bulan lalu
                </p>
              </div>
            </div>
            {/* Total Orders */}
            <div className="bg-surface-dark border border-white/10 p-5 rounded-xl flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 shadow-lg hover:shadow-cyan-500/10 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[80px] text-cyan-400">shopping_cart</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <span className="material-symbols-outlined">shopping_cart</span>
                </div>
                <span className="text-slate-300 font-medium text-sm">Total Pesanan</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">{stats?.totalOrders || 0}</h3>
                <p className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span>
                  {trends.orders.value} dari bulan lalu
                </p>
              </div>
            </div>
            {/* Pending Orders */}
            <div className="bg-surface-dark border border-white/10 p-5 rounded-xl flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 shadow-lg hover:shadow-amber-500/10 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[80px] text-amber-400">hourglass_top</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center text-amber-400">
                  <span className="material-symbols-outlined">hourglass_top</span>
                </div>
                <span className="text-slate-300 font-medium text-sm">Pesanan Tertunda</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">{stats?.pendingOrders || 0}</h3>
                <p className="text-xs font-medium text-rose-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_down</span>
                  {trends.pending.value} Butuh Perhatian
                </p>
              </div>
            </div>
            {/* Revenue */}
            <div className="bg-surface-dark border border-white/10 p-5 rounded-xl flex flex-col gap-4 hover:-translate-y-1 transition-transform duration-300 shadow-lg hover:shadow-emerald-500/10 group cursor-pointer relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="material-symbols-outlined text-[80px] text-emerald-400">payments</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <span className="material-symbols-outlined">payments</span>
                </div>
                <span className="text-slate-300 font-medium text-sm">Total Pendapatan</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">{formatCurrency(stats?.totalRevenue || 0)}</h3>
                <p className="text-xs font-medium text-emerald-400 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">trending_up</span>
                  {trends.revenue.value} dari bulan lalu
                </p>
              </div>
            </div>
          </div>

          {/* Split Section: Quick Actions & Pipeline */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Actions */}
            <div className="col-span-1 lg:col-span-2 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white tracking-tight">Aksi Cepat</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Link to="/admin/products" className="group flex items-start gap-4 p-5 rounded-xl bg-surface-dark border border-white/10 hover:border-primary/50 hover:bg-surface-dark/80 transition-all text-left relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="p-3 rounded-lg bg-primary/20 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">add_box</span>
                  </div>
                  <div>
                    <p className="text-white font-bold mb-1 group-hover:text-primary transition-colors">Kelola Produk</p>
                    <p className="text-sm text-slate-400">Tambah item baru, update stok, atau ubah harga.</p>
                  </div>
                </Link>
                <button
                  onClick={() => setIsReportModalOpen(true)}
                  className="group flex items-start gap-4 p-5 rounded-xl bg-surface-dark border border-white/10 hover:border-cyan-500/50 hover:bg-surface-dark/80 transition-all text-left relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="p-3 rounded-lg bg-cyan-500/20 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">description</span>
                  </div>
                  <div>
                    <p className="text-white font-bold mb-1 group-hover:text-cyan-400 transition-colors">Laporan Penjualan</p>
                    <p className="text-sm text-slate-400">Unduh laporan penjualan bulanan (PDF).</p>
                  </div>
                </button>
              </div>
            </div>
            {/* Order Status Pipeline */}
            <div className="col-span-1 flex flex-col gap-4 h-full">
              <h3 className="text-lg font-bold text-white tracking-tight">Status Pesanan</h3>
              <div className="bg-surface-dark border border-white/10 rounded-xl p-5 flex flex-col justify-between gap-4 h-full">
                <div className="space-y-5">
                  <Link to="/admin/orders?status=pending" className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center text-xs font-bold">{stats?.pendingOrders || 0}</div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors">Menunggu Konfirmasi</span>
                    </div>
                    <span className="material-symbols-outlined text-slate-600 text-[18px]">chevron_right</span>
                  </Link>
                  <div className="h-px w-full bg-slate-700/50 ml-4"></div>
                  <Link to="/admin/orders?status=processing" className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center text-xs font-bold">
                        {/* We might need more specific stats from API, simplifying using pending for illustration if stats object lacks detailing */}
                        {stats?.processingOrders || '-'}
                      </div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors">Sedang Diproses</span>
                    </div>
                    <span className="material-symbols-outlined text-slate-600 text-[18px]">chevron_right</span>
                  </Link>
                  <div className="h-px w-full bg-slate-700/50 ml-4"></div>
                  <Link to="/admin/orders?status=shipped" className="flex items-center justify-between group">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-xs font-bold">{stats?.shippedOrders || '-'}</div>
                      <span className="text-slate-300 font-medium group-hover:text-white transition-colors">Dikirim</span>
                    </div>
                    <span className="material-symbols-outlined text-slate-600 text-[18px]">chevron_right</span>
                  </Link>
                </div>
                <Link to="/admin/orders" className="w-full mt-2 py-2 text-sm text-center text-primary font-medium hover:text-white hover:bg-primary rounded-lg transition-colors">
                  Lihat Semua Pesanan
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Activity Table */}
          <div className="flex flex-col gap-4 pb-8">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-lg font-bold text-white tracking-tight">Pesanan Terbaru</h3>
              <Link to="/admin/orders" className="text-sm text-primary hover:text-white transition-colors font-medium">Lihat Semua</Link>
            </div>
            <div className="bg-surface-dark border border-white/10 rounded-xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-slate-900/50 text-xs uppercase tracking-wider text-slate-500 font-semibold">
                      <th className="p-5">ID Order</th>
                      <th className="p-5">Pelanggan</th>
                      <th className="p-5">Item</th>
                      <th className="p-5">Tanggal</th>
                      <th className="p-5">Total</th>
                      <th className="p-5">Status</th>
                      <th className="p-5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="text-sm divide-y divide-white/10">
                    {recentOrders.length > 0 ? recentOrders.map((order) => (
                      <tr key={order.id} className="group hover:bg-white/5 transition-colors">
                        <td className="p-5 font-medium text-white">#{order.id ? order.id.toString().substring(0, 8) : '...'}...</td>
                        <td className="p-5">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs text-white font-bold">
                              {(order.user?.name || order.customerName || 'U').charAt(0).toUpperCase()}
                            </div>
                            <span className="text-slate-300 group-hover:text-white">{order.user?.name || order.customerName || 'Unknown'}</span>
                          </div>
                        </td>
                        <td className="p-5 text-slate-400">
                          {order.items?.length > 0 ? `${order.items[0].productName} ${order.items.length > 1 ? `+${order.items.length - 1} lainnya` : ''} ` : 'No items'}
                        </td>
                        <td className="p-5 text-slate-400">{formatDate(order.createdAt)}</td>
                        <td className="p-5 font-medium text-white">{formatCurrency(Number(order.totalAmount || 0))}</td>
                        <td className="p-5">
                          <span className={`inline - flex items - center px - 2.5 py - 0.5 rounded - full text - xs font - medium border
                                                    ${order.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                              order.status === 'Pending' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                                order.status === 'Cancelled' ? 'bg-rose-500/10 text-rose-400 border-rose-500/20' :
                                  'bg-blue-500/10 text-blue-400 border-blue-500/20'
                            } `}>
                            {order.status}
                          </span>
                        </td>
                        <td className="p-5 text-right">
                          <Link to={`/admin/orders/${order.id}`} className="text-slate-500 hover:text-primary transition-colors p-1">
                            <span className="material-symbols-outlined text-[20px]">more_vert</span>
                          </Link>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan="7" className="p-5 text-center text-slate-400">Tidak ada pesanan terbaru.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Report Modal */}
      {isReportModalOpen && (
        <SalesDownloadModal
          isOpen={isReportModalOpen}
          onClose={() => setIsReportModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Dashboard;
