import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
<<<<<<< HEAD
import { useAuth } from '../context/AuthContext';
=======
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function CartDrawer() {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    cartTotal,
    shippingFee,
    taxAmount,
    grandTotal
  } = useCart();
<<<<<<< HEAD
  const { isAuthenticated, openAuthModal } = useAuth();
=======
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  const navigate = useNavigate();

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
<<<<<<< HEAD
    if (!isAuthenticated) {
      openAuthModal(() => {
        navigate('/checkout');
      });
    } else {
      navigate('/checkout');
    }
=======
    navigate('/checkout');
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-brand-bg text-brand-text shadow-2xl border-l border-accent/20 flex flex-col"
            >
              {/* Header */}
              <div className="p-6 border-b border-accent/20 flex items-center justify-between">
                <div className="flex items-center gap-2 text-primary">
                  <ShoppingBag className="w-6 h-6" />
                  <h2 className="font-serif text-2xl font-bold">Your Cart</h2>
                  <span className="bg-accent/20 text-primary px-2.5 py-0.5 rounded-full text-xs font-bold">
                    {cartItems.reduce((acc, it) => acc + it.quantity, 0)} items
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full hover:bg-primary/10 text-primary transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <ShoppingBag className="w-10 h-10" />
                    </div>
                    <h3 className="text-lg font-bold text-primary">Your cart is empty</h3>
                    <p className="text-secondary text-sm max-w-[250px]">
<<<<<<< HEAD
                      Add some premium candies to start your sweet adventure!
=======
                      Add some premium coffee candies to start your flavor adventure!
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                    </p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="bg-primary hover:bg-secondary text-white px-6 py-3 rounded-xl font-bold transition-all text-sm"
                    >
                      Shop Now
                    </button>
                  </div>
                ) : (
                  cartItems.map((item) => (
                    <motion.div
                      layout
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-accent/15"
                    >
                      {/* Product Image */}
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover border border-accent/10"
                      />

                      {/* Info & Quantity controls */}
                      <div className="flex-grow">
                        <h4 className="font-semibold text-primary text-sm line-clamp-1">
                          {item.name}
                        </h4>
                        <p className="text-secondary text-xs font-bold mt-0.5">
                          ₹{item.price}
                        </p>
                        
                        {/* Qty Counter */}
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1 rounded bg-brand-bg hover:bg-accent/20 text-primary transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="text-xs font-bold min-w-[16px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1 rounded bg-brand-bg hover:bg-accent/20 text-primary transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-gray-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Order Summary & CTA */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-accent/20 bg-white space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-secondary">
                      <span>Subtotal</span>
                      <span className="font-semibold text-brand-text">₹{cartTotal}</span>
                    </div>
                    <div className="flex justify-between text-secondary">
                      <span>GST (5%)</span>
                      <span className="font-semibold text-brand-text">₹{taxAmount}</span>
                    </div>
                    <div className="flex justify-between text-secondary">
                      <span>Shipping</span>
                      <span className="font-semibold text-brand-text">
                        {shippingFee === 0 ? (
                          <span className="text-green-600 font-bold">FREE</span>
                        ) : (
                          `₹${shippingFee}`
                        )}
                      </span>
                    </div>
                    {shippingFee > 0 && (
                      <p className="text-xs text-secondary italic">
                        Add ₹{500 - cartTotal} more for FREE shipping!
                      </p>
                    )}
                    <div className="border-t border-accent/20 my-2 pt-2 flex justify-between text-base font-bold text-primary">
                      <span>Total</span>
                      <span>₹{grandTotal}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckoutClick}
                    className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all hover:shadow-secondary/20 group"
                  >
                    Proceed To Checkout
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
