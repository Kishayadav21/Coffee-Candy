import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext';
import { Search, Trash2, ArrowUpRight, CheckCircle, Package } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function AdminOrders() {
  const { orders, updateOrderStatus, deleteOrder } = useOrders();
  const { showToast } = useToast();
  const [filterId, setFilterId] = useState('');

  const stages = ['Order Placed', 'Packed', 'Shipped', 'Out For Delivery', 'Delivered'];

  // Handle status update
  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  // Filter orders matching search
  const filteredOrders = orders.filter((order) =>
    order.id.toLowerCase().includes(filterId.toLowerCase()) ||
    order.customerName.toLowerCase().includes(filterId.toLowerCase())
  );

  return (
    <div className="space-y-8 text-left">
      {/* Top bar search */}
      <div className="bg-white p-6 rounded-3xl border border-accent/15 shadow-sm flex flex-col sm:flex-row gap-4 justify-between items-center">
        <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
          <Package className="w-5 h-5 text-accent" /> Customer Orders List ({filteredOrders.length})
        </h3>
        
        <div className="relative w-full sm:max-w-xs">
          <input
            type="text"
            placeholder="Search Order ID or Name..."
            value={filterId}
            onChange={(e) => setFilterId(e.target.value)}
            className="w-full bg-brand-bg border border-accent/30 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary placeholder:text-gray-400"
          />
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary w-4 h-4" />
        </div>
      </div>

      {/* Orders Table Container */}
      <div className="bg-white border border-accent/15 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-accent/10 bg-brand-bg/40 text-gray-500 font-bold uppercase tracking-wider">
                <th className="py-4 px-6">ID / Date</th>
                <th className="py-4 px-6">Customer Details</th>
                <th className="py-4 px-6">Package Items</th>
                <th className="py-4 px-6">Total Price</th>
                <th className="py-4 px-6">Fulfillment Timeline</th>
                <th className="py-4 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-accent/10 font-medium text-secondary">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-brand-bg/20">
                  {/* ID / Date */}
                  <td className="py-5 px-6 space-y-1">
                    <span className="font-mono font-bold text-primary text-sm block">
                      {order.id}
                    </span>
                    <span className="text-[10px] text-gray-400 font-semibold block">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}
                    </span>
                  </td>

                  {/* Customer Info */}
                  <td className="py-5 px-6 space-y-0.5">
                    <span className="font-bold text-primary text-xs block">
                      {order.customerName}
                    </span>
                    <span className="text-[10px] block">{order.phone}</span>
                    <span className="text-[10px] text-gray-400 block line-clamp-1">
                      {order.address}, {order.city}
                    </span>
                  </td>

                  {/* Package Items */}
                  <td className="py-5 px-6 space-y-1 max-w-[200px]">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center text-[10px] gap-2">
                        <span className="line-clamp-1 font-semibold">{item.name}</span>
                        <span className="font-bold text-primary flex-shrink-0">x{item.quantity}</span>
                      </div>
                    ))}
                  </td>

                  {/* Total Price */}
                  <td className="py-5 px-6">
                    <span className="font-bold text-primary text-sm block">
                      ₹{order.total}
                    </span>
                    <span className="text-[9px] text-gray-400 block italic">
                      Tax/Delivery Included
                    </span>
                  </td>

                  {/* Timeline dropdown status modifier */}
                  <td className="py-5 px-6">
                    <div className="relative">
                      <select
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`w-full max-w-[150px] font-bold text-[10px] border rounded-lg py-2 px-2.5 focus:outline-none transition-all ${
                          order.status === 'Delivered'
                            ? 'bg-green-50 border-green-300 text-green-700'
                            : order.status === 'Shipped' || order.status === 'Out For Delivery'
                              ? 'bg-blue-50 border-blue-300 text-blue-700'
                              : 'bg-orange-50 border-orange-300 text-orange-700'
                        }`}
                      >
                        {stages.map((stage) => (
                          <option key={stage} value={stage}>
                            {stage}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>

                  {/* Action delete buttons */}
                  <td className="py-5 px-6 text-center">
                    <button
                      onClick={() => {
                        if (confirm(`Are you sure you want to cancel order ${order.id}?`)) {
                          deleteOrder(order.id);
                        }
                      }}
                      className="text-gray-400 hover:text-red-600 p-2 rounded-full hover:bg-red-50 transition-colors"
                      title="Cancel Order"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-400 font-bold">
                    No orders match your filter criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
