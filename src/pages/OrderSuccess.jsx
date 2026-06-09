import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Calendar, Package, ArrowRight, ShoppingCart } from 'lucide-react';
import { useOrders } from '../context/OrderContext';

export default function OrderSuccess() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { orders } = useOrders();
  
  const currentOrder = orders.find(o => o.id === id);

  // Fallback date if order not found in context
  const estDate = currentOrder?.estimatedDelivery || new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="pt-32 pb-24 px-6 flex flex-col items-center justify-center max-w-xl mx-auto text-center min-h-[80vh]">
      {/* Dynamic Checkmark Animation */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', damping: 12, stiffness: 100 }}
        className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center text-primary mb-6"
      >
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: [0.8, 1.1, 1] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
        >
          <CheckCircle className="w-16 h-16 text-primary fill-accent" />
        </motion.div>
      </motion.div>

      {/* Success Headers */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        <span className="text-xs uppercase font-extrabold tracking-widest text-secondary bg-accent/30 px-3.5 py-1 rounded-full">
          Payment Confirmed
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary">
          Order Placed Successfully!
        </h1>
        <p className="text-secondary text-sm max-w-sm mx-auto">
<<<<<<< HEAD
          Thank you for your purchase. We are preparing your fresh box of premium Candies.
=======
          Thank you for your purchase. We are preparing your fresh box of premium Coffee Candies.
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
        </p>
      </motion.div>

      {/* Details Box */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="w-full bg-white border border-accent/20 rounded-3xl p-6 mt-8 space-y-4 text-left shadow-sm"
      >
        <div className="flex justify-between items-center text-sm border-b border-accent/10 pb-3">
          <span className="text-secondary font-semibold flex items-center gap-1.5">
            <Package className="w-4 h-4 text-accent" /> Order ID
          </span>
          <span className="font-mono font-bold text-primary">{id}</span>
        </div>

        <div className="flex justify-between items-start text-sm">
          <span className="text-secondary font-semibold flex items-center gap-1.5 pt-0.5">
            <Calendar className="w-4 h-4 text-accent" /> Est. Delivery
          </span>
          <div className="text-right">
            <span className="font-bold text-primary block">{estDate}</span>
            <span className="text-[10px] text-gray-500 block">Express Delivery Service</span>
          </div>
        </div>
      </motion.div>

      {/* Navigation Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-4 w-full mt-8"
      >
        {/* Track Order */}
        <button
          onClick={() => navigate(`/track-order?id=${id}`)}
          className="flex-1 bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all text-sm cursor-pointer"
        >
          Track Order Progress
          <ArrowRight className="w-4 h-4" />
        </button>

        {/* Home shop */}
        <Link
          to="/"
          className="flex-1 bg-white hover:bg-accent/15 text-primary border border-primary/40 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all text-sm"
        >
          Continue Shopping
        </Link>
      </motion.div>
    </div>
  );
}
