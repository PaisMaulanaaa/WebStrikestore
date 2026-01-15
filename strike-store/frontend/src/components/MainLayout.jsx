import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useModal } from '../context/ModalContext';
import Sidebar from './Sidebar';
import AdminSidebar from './AdminSidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import AuthModal from './AuthModal';

const MainLayout = ({ children }) => {
  const { user, isAdmin } = useAuth();
  const location = useLocation();
  const { authModal, closeAuthModal } = useModal();

  // Special case for Landing Page (it controls its own layout, but we need to inject the modal)
  if (location.pathname === '/') {
    return (
      <>
        {children}
        <AuthModal
          isOpen={authModal.isOpen}
          onClose={closeAuthModal}
          initialMode={authModal.mode}
        />
      </>
    );
  }

  // If user is not logged in, show regular Navbar with children (normal pages like /products? or just /login /register wrapper?)
  // Actually guest routes are inside layout.
  if (!user) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <AuthModal
          isOpen={authModal.isOpen}
          onClose={closeAuthModal}
          initialMode={authModal.mode}
        />
      </div>
    );
  }

  // If user is logged in, show with Sidebar
  return (
    <div className={`flex min-h-screen ${isAdmin ? 'bg-background-dark' : 'bg-[#0f172a] text-slate-200'}`}>
      {/* Sidebar - Admin atau Customer based on Path */}
      {isAdmin && location.pathname.startsWith('/admin') ? <AdminSidebar /> : <Sidebar />}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 transition-all duration-300 ml-0 relative">
        <main className="flex-1 overflow-y-auto scroll-smooth bg-slate-900 dark:bg-slate-900 relative">
          {children}
        </main>
        {/* Only show global footer if not on app pages */}
        {!isAdmin &&
          !['/dashboard', '/products', '/orders', '/cart', '/profile', '/checkout'].some(path => location.pathname.startsWith(path)) &&
          <Footer />}
        <AuthModal
          isOpen={authModal.isOpen}
          onClose={closeAuthModal}
          initialMode={authModal.mode}
        />
      </div>
    </div>
  );
};

export default MainLayout;

