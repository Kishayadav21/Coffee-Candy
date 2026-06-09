import React from 'react';
import { useCart } from '../context/CartContext';
<<<<<<< HEAD
import { useAuth } from '../context/AuthContext';
=======
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, ChevronLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Cart() {
  const {
    cartItems,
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

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto text-left">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl font-bold text-primary">Shopping Bag</h1>
        <Link to="/" className="text-sm text-primary hover:underline font-semibold flex items-center gap-1">
          <ChevronLeft className="w-4 h-4" /> Continue Shopping
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-white border border-accent/20 rounded-3xl p-12 text-center flex flex-col items-center justify-center space-y-4 shadow-sm min-h-[350px]">
          <div className="w-20 h-20 rounded-full bg-accent/10 flex items-center justify-center text-accent">
            <ShoppingBag className="w-10 h-10" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-primary">Your cart is empty</h2>
          <p className="text-secondary text-sm max-w-sm">
<<<<<<< HEAD
            Looks like you haven't added any delicious Candies to your bag yet. Let's find your favorite!
=======
            Looks like you haven't added any delicious Coffee Candies to your bag yet. Let's find your flavor!
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
          </p>
          <Link
            to="/"
            className="bg-primary hover:bg-secondary text-white px-8 py-3.5 rounded-2xl font-bold text-sm shadow-md transition-colors"
          >
<<<<<<< HEAD
            Explore Premium Candies
=======
            Explore Coffee Candies
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-8 space-y-4">
            {cartItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                className="bg-white border border-accent/15 p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm"
              >
                {/* Details */}
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover border border-accent/10 flex-shrink-0"
                  />
                  <div className="space-y-1">
                    <h3 className="font-serif font-bold text-primary text-base line-clamp-1">{item.name}</h3>
                    <p className="text-xs text-gray-500">Price: ₹{item.price}</p>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-600 hover:text-red-800 text-xs font-semibold flex items-center gap-1.5 pt-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>

                {/* Adjuster & Total Row */}
                <div className="flex items-center justify-between md:gap-8 border-t md:border-t-0 border-accent/10 pt-4 md:pt-0">
                  {/* Qty controller */}
                  <div className="flex items-center border border-accent/20 bg-brand-bg rounded-lg">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="p-2 text-secondary hover:text-primary"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-xs font-bold min-w-[24px] text-center">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="p-2 text-secondary hover:text-primary"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Pricing row total */}
                  <div className="text-right min-w-[80px]">
                    <span className="text-xs text-gray-400 block md:hidden">Subtotal</span>
                    <span className="text-base font-bold text-primary">₹{item.price * item.quantity}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Cart Totals Summary */}
          <div className="lg:col-span-4 bg-white border border-accent/20 p-6 rounded-3xl shadow-sm space-y-6">
            <h3 className="font-serif text-xl font-bold text-primary border-b border-accent/10 pb-4">
              Order Summary
            </h3>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-secondary">
                <span>Subtotal</span>
                <span className="font-bold text-brand-text">₹{cartTotal}</span>
              </div>
              <div className="flex justify-between text-secondary">
                <span>GST (5%)</span>
                <span className="font-bold text-brand-text">₹{taxAmount}</span>
              </div>
              <div className="flex justify-between text-secondary">
                <span>Shipping Fee</span>
                <span className="font-bold text-brand-text">
                  {shippingFee === 0 ? (
                    <span className="text-green-600 font-bold">FREE</span>
                  ) : (
                    `₹${shippingFee}`
                  )}
                </span>
              </div>
              
              {shippingFee > 0 && (
                <div className="bg-accent/10 border border-accent/25 p-3 rounded-xl text-xs text-primary font-medium">
                  Add ₹{500 - cartTotal} more to qualify for FREE Shipping!
                </div>
              )}

              <div className="border-t border-accent/15 my-4 pt-4 flex justify-between text-base font-extrabold text-primary">
                <span>Grand Total</span>
                <span>₹{grandTotal}</span>
              </div>
            </div>

            <button
<<<<<<< HEAD
              onClick={() => {
                if (!isAuthenticated) {
                  openAuthModal(() => {
                    navigate('/checkout');
                  });
                } else {
                  navigate('/checkout');
                }
              }}
=======
              onClick={() => navigate('/checkout')}
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
              className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all hover:shadow-secondary/20 group text-sm"
            >
              Proceed To Checkout
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
