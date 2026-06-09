import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingBag, User, LogOut, Menu, X, Landmark, Compass } from 'lucide-react';
import AuthModal from '../components/AuthModal';
import CartDrawer from '../components/CartDrawer';

export default function ClientLayout() {
  const { user, isAuthenticated, logout, openAuthModal } = useAuth();
  const { cartCount, setIsCartOpen } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Handle smooth scroll navigation
  const handleNavClick = (sectionId) => {
    setMobileMenuOpen(false);
    if (location.pathname !== '/') {
      navigate('/#' + sectionId);
    } else {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col font-sans">
      {/* Sticky Header */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-smooth ${
<<<<<<< HEAD
          isScrolled || location.pathname !== '/'
=======
          isScrolled 
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            ? 'glass-nav py-4 shadow-lg' 
            : 'bg-transparent py-6'
        }`}
      >
<<<<<<< HEAD
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between w-full">
          {/* Left Side: Logo & Navigation */}
          <div className="flex items-center gap-10">
            <Link to="/" className="flex items-center gap-2 group shrink-0">
              <span className="font-serif text-2xl font-extrabold tracking-wider text-white transition-colors group-hover:text-accent uppercase">
                Coffee Candy
              </span>
            </Link>
            
            <nav className="hidden md:flex items-center gap-8">
              <button
                onClick={() => handleNavClick('hero')}
                className="text-white/80 hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
              >
                Home
              </button>
              <button
                onClick={() => handleNavClick('benefits')}
                className="text-white/80 hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
              >
                Products
              </button>
              <button
                onClick={() => handleNavClick('faq')}
                className="text-white/80 hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
              >
                FAQ
              </button>
            </nav>
          </div>

          {/* Right Side: Controls */}
          <div className="hidden md:flex items-center gap-6">
=======
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="font-serif text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-accent">
              Coffee Candy
            </span>
          </Link>

          {/* Center Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-white/80 hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('benefits')}
              className="text-white/80 hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
            >
              Benefits
            </button>
            <button
              onClick={() => handleNavClick('reviews')}
              className="text-white/80 hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
            >
              Reviews
            </button>
            <button
              onClick={() => handleNavClick('faq')}
              className="text-white/80 hover:text-accent font-semibold text-sm transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* Right Controls */}
          <div className="hidden md:flex items-center gap-4">
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            <Link
              to="/track-order"
              className="text-white hover:text-accent font-semibold text-sm border border-white/20 hover:border-accent/50 px-4 py-2 rounded-xl transition-all"
            >
              Order Track
            </Link>

            {/* Cart Button */}
            <button
              onClick={() => setIsCartOpen(true)}
<<<<<<< HEAD
              className="relative p-2.5 rounded-xl hover:bg-white/10 text-white transition-colors cursor-pointer"
=======
              className="relative p-2.5 rounded-xl hover:bg-white/10 text-white transition-colors"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </button>

<<<<<<< HEAD
            {/* Profile & Auth Group */}
            <div className="flex items-center gap-3">
              {/* Profile Icon (Rounded Square, not circular) */}
              <div 
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 aspect-square transition-all ${
                  isAuthenticated 
                    ? 'border-accent bg-accent/20 text-accent font-bold shadow-md' 
                    : 'border-white/20 bg-white/5 text-white/40'
                }`}
                title={isAuthenticated ? user?.name : 'Guest Profile'}
              >
                {isAuthenticated ? (
                  <span className="text-xs uppercase">
                    {(user?.name || 'P')[0]}
                  </span>
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>

              {/* Login / Logout Button */}
              {isAuthenticated ? (
                <div className="flex items-center gap-2">
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      className="bg-accent hover:bg-white text-primary font-bold text-xs uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all shadow-md"
                    >
                      Admin
                    </Link>
                  )}
                  <button
                    onClick={logout}
                    className="border border-red-500/30 hover:border-red-500 hover:bg-red-500/10 text-red-400 px-4 py-2 rounded-xl font-bold text-sm transition-all cursor-pointer"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => openAuthModal()}
                  className="bg-accent hover:bg-white hover:text-primary text-primary px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all cursor-pointer"
                >
                  Login
                </button>
              )}
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-xl hover:bg-white/10 text-white transition-colors cursor-pointer"
=======
            {/* Auth Link */}
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                {user?.role === 'admin' ? (
                  <Link
                    to="/admin"
                    className="bg-accent hover:bg-white text-primary font-bold text-xs uppercase tracking-wider px-4 py-2 rounded-xl transition-all shadow-md"
                  >
                    Admin Panel
                  </Link>
                ) : (
                  <span className="text-white/70 text-xs font-semibold mr-1">
                    {user?.phone}
                  </span>
                )}
                <button
                  onClick={logout}
                  className="p-2.5 rounded-xl hover:bg-red-900/20 text-red-400 transition-colors"
                  title="Logout"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => openAuthModal()}
                className="bg-white hover:bg-accent hover:text-primary text-primary px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all"
              >
                Login
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-xl hover:bg-white/10 text-white transition-colors"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-accent text-primary text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
<<<<<<< HEAD
              className="p-2 rounded-xl hover:bg-white/10 text-white transition-colors cursor-pointer"
=======
              className="p-2 rounded-xl hover:bg-white/10 text-white transition-colors"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden glass-nav absolute top-full inset-x-0 py-6 px-6 space-y-4 border-t border-white/10 shadow-xl">
<<<<<<< HEAD
            {/* Mobile Profile View */}
            <div className="flex items-center gap-3 pb-3 border-b border-white/10">
              <div 
                className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 aspect-square ${
                  isAuthenticated 
                    ? 'border-accent bg-accent/20 text-accent font-bold' 
                    : 'border-white/20 bg-white/5 text-white/40'
                }`}
              >
                {isAuthenticated ? (
                  <span className="text-xs uppercase">
                    {(user?.name || 'P')[0]}
                  </span>
                ) : (
                  <User className="w-4 h-4" />
                )}
              </div>
              <span className="text-white text-sm font-semibold">
                {isAuthenticated ? user?.name : 'Guest Account'}
              </span>
            </div>

=======
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            <button
              onClick={() => handleNavClick('hero')}
              className="block w-full text-left text-white/95 font-semibold text-base py-2"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('benefits')}
              className="block w-full text-left text-white/95 font-semibold text-base py-2"
            >
<<<<<<< HEAD
              Products
=======
              Benefits
            </button>
            <button
              onClick={() => handleNavClick('reviews')}
              className="block w-full text-left text-white/95 font-semibold text-base py-2"
            >
              Reviews
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            </button>
            <button
              onClick={() => handleNavClick('faq')}
              className="block w-full text-left text-white/95 font-semibold text-base py-2"
            >
              FAQ
            </button>
<<<<<<< HEAD
            
=======
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            <div className="border-t border-white/10 my-4 pt-4 flex flex-col gap-3">
              <Link
                to="/track-order"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full text-center text-white border border-white/20 py-2.5 rounded-xl font-bold"
              >
                Track Order
              </Link>
              {isAuthenticated ? (
                <div className="flex flex-col gap-3">
                  {user?.role === 'admin' && (
                    <Link
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className="w-full text-center bg-accent text-primary py-2.5 rounded-xl font-bold"
                    >
                      Admin Panel
                    </Link>
                  )}
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full text-center bg-red-950 text-red-400 py-2.5 rounded-xl font-bold border border-red-900/30"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openAuthModal();
                  }}
<<<<<<< HEAD
                  className="w-full bg-accent text-primary py-2.5 rounded-xl font-bold"
=======
                  className="w-full bg-white text-primary py-2.5 rounded-xl font-bold"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                >
                  Login
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Outlet Slot */}
      <main className="flex-grow pt-0">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-white border-t border-accent/10 py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-2xl font-bold text-accent">Coffee Candy</h3>
            <p className="text-white/60 text-sm max-w-xs leading-relaxed">
<<<<<<< HEAD
              Experience the authentic flavor of premium coffee delights anytime, anywhere. Pocket-sized luxury candies.
=======
              Experience the authentic flavor of freshly brewed rich coffee anytime, anywhere. Pocket-sized luxury candies.
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-accent">Quick Links</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <button onClick={() => handleNavClick('hero')} className="hover:text-accent transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('benefits')} className="hover:text-accent transition-colors">
                  Benefits
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('reviews')} className="hover:text-accent transition-colors">
                  Reviews
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faq')} className="hover:text-accent transition-colors">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-accent">Support</h4>
            <ul className="space-y-2 text-sm text-white/60">
              <li>
                <Link to="/track-order" className="hover:text-accent transition-colors">
                  Order Tracking
                </Link>
              </li>
              <li>
                <span className="hover:text-accent transition-colors cursor-pointer">Shipping & Returns</span>
              </li>
              <li>
                <span className="hover:text-accent transition-colors cursor-pointer">Privacy Policy</span>
              </li>
              <li>
                <span className="hover:text-accent transition-colors cursor-pointer">Terms of Service</span>
              </li>
            </ul>
          </div>

          {/* Admin and Mock Settings */}
          <div className="space-y-4">
            <h4 className="font-bold text-sm uppercase tracking-wider text-accent">MERN Project Info</h4>
            <p className="text-white/50 text-xs">
              This is a MERN stack frontend. Admin Panel operates on local storage states.
            </p>
            <div className="pt-2">
              <Link
                to="/admin"
                className="inline-flex items-center gap-1.5 text-xs text-accent hover:underline font-bold"
              >
                Access Admin Dashboard &rarr;
              </Link>
            </div>
            <p className="text-white/40 text-[10px] italic">
              Note: Test admin role by logging in with mobile 9999999999
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-white/10 mt-12 pt-8 text-center text-white/40 text-xs">
          &copy; {new Date().getFullYear()} Coffee Candy. All rights reserved.
        </div>
      </footer>

      {/* Global Modals / Drawers */}
      <AuthModal />
      <CartDrawer />
    </div>
  );
}
