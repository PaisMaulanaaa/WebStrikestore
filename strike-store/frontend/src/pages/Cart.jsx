import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
        <div className="w-24 h-24 bg-slate-800/50 rounded-full flex items-center justify-center mb-6">
          <span className="material-icons-outlined text-5xl text-slate-500">shopping_cart_off</span>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Keranjang Belanja Kosong</h2>
        <p className="text-slate-400 mb-8 max-w-md">Sepertinya Anda belum menambahkan produk apapun ke keranjang Anda.</p>
        <Link
          to="/products"
          className="px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 flex items-center gap-2"
        >
          <span className="material-icons-outlined">storefront</span>
          Mulai Belanja
        </Link>
      </div>
    );
  }

  const handleCheckout = () => {
    if (!user) {
      navigate('/login', { state: { from: '/checkout' } });
    } else {
      navigate('/checkout');
    }
  };

  return (
    <div className="flex-1 flex flex-col min-w-0 bg-gradient-to-b from-[#0f172a] to-[#0b1120] min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-20 glass-nav border-b border-slate-800/60 px-6 py-4 md:px-10 h-16 flex items-center">
        <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
          <span className="material-icons-outlined text-blue-500">shopping_cart</span>
          Keranjang Belanja
        </h1>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div key={item.id} className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-4 sm:p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center group hover:border-slate-600/50 transition-colors">
                <div className="w-full sm:w-24 h-24 bg-slate-700/50 rounded-xl overflow-hidden flex-shrink-0 border border-white/5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 min-w-0 w-full">
                  <h3 className="text-lg font-bold text-white mb-1 truncate">{item.name}</h3>
                  <p className="text-blue-400 font-bold mb-4">
                    Rp {item.price.toLocaleString('id-ID')}
                  </p>

                  <div className="flex items-center justify-between sm:justify-start gap-6">
                    <div className="flex items-center bg-slate-900/50 rounded-lg border border-slate-700/50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-l-lg transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <span className="material-icons-outlined text-sm">remove</span>
                      </button>
                      <span className="font-semibold w-10 text-center text-white text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-r-lg transition-colors"
                      >
                        <span className="material-icons-outlined text-sm">add</span>
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1 text-sm font-medium"
                    >
                      <span className="material-icons-outlined text-lg">delete</span>
                      <span className="hidden sm:inline">Hapus</span>
                    </button>
                  </div>
                </div>

                <div className="w-full sm:w-auto text-right mt-2 sm:mt-0 pt-4 sm:pt-0 border-t sm:border-0 border-white/5">
                  <p className="text-xs text-slate-500 mb-1">Subtotal</p>
                  <p className="text-lg font-bold text-white">
                    Rp {(item.price * item.quantity).toLocaleString('id-ID')}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 sticky top-24">
              <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="material-icons-outlined text-slate-400">receipt</span>
                Ringkasan Pesanan
              </h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">
                    Rp {getTotalPrice().toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Ongkir</span>
                  <span className="text-emerald-400 font-medium">Gratis</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Pajak (0%)</span>
                  <span className="text-white font-medium">Rp 0</span>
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
                onClick={handleCheckout}
                className="w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group"
              >
                <span>Checkout Sekarang</span>
                <span className="material-icons-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
              </button>

              <p className="text-xs text-center text-slate-500 mt-4">
                <span className="material-icons-outlined text-xs align-middle mr-1">lock</span>
                Transaksi aman dan terenkripsi
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
