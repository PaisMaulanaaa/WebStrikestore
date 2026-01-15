import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useModal } from '../context/ModalContext';

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const { openAuthModal } = useModal();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    fetchProducts();

    // Navbar scroll effect
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await productsAPI.getAll();
      setProducts(response.data.slice(0, 4)); // Show only 4 products
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const getImageUrl = (url) => {
    if (!url) return 'https://placehold.co/600x400';
    if (url.startsWith('http')) return url;
    // Remove leading slash if present to avoid double slashes if base has plain host
    const cleanUrl = url.startsWith('/') ? url.substring(1) : url;
    return `http://localhost:5281/${cleanUrl}`;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-white antialiased overflow-x-hidden min-h-screen flex flex-col">
      {/* Navbar - hidden on mobile since MainLayout has one, but visible on desktop for transparent effect over hero? 
          Actually MainLayout Navbar is sticky. Double navbar might be an issue. 
          For now, I'll update this one just in case it's used. */}
      <header className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${isScrolled ? 'glass-nav border-b border-white/5' : 'bg-transparent'} md:hidden lg:flex`}>
        {/* Hiding specifically on MD if MainLayout already shows it? 
             Actually, let's just make sure the actions use openAuthModal */}
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between w-full">
          <div className="flex items-center gap-3 text-white">
            <div className="size-8 text-primary">
              <span className="material-symbols-outlined !text-[32px]">phishing</span>
            </div>
            <h2 className="text-white text-xl font-bold tracking-tight">Strike Store</h2>
          </div>
          <nav className="hidden md:flex items-center gap-10">
            <a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Home</a>
            <a href="#products" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Produk</a>
          </nav>
          <div className="flex items-center gap-4">
            {user ? (
              <Link to="/dashboard" className="flex items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold shadow-lg shadow-primary/20">
                <span className="truncate">Dashboard</span>
              </Link>
            ) : (
              <button onClick={() => openAuthModal('login')} className="flex items-center justify-center overflow-hidden rounded-lg h-10 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-sm font-bold shadow-lg shadow-primary/20">
                <span className="truncate">Login</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative w-full h-screen min-h-[600px] flex items-center justify-center bg-background-dark">
        <div
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB8Ae4caoSFGfHSN2cdlQusFPAj4Soe6jt8Q9lT_DroeTamlKVVccJuvOOk4IRpaTGZj8DWF0qQzZ1px2VKuJPylRdZq3MW2PPkmuBuFLOonYfHbOvt3yEV-OE_87noqkbTRPkZ77PjWbeGJ3lmM-HXPhSxUb446x_KtqTHW4Z1c-HSHCbv-aXiPhvod1SQWkVDj62nQWeMwR1Q1ZFVHhwH8nkdv2oKeo9L3HHdymKgyzGAEYy1-G4smWDFfc-O3PEqRp8CJis0WhU")' }}
        >
        </div>
        <div className="absolute inset-0 z-10 hero-overlay"></div>
        <div className="relative z-20 flex flex-col items-center max-w-4xl px-6 text-center animate-fade-in-up">
          <div className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-xs font-medium text-white/90 tracking-wide uppercase">New Collection 2024</span>
          </div>
          <h1 className="text-white text-5xl md:text-7xl font-black leading-tight tracking-tight mb-6 drop-shadow-2xl">
            Taklukkan Perairan dengan <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-primary">Peralatan Terbaik</span>
          </h1>
          <p className="text-slate-300 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mb-10">
            Koleksi joran, kail, dan aksesoris pancing premium untuk profesional dan hobiis yang mengutamakan kualitas.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#products" className="flex items-center justify-center rounded-lg h-12 px-8 bg-primary hover:bg-blue-600 text-white text-base font-bold transition-all shadow-lg shadow-blue-900/50 hover:shadow-blue-900/80 transform hover:-translate-y-1">
              Lihat Produk
            </a>
            {!user ? (
              <button onClick={() => openAuthModal('register')} className="flex items-center justify-center rounded-lg h-12 px-8 bg-transparent border border-white/20 hover:bg-white/5 text-white text-base font-bold transition-all backdrop-blur-sm">
                Daftar Sekarang
              </button>
            ) : null}

          </div>
        </div>
      </div>

      <main className="flex-grow">
        {/* Product Section Header */}
        <div id="products" className="w-full bg-background-dark pt-24 pb-4 px-6 md:px-20 lg:px-40">
          <div className="max-w-7xl mx-auto flex items-end justify-between border-b border-white/10 pb-6">
            <div>
              <h2 className="text-white text-3xl font-bold leading-tight tracking-tight mb-2">Produk Pilihan</h2>
              <p className="text-slate-400 text-sm">Peralatan terbaik untuk hasil tangkapan maksimal.</p>
            </div>
            <Link to="/products" className="hidden md:flex items-center text-primary text-sm font-semibold hover:text-blue-400 transition-colors gap-1">
              Lihat semua <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        </div>

        {/* Product Grid */}
        <div className="w-full bg-background-dark px-6 md:px-20 lg:px-40 pb-20">
          <div className="max-w-7xl mx-auto">
            {loading ? (
              <div className="flex justify-center items-center py-20">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8">
                {products.map(product => (
                  <div key={product.id} className="group bg-surface-dark rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-1">
                    <div className="aspect-square w-full bg-[#161b26] relative overflow-hidden">
                      <div
                        className="w-full h-full bg-center bg-cover bg-no-repeat transition-transform duration-500 group-hover:scale-105"
                        style={{ backgroundImage: `url("${product.image}")` }}
                      ></div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                        <Link to={`/products/${product.id}`} className="w-full py-2 bg-primary text-white text-sm font-bold rounded shadow-lg text-center block">
                          Lihat Detail
                        </Link>
                      </div>
                    </div>
                    <div className="p-5">
                      <h3 className="text-white text-lg font-semibold leading-tight mb-1 group-hover:text-primary transition-colors truncate">{product.name}</h3>
                      <p className="text-slate-400 text-sm font-medium">{formatPrice(product.price)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 flex justify-center md:hidden">
              <Link to="/products" className="w-full py-3 border border-white/10 rounded-lg text-white text-sm font-medium hover:bg-white/5 transition-colors text-center">
                Lihat Semua Produk
              </Link>
            </div>
          </div>
        </div>

        {/* Advantages Section */}
        <div className="w-full bg-[#0d1119] py-24 px-6 md:px-20 lg:px-40 border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-white text-3xl font-bold leading-tight tracking-tight mb-4">Keunggulan Toko</h2>
              <div className="h-1 w-20 bg-primary mx-auto rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Feature 1 */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="size-14 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined text-3xl">verified</span>
                </div>
                <h3 className="text-white text-lg font-bold mb-3">Kualitas Terjamin</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Produk 100% original dari brand ternama dunia dengan garansi resmi.</p>
              </div>
              {/* Feature 2 */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="size-14 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined text-3xl">local_shipping</span>
                </div>
                <h3 className="text-white text-lg font-bold mb-3">Pengiriman Aman</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Packing ekstra aman dengan asuransi pengiriman ke seluruh Indonesia.</p>
              </div>
              {/* Feature 3 */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="size-14 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined text-3xl">credit_card</span>
                </div>
                <h3 className="text-white text-lg font-bold mb-3">Pembayaran Mudah</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Mendukung berbagai metode pembayaran digital yang aman dan cepat.</p>
              </div>
              {/* Feature 4 */}
              <div className="flex flex-col items-center text-center p-6 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="size-14 rounded-full bg-primary/20 flex items-center justify-center text-primary mb-6">
                  <span className="material-symbols-outlined text-3xl">support_agent</span>
                </div>
                <h3 className="text-white text-lg font-bold mb-3">Layanan Responsif</h3>
                <p className="text-slate-400 text-sm leading-relaxed">Tim support siap membantu konsultasi produk 24/7 untuk Anda.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action Section */}
        <div className="w-full relative py-32 px-6 flex items-center justify-center bg-background-dark overflow-hidden">
          {/* Background accent */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-4xl bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
          <div className="relative z-10 max-w-3xl text-center">
            <h2 className="text-white text-3xl md:text-5xl font-black leading-tight tracking-tight mb-8">
              Temukan Peralatan Pancing Berkualitas untuk Kebutuhan Anda
            </h2>
            <Link to="/products" className="inline-flex items-center justify-center rounded-xl h-14 px-10 bg-primary hover:bg-blue-600 text-white text-lg font-bold transition-all shadow-xl shadow-blue-900/40 hover:shadow-blue-900/60 transform hover:-translate-y-1">
              Lihat Semua Produk
            </Link>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#0b0e14] border-t border-white/10 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-6 md:px-20 lg:px-40">
          <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-2 mb-6 text-white">
                <span className="material-symbols-outlined !text-[28px] text-primary">phishing</span>
                <span className="text-lg font-bold">Strike Store</span>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                Menyediakan peralatan pancing terbaik untuk pengalaman memancing yang tak terlupakan. Kualitas premium, harga bersaing.
              </p>
              <div className="flex gap-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <span className="sr-only">Facebook</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"></path></svg>
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path clipRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772 4.902 4.902 0 011.772-1.153c.636-.247 1.363-.416 2.427-.465C9.673 2.013 10.03 2 12.48 2h-.165zm-1.6 1.778c-2.586.117-3.92.836-4.814 1.724-.888.895-1.607 2.23-1.724 4.815-.118 2.586-.118 6.946 0 9.531.117 2.586.836 3.92 1.724 4.814.895.888 2.23 1.607 4.815 1.724 2.586.118 6.946.118 9.531 0 2.586-.117 3.92-.836 4.814-1.724.888-.895 1.607-2.23 1.724-4.815.118-2.586.118-6.946 0-9.531-.117-2.586-.836-3.92-1.724-4.814-.895-.888-2.23-1.607-4.815-1.724-2.453-.111-6.732-.11-9.398.012l.164-.012zM12 7.007a5 5 0 110 10 5 5 0 010-10zm0 1.778a3.222 3.222 0 100 6.444 3.222 3.222 0 000-6.444zM17.6 5.5a.9.9 0 110 1.8.9.9 0 010-1.8z" fillRule="evenodd"></path></svg>
                </a>
              </div>
            </div>
            {/* Links */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-sm">
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white">Menu</h4>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">Home</a>
                <a href="#products" className="text-slate-400 hover:text-primary transition-colors">Produk</a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">Tentang Kami</a>
              </div>
              <div className="flex flex-col gap-4">
                <h4 className="font-bold text-white">Bantuan</h4>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">Cara Order</a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">Pengiriman</a>
                <a href="#" className="text-slate-400 hover:text-primary transition-colors">Pengembalian</a>
              </div>
              <div className="flex flex-col gap-4 col-span-2 md:col-span-1">
                <h4 className="font-bold text-white">Kontak</h4>
                <a href="mailto:info@strikestore.com" className="text-slate-400 hover:text-primary transition-colors">info@strikestore.com</a>
                <span className="text-slate-400">+62 812 3456 7890</span>
                <span className="text-slate-400">Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>&copy; 2024 Strike Store. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;