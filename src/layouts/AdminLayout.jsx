import React from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ShoppingCart, ShoppingBag, LogOut, ArrowLeft, Loader2 } from 'lucide-react';

export default function AdminLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Route protection
  React.useEffect(() => {
    // If not authenticated or not admin, redirect to storefront home
    if (!isAuthenticated) {
      navigate('/');
    } else if (user && user.role !== 'admin') {
      navigate('/');
    }
  }, [user, isAuthenticated, navigate]);

  if (!isAuthenticated || (user && user.role !== 'admin')) {
    return (
      <div className="h-screen w-screen flex flex-col items-center justify-center bg-brand-bg text-brand-text">
        <Loader2 className="w-8 h-8 animate-spin text-primary mb-2" />
        <p className="font-semibold text-secondary">Checking credentials...</p>
      </div>
    );
  }

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Manage Orders', path: '/admin/orders', icon: ShoppingCart },
    { name: 'Manage Products', path: '/admin/products', icon: ShoppingBag }
  ];

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-primary text-white border-r border-accent/10 flex flex-col justify-between flex-shrink-0">
        <div>
          {/* Logo / Header */}
          <div className="p-6 border-b border-white/10 flex flex-col gap-1">
            <span className="font-serif text-xl font-bold text-accent tracking-wide">
              Admin Portal
            </span>
            <span className="text-[10px] text-white/50 font-bold uppercase tracking-wider">
<<<<<<< HEAD
              Candy Store Admin
=======
              Coffee Candy E-Com
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            </span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive 
                      ? 'bg-accent text-primary shadow-lg shadow-accent/15' 
                      : 'text-white/75 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-4 border-t border-white/10 space-y-2">
          {/* Back to store */}
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-accent hover:bg-white/5 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Storefront
          </Link>

          {/* Log Out */}
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-red-400 hover:bg-red-900/20 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout Session
          </button>
        </div>
      </aside>

      {/* Viewport Contents */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-20 bg-white border-b border-accent/15 flex items-center justify-between px-8">
          <div>
            <h2 className="text-xl font-bold text-primary font-serif">
              {location.pathname === '/admin' 
                ? 'Overview Dashboard' 
                : location.pathname === '/admin/orders' 
                  ? 'Orders Fulfillment' 
                  : 'Products Catalog'}
            </h2>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold text-primary">Administrator</p>
              <p className="text-xs text-secondary">{user?.phone}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-accent/25 flex items-center justify-center text-primary font-bold">
              AD
            </div>
          </div>
        </header>

        {/* Content Outlet */}
        <main className="flex-grow p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
