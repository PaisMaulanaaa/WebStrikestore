// import { ShoppingCart } from 'lucide-react'; // Removed
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user, isAdmin } = useAuth();

  const handleAddToCart = () => {
    addToCart(product);
    alert('Produk ditambahkan ke keranjang!');
  };

  return (
    <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 overflow-hidden hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 group hover:-translate-y-1">
      <Link to={`/products/${product.id}`} className="block relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="text-white text-xs font-bold px-2 py-1 bg-blue-600 rounded-lg">Lihat Detail</span>
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-3">
          <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/20">
            {product.category}
          </span>
        </div>

        <Link to={`/products/${product.id}`}>
          <h3 className="text-lg font-bold text-white mb-2 line-clamp-1 group-hover:text-blue-400 transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-slate-400 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
          <div>
            <p className="text-xs text-slate-500 font-medium mb-0.5">Harga</p>
            <p className="text-xl font-bold text-white">
              Rp {product.price.toLocaleString('id-ID')}
            </p>
          </div>

          {!isAdmin && user && (
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 hover:scale-105 active:scale-95 disabled:bg-slate-700 disabled:shadow-none disabled:cursor-not-allowed disabled:text-slate-500"
              title="Tambah ke keranjang"
            >
              <span className="material-icons-outlined text-[20px]">shopping_cart</span>
            </button>
          )}
        </div>
        <div className="mt-2 text-xs text-slate-500">
          Stok: <span className={product.stock > 0 ? "text-emerald-400" : "text-red-400"}>{product.stock}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;