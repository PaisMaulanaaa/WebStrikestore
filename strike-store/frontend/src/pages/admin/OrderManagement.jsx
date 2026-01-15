import { useEffect, useState } from 'react';
import { adminAPI } from '../../services/api';

const OrderManagement = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchOrders();
  }, [filter]);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const response = await adminAPI.getOrders(filter);
      setOrders(response.data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      await adminAPI.updateOrderStatus(orderId, newStatus);
      alert('Status pesanan berhasil diupdate!');
      fetchOrders();
    } catch (error) {
      alert('Error: ' + (error.response?.data?.message || 'Terjadi kesalahan'));
    }
  };

  const statuses = [
    { value: '', label: 'Semua Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'packing', label: 'Packing' },
    { value: 'shipped', label: 'Dikirim' },
    { value: 'completed', label: 'Selesai' },
    { value: 'cancelled', label: 'Dibatalkan' },
  ];

  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
      packing: 'bg-blue-500/10 text-blue-500 border-blue-500/20',
      shipped: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
      completed: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
      cancelled: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    };
    return badges[status] || 'bg-slate-700/50 text-slate-400';
  };

  return (
    <div className="flex-1 p-6 lg:p-10 font-display text-slate-100">
      <div className="max-w-7xl mx-auto flex flex-col gap-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-white tracking-tight mb-1">Kelola Pesanan</h1>
            <p className="text-slate-400">Lihat dan proses pesanan yang masuk.</p>
          </div>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 material-symbols-outlined text-slate-500 text-[20px]">filter_list</span>
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="pl-10 pr-4 py-2.5 bg-surface-dark border border-white/10 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all appearance-none min-w-[200px]"
            >
              {statuses.map(status => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 bg-surface-dark rounded-2xl border border-white/10 border-dashed">
            <span className="material-symbols-outlined text-slate-600 text-[64px] mb-4">shopping_cart_off</span>
            <p className="text-xl text-white font-bold">Tidak ada pesanan</p>
            <p className="text-slate-500">Belum ada pesanan yang masuk dengan filter ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6">
            {orders.map(order => (
              <div key={order.id} className="bg-surface-dark rounded-2xl p-6 border border-white/10 shadow-lg hover:shadow-xl transition-all">
                <div className="flex flex-col md:flex-row gap-6 justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm text-slate-400 font-mono">#{order.id.toString().substring(0, 8)}...</span>
                      <span className="text-xs text-slate-500 px-2 py-0.5 rounded-full border border-white/5">
                        {new Date(order.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${getStatusBadge(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pb-6 border-b border-white/10">
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">Customer</span>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">
                        {order.customerName?.charAt(0) || 'U'}
                      </div>
                      <div>
                        <p className="font-bold text-white">{order.customerName}</p>
                        <p className="text-sm text-slate-400">{order.customerEmail}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">Pengiriman</span>
                    <p className="text-sm text-slate-300 leading-relaxed bg-black/20 p-3 rounded-lg border border-white/5">
                      {order.shippingAddress}
                    </p>
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-wider text-slate-500 font-bold">Items</span>
                    <div className="flex flex-col gap-2">
                      {order.items.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span className="text-slate-300">
                            <span className="text-primary font-bold">{item.quantity}x</span> {item.productName}
                          </span>
                          <span className="text-white font-medium">
                            Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-3 pt-3 border-t border-white/10 flex justify-between items-center">
                      <span className="font-bold text-slate-400">Total</span>
                      <span className="text-lg font-bold text-primary">Rp {order.totalPrice.toLocaleString('id-ID')}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-3 mt-6">
                  {order.status === 'pending' && (
                    <button
                      onClick={() => updateStatus(order.id, 'packing')}
                      className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition font-bold shadow-lg shadow-blue-500/20"
                    >
                      Proses Pesanan
                    </button>
                  )}
                  {order.status === 'packing' && (
                    <button
                      onClick={() => updateStatus(order.id, 'shipped')}
                      className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-500 transition font-bold shadow-lg shadow-indigo-500/20"
                    >
                      Kirim Pesanan
                    </button>
                  )}
                  {order.status === 'shipped' && (
                    <button
                      onClick={() => updateStatus(order.id, 'completed')}
                      className="px-5 py-2.5 bg-emerald-600 text-white rounded-xl hover:bg-emerald-500 transition font-bold shadow-lg shadow-emerald-500/20"
                    >
                      Selesaikan Pesanan
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderManagement;