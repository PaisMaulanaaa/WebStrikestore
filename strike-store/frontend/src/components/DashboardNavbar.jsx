import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, LogOut, Bell, Settings } from 'lucide-react';
import { useState } from 'react';

const DashboardNavbar = ({ title = 'Dashboard' }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-dark-brown border-b-2 border-secondary sticky top-0 z-30 shadow-lg">
      <div className="h-16 flex justify-between items-center px-6">
        {/* Left: Page Title */}
        <div>
          <h1 className="text-lg md:text-xl font-bold text-secondary">{title}</h1>
        </div>

        {/* Right: User Info & Actions */}
        <div className="flex items-center space-x-3 md:space-x-4">
            {/* Notifications */}
            <button className="p-2 text-gray-300 hover:text-secondary hover:bg-dark rounded-lg transition relative">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-secondary rounded-full"></span>
            </button>

            {/* Settings */}
            <button className="p-2 text-gray-300 hover:text-secondary hover:bg-dark rounded-lg transition hidden md:block">
              <Settings size={20} />
            </button>

            {/* User Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center space-x-2 md:space-x-3 px-3 py-2 rounded-lg hover:bg-dark transition"
              >
                <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-sm md:text-base border-2 border-secondary">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-semibold text-white">{user?.name}</p>
                  <p className="text-xs text-accent capitalize">{user?.role}</p>
                </div>
                <svg
                  className={`w-4 h-4 text-gray-300 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Dropdown Menu */}
              {showDropdown && (
                <>
                  {/* Overlay */}
                  <div
                    className="fixed inset-0 z-10"
                    onClick={() => setShowDropdown(false)}
                  ></div>

                  {/* Dropdown Content */}
                  <div className="absolute right-0 mt-2 w-56 bg-dark-brown rounded-lg shadow-2xl border-2 border-secondary py-2 z-20">
                    {/* User Info (Mobile) */}
                    <div className="md:hidden px-4 py-3 border-b border-accent">
                      <p className="text-sm font-semibold text-white">{user?.name}</p>
                      <p className="text-xs text-gray-300">{user?.email}</p>
                      <p className="text-xs text-accent capitalize mt-1">Role: {user?.role}</p>
                    </div>

                    {/* Profile */}
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        // Navigate to profile page (if exists)
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-dark hover:text-secondary flex items-center space-x-3 transition"
                    >
                      <User size={16} />
                      <span>Profil Saya</span>
                    </button>

                    {/* Settings */}
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        // Navigate to settings page (if exists)
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-gray-300 hover:bg-dark hover:text-secondary flex items-center space-x-3 md:hidden transition"
                    >
                      <Settings size={16} />
                      <span>Pengaturan</span>
                    </button>

                    {/* Divider */}
                    <div className="border-t border-accent my-2"></div>

                    {/* Logout */}
                    <button
                      onClick={() => {
                        setShowDropdown(false);
                        handleLogout();
                      }}
                      className="w-full px-4 py-2 text-left text-sm text-red-300 hover:bg-dark hover:text-red-200 flex items-center space-x-3 transition"
                    >
                      <LogOut size={16} />
                      <span>Logout</span>
                    </button>
                  </div>
                </>
              )}
            </div>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;

