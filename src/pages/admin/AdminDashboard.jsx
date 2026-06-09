import React from 'react';
import { useOrders } from '../../context/OrderContext';
<<<<<<< HEAD
import { IndianRupee, ShoppingBag, Truck, BarChart3, Clock, AlertTriangle } from 'lucide-react';
=======
import { DollarSign, ShoppingBag, Truck, BarChart3, Clock, AlertTriangle } from 'lucide-react';
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const { orders, products } = useOrders();

  // Compute metrics
  const totalRevenue = orders.reduce((acc, order) => acc + order.total, 0);
  const totalOrdersCount = orders.length;
  const averageTicket = totalOrdersCount > 0 ? Math.round(totalRevenue / totalOrdersCount) : 0;
  
  // Active deliveries (everything except Delivered)
  const activeDeliveries = orders.filter(
    (order) => order.status !== 'Delivered'
  ).length;

  // Low stock products alert (stock <= 60)
  const lowStockProducts = products.filter((prod) => prod.stock <= 60);

  return (
    <div className="space-y-8 text-left">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Metric 1 */}
        <div className="bg-white p-6 rounded-2xl border border-accent/15 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-green-50 text-green-700 flex items-center justify-center">
<<<<<<< HEAD
            <IndianRupee className="w-6 h-6" />
=======
            <DollarSign className="w-6 h-6" />
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block uppercase tracking-wider">Total Sales</span>
            <span className="text-2xl font-bold text-primary">₹{totalRevenue}</span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-6 rounded-2xl border border-accent/15 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
            <ShoppingBag className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block uppercase tracking-wider">Total Orders</span>
            <span className="text-2xl font-bold text-primary">{totalOrdersCount}</span>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-6 rounded-2xl border border-accent/15 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center">
            <Truck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block uppercase tracking-wider">Active Shipping</span>
            <span className="text-2xl font-bold text-primary">{activeDeliveries}</span>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-6 rounded-2xl border border-accent/15 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center">
            <BarChart3 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-gray-500 font-bold block uppercase tracking-wider">Average Ticket</span>
            <span className="text-2xl font-bold text-primary">₹{averageTicket}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Orders List */}
        <div className="lg:col-span-8 bg-white border border-accent/15 rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
              <Clock className="w-5 h-5 text-accent" /> Recent Placed Orders
            </h3>
            <Link
              to="/admin/orders"
              className="text-xs text-accent hover:underline font-bold"
            >
              Manage All &rarr;
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-accent/10 text-gray-400 font-bold uppercase tracking-wider">
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Fulfillment Status</th>
                  <th className="py-3 px-4 text-right">Total Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-accent/10 font-medium">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-brand-bg/30">
                    <td className="py-4 px-4 font-mono font-bold text-primary">{order.id}</td>
                    <td className="py-4 px-4">{order.customerName}</td>
                    <td className="py-4 px-4 text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          order.status === 'Delivered'
                            ? 'bg-green-50 text-green-700'
                            : order.status === 'Shipped' || order.status === 'Out For Delivery'
                              ? 'bg-blue-50 text-blue-700'
                              : 'bg-orange-50 text-orange-700'
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right font-bold text-primary">₹{order.total}</td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-gray-400 font-bold">
                      No orders placed yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Low Inventory Status */}
        <div className="lg:col-span-4 bg-white border border-accent/15 rounded-3xl p-6 shadow-sm space-y-6">
          <h3 className="font-serif text-xl font-bold text-primary flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-accent" /> Stock Warning
          </h3>
          
          <div className="space-y-4">
            {lowStockProducts.map((prod) => (
              <div key={prod.id} className="flex justify-between items-center border-b border-accent/10 pb-3 last:border-0 last:pb-0">
                <div>
                  <h4 className="font-semibold text-primary text-sm line-clamp-1">{prod.name}</h4>
                  <span className="text-xs text-gray-500">Price: ₹{prod.price}</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-extrabold ${
                  prod.stock < 30 ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {prod.stock} Left
                </span>
              </div>
            ))}
            {lowStockProducts.length === 0 && (
              <p className="text-xs text-green-700 font-bold text-center py-6 bg-green-50 rounded-2xl">
                All candies inventory counts are healthy!
              </p>
            )}
          </div>

          <Link
            to="/admin/products"
            className="block w-full text-center bg-primary hover:bg-secondary text-white py-3.5 rounded-xl text-xs font-bold transition-all shadow-md mt-4"
          >
            Manage Inventory
          </Link>
        </div>
      </div>
    </div>
  );
}
