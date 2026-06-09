import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useOrders } from '../context/OrderContext';
import { CreditCard, Truck, ShoppingBag, ShieldCheck, ChevronRight, Loader2, ArrowLeft } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartTotal, shippingFee, taxAmount, grandTotal, clearCart } = useCart();
  const { isAuthenticated, openAuthModal, user } = useAuth();
  const { placeOrder } = useOrders();
  const { showToast } = useToast();
  const [isPlacing, setIsPlacing] = useState(false);

  // Setup React Hook Form
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors }
  } = useForm({
    defaultValues: {
      fullName: '',
      phone: '',
      email: '',
      address: '',
      city: '',
      state: '',
      pincode: ''
    }
  });

  // Pre-fill phone number if user is logged in
  useEffect(() => {
    if (isAuthenticated && user?.phone) {
      setValue('phone', user.phone);
    }
  }, [isAuthenticated, user, setValue]);

  // If cart is empty, redirect to cart page
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const completeOrderPlacement = async (formData) => {
    setIsPlacing(true);
    try {
      const orderPayload = {
        customerName: formData.fullName,
        phone: formData.phone,
        email: formData.email,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        subtotal: cartTotal,
        tax: taxAmount,
        shipping: shippingFee,
        total: grandTotal
      };

      const result = await placeOrder(orderPayload);
      if (result.success) {
        showToast('Order placed successfully!', 'success');
        clearCart();
        navigate(`/order-success/${result.orderId}`);
      }
    } catch (err) {
      showToast(err.message || 'Failed to place order. Please try again.', 'error');
    } finally {
      setIsPlacing(false);
    }
  };

  const onSubmit = (data) => {
    if (!isAuthenticated) {
      showToast('Please log in using OTP to complete your order placement.', 'info');
      // Pass callback to auth resolver
      openAuthModal(() => {
        completeOrderPlacement(data);
      });
    } else {
      completeOrderPlacement(data);
    }
  };

  return (
    <div className="pt-28 pb-20 px-6 max-w-7xl mx-auto text-left">
      {/* Title */}
      <div className="flex items-center gap-2 text-xs font-semibold text-secondary mb-8">
        <Link to="/cart" className="hover:text-primary transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Cart
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-primary font-bold">Checkout Shipping Details</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Form Details */}
        <div className="lg:col-span-7 bg-white border border-accent/20 p-8 rounded-3xl shadow-sm">
          <h2 className="font-serif text-2xl font-bold text-primary mb-6">Shipping Information</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
<<<<<<< HEAD
                  placeholder="Pratyush Kumar"
=======
                  placeholder="John Doe"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                  className={`w-full bg-brand-bg border rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary ${
                    errors.fullName ? 'border-red-500' : 'border-accent/30'
                  }`}
                  {...register('fullName', { required: 'Full Name is required' })}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600 font-medium">{errors.fullName.message}</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                  Phone Number
                </label>
                <input
                  type="tel"
<<<<<<< HEAD
                  placeholder="98765 43210"
=======
                  placeholder="9876543210"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                  className={`w-full bg-brand-bg border rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary ${
                    errors.phone ? 'border-red-500' : 'border-accent/30'
                  }`}
                  {...register('phone', {
                    required: 'Phone number is required',
                    pattern: {
                      value: /^[0-9]{10}$/,
                      message: 'Enter a valid 10-digit mobile number'
                    }
                  })}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 font-medium">{errors.phone.message}</p>
                )}
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                Email Address
              </label>
              <input
                type="email"
<<<<<<< HEAD
                placeholder="pratyush@example.com"
=======
                placeholder="john@example.com"
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                className={`w-full bg-brand-bg border rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary ${
                  errors.email ? 'border-red-500' : 'border-accent/30'
                }`}
                {...register('email', {
                  required: 'Email address is required',
                  pattern: {
                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: 'Enter a valid email address'
                  }
                })}
              />
              {errors.email && (
                <p className="text-xs text-red-600 font-medium">{errors.email.message}</p>
              )}
            </div>

            {/* Address */}
            <div className="space-y-2">
              <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                Street Address
              </label>
              <input
                type="text"
                placeholder="House No, Apartment, Landmark, Sector"
                className={`w-full bg-brand-bg border rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary ${
                  errors.address ? 'border-red-500' : 'border-accent/30'
                }`}
                {...register('address', { required: 'Shipping address is required' })}
              />
              {errors.address && (
                <p className="text-xs text-red-600 font-medium">{errors.address.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* City */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                  City
                </label>
                <input
                  type="text"
                  placeholder="Noida"
                  className={`w-full bg-brand-bg border rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary ${
                    errors.city ? 'border-red-500' : 'border-accent/30'
                  }`}
                  {...register('city', { required: 'City is required' })}
                />
                {errors.city && (
                  <p className="text-xs text-red-600 font-medium">{errors.city.message}</p>
                )}
              </div>

              {/* State */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                  State
                </label>
                <input
                  type="text"
                  placeholder="Uttar Pradesh"
                  className={`w-full bg-brand-bg border rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary ${
                    errors.state ? 'border-red-500' : 'border-accent/30'
                  }`}
                  {...register('state', { required: 'State is required' })}
                />
                {errors.state && (
                  <p className="text-xs text-red-600 font-medium">{errors.state.message}</p>
                )}
              </div>

              {/* Pincode */}
              <div className="space-y-2">
                <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                  Pincode
                </label>
                <input
                  type="text"
                  maxLength={6}
                  placeholder="201301"
                  className={`w-full bg-brand-bg border rounded-xl py-3 px-4 text-brand-text focus:outline-none focus:ring-1 focus:ring-primary ${
                    errors.pincode ? 'border-red-500' : 'border-accent/30'
                  }`}
                  {...register('pincode', {
                    required: 'Pincode is required',
                    pattern: {
                      value: /^[0-9]{6}$/,
                      message: 'Enter a valid 6-digit Pincode'
                    }
                  })}
                />
                {errors.pincode && (
                  <p className="text-xs text-red-600 font-medium">{errors.pincode.message}</p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isPlacing}
              className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all text-sm mt-4 cursor-pointer"
            >
              {isPlacing ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  PLACE ORDER (₹{grandTotal})
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Column: Order Items Summary */}
        <div className="lg:col-span-5 bg-white border border-accent/20 p-6 rounded-3xl shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-primary border-b border-accent/10 pb-4">
            Items in Order
          </h3>

          <div className="space-y-4 max-h-[250px] overflow-y-auto pr-2">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-4 text-sm">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-lg object-cover border border-accent/10"
                />
                <div className="flex-grow">
                  <h4 className="font-bold text-primary text-xs line-clamp-1">{item.name}</h4>
                  <p className="text-xs text-gray-500">Qty: {item.quantity} × ₹{item.price}</p>
                </div>
                <span className="font-bold text-primary">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-accent/15 pt-4 space-y-2 text-xs">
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
                {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
              </span>
            </div>
            <div className="border-t border-accent/15 pt-2 flex justify-between text-sm font-extrabold text-primary">
              <span>Total Price</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>

          <div className="bg-accent/10 border border-accent/20 rounded-2xl p-4 flex gap-3 text-xs text-secondary leading-relaxed">
            <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0" />
            <div>
              <p className="font-bold text-primary">Guest Checkout Active</p>
              <p className="mt-0.5">Your order will process as guest initially. Clicking PLACE ORDER will verify your mobile number via OTP, saving this order directly to your account details.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
