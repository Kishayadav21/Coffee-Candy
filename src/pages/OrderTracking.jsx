import React, { useState, useEffect } from 'react';
<<<<<<< HEAD
import { useSearchParams } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { apiService } from '../services/apiService';
import { Search, Loader2, Package, MapPin, Calendar, ShoppingBag } from 'lucide-react';
=======
import { useSearchParams, Link } from 'react-router-dom';
import { useOrders } from '../context/OrderContext';
import { apiService } from '../services/apiService';
import { Search, Loader2, Package, MapPin, Calendar, Clock, ShoppingBag, ArrowRight } from 'lucide-react';
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
import { useToast } from '../context/ToastContext';

export default function OrderTracking() {
  const { showToast } = useToast();
  const { orders } = useOrders();
  const [searchParams, setSearchParams] = useSearchParams();
  const [orderIdInput, setOrderIdInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const stages = [
    { label: 'Order Placed', desc: 'We have received your order request' },
    { label: 'Packed', desc: 'Items checked, wrapped, and sealed in catalog' },
<<<<<<< HEAD
    { label: 'Shipped', desc: 'Dispatched from our confectionery facility' },
    { label: 'Out For Delivery', desc: 'Courier partner is carrying to your door' },
    { label: 'Delivered', desc: 'Sweet premium candy delivered safely' }
  ];

=======
    { label: 'Shipped', desc: 'Dispatched from our roasting facility' },
    { label: 'Out For Delivery', desc: 'Courier partner is carrying to your door' },
    { label: 'Delivered', desc: 'Sweet coffee candy delivered safely' }
  ];

  // Auto-search if Order ID is in URL params
  useEffect(() => {
    const queryId = searchParams.get('id');
    if (queryId) {
      setOrderIdInput(queryId);
      triggerTrack(queryId);
    }
  }, [searchParams]);

>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  const triggerTrack = async (idToQuery) => {
    if (!idToQuery) return;
    setIsSearching(true);
    setErrorMsg('');
    setSearchedOrder(null);
    try {
      // Passes local orders list to search matches placed by the current browser session
      const result = await apiService.trackOrder(idToQuery, orders);
      if (result.success) {
        setSearchedOrder(result.order);
      }
    } catch (err) {
      setErrorMsg(err.message || 'Order ID not found. Check and try again.');
      showToast(err.message || 'Tracking search failed', 'error');
    } finally {
      setIsSearching(false);
    }
  };

<<<<<<< HEAD
  // Auto-search if Order ID is in URL params
  useEffect(() => {
    const queryId = searchParams.get('id');
    if (queryId) {
      setOrderIdInput(queryId || '');
      triggerTrack(queryId);
    }
  }, [searchParams]);

=======
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!orderIdInput.trim()) {
      showToast('Please enter an Order ID first.', 'info');
      return;
    }
    setSearchParams({ id: orderIdInput.trim() });
    triggerTrack(orderIdInput.trim());
  };

  // Find active step index based on order status string
  const getActiveStepIndex = (status) => {
    return stages.findIndex((s) => s.label.toLowerCase() === status?.toLowerCase());
  };

  const activeIndex = getActiveStepIndex(searchedOrder?.status);

  return (
    <div className="pt-28 pb-20 px-6 max-w-4xl mx-auto text-left min-h-[85vh] space-y-12">
      {/* Page Title */}
      <div className="text-center space-y-3">
        <span className="text-xs uppercase font-extrabold tracking-widest text-secondary bg-accent/30 px-3.5 py-1 rounded-full">
          Live Tracking
        </span>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-primary">Track Your Order</h1>
        <p className="text-secondary text-sm max-w-xs mx-auto">
<<<<<<< HEAD
          Enter your unique Candy Order ID below to view delivery milestones.
=======
          Enter your unique Coffee Candy Order ID below to view delivery milestones.
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
        </p>
      </div>

      {/* Search Bar Form */}
      <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex gap-3">
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="e.g. CC_123456 or DEMO123"
            value={orderIdInput}
            onChange={(e) => setOrderIdInput(e.target.value)}
            className="w-full bg-white border border-accent/30 rounded-2xl py-4 pl-12 pr-4 text-brand-text focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-bold placeholder:text-gray-400 shadow-sm font-mono uppercase"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
        </div>
        <button
          type="submit"
          disabled={isSearching}
          className="bg-primary hover:bg-secondary text-white px-8 py-4 rounded-2xl font-bold transition-all shadow-md flex items-center justify-center gap-2 text-sm flex-shrink-0 cursor-pointer"
        >
          {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Track'}
        </button>
      </form>

      {/* Error state */}
      {errorMsg && (
        <div className="bg-red-950/10 border border-red-900/20 p-4 rounded-2xl text-red-700 text-sm text-center font-medium max-w-xl mx-auto">
          {errorMsg}
          <p className="text-[10px] text-gray-500 mt-1.5 font-bold">
            Try searching for demo IDs: <code className="bg-red-950/5 text-primary px-1 rounded font-mono">CC_123456</code> (Delivered) or <code className="bg-red-950/5 text-primary px-1 rounded font-mono">CC_777777</code> (Shipped)
          </p>
        </div>
      )}

      {/* Dynamic Results Card */}
      {searchedOrder && (
        <div className="bg-white border border-accent/20 rounded-3xl p-8 shadow-sm space-y-8 max-w-3xl mx-auto">
          {/* Header Summary */}
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 border-b border-accent/10 pb-6">
            <div>
              <span className="text-[10px] text-accent font-extrabold uppercase bg-accent/10 border border-accent/20 px-2 py-0.5 rounded font-mono">
                Order Verified
              </span>
              <h3 className="font-serif text-2xl font-bold text-primary mt-2">
                Order {searchedOrder.id}
              </h3>
            </div>
            
            <div className="flex gap-6 text-xs text-secondary font-semibold">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-accent" />
                <div>
                  <span className="block text-gray-400 text-[10px] uppercase font-bold">Destination</span>
                  <span>{searchedOrder.city}, {searchedOrder.state}</span>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-accent" />
                <div>
                  <span className="block text-gray-400 text-[10px] uppercase font-bold">Courier Mode</span>
                  <span>Express Roadway</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stepper Timeline UI */}
          <div className="relative pl-8 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-[3px] before:bg-accent/20">
            {stages.map((stage, idx) => {
              const isCompleted = idx < activeIndex;
              const isActive = idx === activeIndex;
<<<<<<< HEAD
=======
              const isFuture = idx > activeIndex;
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4

              return (
                <div key={idx} className="relative flex gap-6 text-left">
                  {/* Step Dot */}
                  <span
                    className={`absolute -left-[33px] top-1.5 w-6 h-6 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all ${
                      isCompleted
                        ? 'bg-primary border-primary text-white scale-110 shadow'
                        : isActive
                          ? 'bg-accent border-secondary text-primary scale-110 animate-pulse font-extrabold shadow-md'
                          : 'bg-white border-accent/30 text-gray-400'
                    }`}
                  >
                    {isCompleted ? '✓' : idx + 1}
                  </span>

                  {/* Stage Text */}
                  <div className="space-y-1">
                    <h4
                      className={`text-sm font-bold transition-colors ${
                        isActive 
                          ? 'text-primary text-base font-extrabold' 
                          : isCompleted 
                            ? 'text-primary' 
                            : 'text-gray-400'
                      }`}
                    >
                      {stage.label}
                    </h4>
                    <p
                      className={`text-xs ${
                        isActive 
                          ? 'text-secondary font-medium' 
                          : 'text-gray-500'
                      }`}
                    >
                      {stage.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Details Accordion summary (items, prices) */}
          <div className="border-t border-accent/15 pt-6 space-y-4">
            <h4 className="font-serif text-lg font-bold text-primary flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-accent" /> Package Summary
            </h4>
            <div className="bg-brand-bg/50 border border-accent/10 rounded-2xl p-4 space-y-3">
              {searchedOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs text-secondary font-medium">
                  <span>{item.name} <code className="bg-accent/20 text-primary px-1 py-0.5 rounded font-mono font-bold">x{item.quantity}</code></span>
                  <span className="font-bold text-primary">₹{item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t border-accent/10 pt-2 flex justify-between text-sm font-bold text-primary">
                <span>Total Package Cost</span>
                <span>₹{searchedOrder.total}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
