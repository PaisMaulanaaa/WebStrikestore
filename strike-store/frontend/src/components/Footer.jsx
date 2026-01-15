import { Link } from 'react-router-dom';

const Footer = () => {
  return (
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
              <Link to="/" className="text-slate-400 hover:text-primary transition-colors">Home</Link>
              <Link to="/products" className="text-slate-400 hover:text-primary transition-colors">Produk</Link>
              <Link to="/" className="text-slate-400 hover:text-primary transition-colors">Tentang Kami</Link>
            </div>
            <div className="flex flex-col gap-4">
              <h4 className="font-bold text-white">Bantuan</h4>
              <Link to="/" className="text-slate-400 hover:text-primary transition-colors">Cara Order</Link>
              <Link to="/" className="text-slate-400 hover:text-primary transition-colors">Pengiriman</Link>
              <Link to="/" className="text-slate-400 hover:text-primary transition-colors">Pengembalian</Link>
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
            <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;  