// src/pages/Checkout.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ordersAPI } from '../services/api';

const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Format alamat lengkap
      const shippingAddress = `${formData.fullName}, ${formData.phone}
${formData.address}
${formData.city}, ${formData.postalCode}
${formData.notes ? 'Catatan: ' + formData.notes : ''}`;

      const orderData = {
        items: cart.map(item => ({
          productId: item.id,
          quantity: item.quantity,
        })),
        shippingAddress: shippingAddress.trim(),
      };

      await ordersAPI.create(orderData);
      clearCart();
      alert('🎉 Pesanan berhasil dibuat! Terima kasih sudah berbelanja.');
      navigate('/orders');
    } catch (error) {
      console.error('Checkout error:', error);
      alert('❌ Error: ' + (error.response?.data?.message || 'Terjadi kesalahan saat checkout'));
    } finally {
      setLoading(false);
    }
  };

  // Redirect jika cart kosong
  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-[#0f172a] to-[#0b1120] min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-20 glass-nav border-b border-slate-800/60 px-6 py-4 md:px-10 h-16 flex items-center">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="material-icons-outlined text-blue-500">lock</span>
          Checkout
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Checkout */}
          <div className="lg:col-span-2 space-y-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Informasi Penerima */}
              <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 md:p-8">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
                  <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center">
                    <span className="material-icons-outlined text-blue-500">location_on</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Informasi Pengiriman</h2>
                    <p className="text-xs text-slate-400">Pastikan data pengiriman Anda benar</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Nama Lengkap <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Masukkan nama lengkap"
                      className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Nomor Telepon <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="08123456789"
                      className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Alamat Lengkap <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name="address"
                      required
                      rows="3"
                      value={formData.address}
                      onChange={handleChange}
                      placeholder="Jalan, No. Rumah, RT/RW, Kelurahan, Kecamatan"
                      className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Kota <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Jakarta"
                      className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Kode Pos <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      required
                      value={formData.postalCode}
                      onChange={handleChange}
                      placeholder="12345"
                      className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-400 mb-2">
                      Catatan untuk Kurir (Opsional)
                    </label>
                    <textarea
                      name="notes"
                      rows="2"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Contoh: Rumah cat hijau, depan alfamart"
                      className="w-full bg-slate-900/50 border border-slate-700/80 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Metode Pembayaran */}
              <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 md:p-8">
                <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/5">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center">
                    <span className="material-icons-outlined text-emerald-500">payments</span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">Metode Pembayaran</h2>
                    <p className="text-xs text-slate-400">Pilih metode pembayaran yang tersedia</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="border border-blue-500/50 bg-blue-500/10 rounded-xl p-4 flex items-center gap-4 cursor-pointer">
                    <div className="w-6 h-6 rounded-full border-2 border-blue-500 flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <p className="font-bold text-white">Cash on Delivery (COD)</p>
                        <span className="material-icons-outlined text-blue-400">local_shipping</span>
                      </div>
                      <p className="text-sm text-slate-400">Bayar tunai saat pesanan sampai di tujuan</p>
                    </div>
                  </div>

                  <div className="border border-slate-700 rounded-xl p-4 flex items-center gap-4 opacity-50 cursor-not-allowed">
                    <div className="w-6 h-6 rounded-full border-2 border-slate-600"></div>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <p className="font-bold text-slate-400">Transfer Bank / E-Wallet</p>
                        <span className="text-xs bg-slate-700 text-slate-400 px-2 py-0.5 rounded">Segera Hadir</span>
                      </div>
                      <p className="text-sm text-slate-500">Metode ini belum tersedia saat ini</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Button Submit (Mobile only - optional or keep sticky at bottom, but here we keep it inline for flow) */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-blue-600 text-white font-bold text-lg rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 disabled:bg-slate-700 disabled:cursor-not-allowed md:hidden"
              >
                {loading ? 'Memproses...' : `Buat Pesanan - Rp ${getTotalPrice().toLocaleString('id-ID')}`}
              </button>
            </form>
          </div>

          {/* Ringkasan Pesanan (Sidebar) */}
          <div className="lg:col-span-1">
            <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-6">
                <span className="material-icons-outlined text-slate-400">inventory_2</span>
                <h2 className="text-lg font-bold text-white">Ringkasan Pesanan</h2>
              </div>

              <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto custom-scrollbar">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 items-start">
                    <div className="w-16 h-16 rounded-lg bg-slate-700 text-slate-500 flex items-center justify-center overflow-hidden border border-white/5 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-white text-sm line-clamp-2 mb-1">
                        {item.name}
                      </p>
                      <div className="flex justify-between items-center">
                        <p className="text-xs text-slate-400">
                          {item.quantity} x Rp {item.price.toLocaleString('id-ID')}
                        </p>
                        <p className="text-sm font-bold text-blue-400">
                          Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-4 space-y-3 mb-6">
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Subtotal ({cart.length} item)</span>
                  <span className="font-medium text-white">
                    Rp {getTotalPrice().toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Biaya Pengiriman</span>
                  <span className="font-medium text-emerald-400">Gratis</span>
                </div>
                <div className="flex justify-between text-slate-400 text-sm">
                  <span>Biaya Layanan</span>
                  <span className="font-medium text-white">Rp 0</span>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-slate-300 font-medium">Total Tagihan</span>
                  <span className="text-2xl font-bold text-white">
                    Rp {getTotalPrice().toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <button
                onClick={handleSubmit} // Trigger form submit from outside logic or use hidden button
                disabled={loading}
                className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 disabled:bg-slate-700 disabled:cursor-not-allowed hidden md:block"
              >
                {loading ? (
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Memproses...</span>
                  </div>
                ) : (
                  'Buat Pesanan Sekarang'
                )}
              </button>

              <div className="mt-4 p-3 bg-blue-900/20 border border-blue-500/20 rounded-lg">
                <p className="text-xs text-blue-300 leading-relaxed">
                  <span className="font-bold mr-1">💡 Info:</span>
                  Pesanan akan segera diproses setelah Anda mengonfirmasi. Pastikan nomor telepon aktif untuk konfirmasi pengiriman.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;