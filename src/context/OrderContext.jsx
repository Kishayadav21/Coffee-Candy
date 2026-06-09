import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { useToast } from './ToastContext';

const OrderContext = createContext(null);

export const useOrders = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrders must be used within an OrderProvider');
  return context;
};

const DEFAULT_PRODUCTS = [
  {
    id: 'prod_1',
<<<<<<< HEAD
    name: 'Ritz Coffee Candy Box',
=======
    name: 'Coffee Candy Premium Box',
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
    price: 399,
    mrp: 500,
    rating: 4.95,
    reviewsCount: 412,
<<<<<<< HEAD
    image: '/flagship_candy.png',
    description: 'Experience the authentic, rich taste of premium coffee in a pocket-sized candy. Crafted for coffee lovers, these gourmet sweets are individually wrapped to lock in their bold aroma and delicious flavor, making them the perfect pick-me-up anytime, anywhere.',
    benefits: [
      'Rich Authentic Coffee Flavor',
      'Easy To Carry & Pocket-Friendly',
      'Individually Sealed for Peak Freshness',
      'Perfect Work & Study Companion'
    ],
    ingredients: 'Premium Coffee Extract, Fine Cocoa Butter, Roasted Bean Essence, Cane Sugar, Natural Caramel Color, Lecithin.',
    stock: 120
=======
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=600&auto=format&fit=crop', // High quality mockup representation
    description: 'Experience the perfect blend of dark, rich espresso coffee candy in a premium package. Perfectly pocket-sized and individually wrapped to lock in that fresh-brewed flavor.',
    benefits: [
      'Made from Real Espresso Extract',
      'Low Sugar & Keto Friendly',
      'Individually Sealed for Ultimate Freshness',
      'Instant Energy & Alertness On-The-Go'
    ],
    ingredients: 'Real Coffee Extract, Natural Stevia Sweetener, Plant-Based Creamer, Cocoa Powder, Organic Coffee Oils.',
    stock: 120
  },
  {
    id: 'prod_2',
    name: 'Cappuccino Cream Bites',
    price: 449,
    mrp: 550,
    rating: 4.88,
    reviewsCount: 185,
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    description: 'A creamy, velvety cappuccino center wrapped in a sweet candy shell. Perfectly mimics your favorite cafe milk coffee with notes of vanilla and foam.',
    benefits: [
      'Velvety Milk & Coffee Balance',
      'Naturally Sweetened with Stevia',
      'Gluten-Free & Soy-Free',
      'Perfect Afternoon Sweet Tooth Cure'
    ],
    ingredients: 'Espresso Solids, Milk Solids, Pure Cream, Butter, Maltitol Sweetener, Natural Vanilla Extract.',
    stock: 85
  },
  {
    id: 'prod_3',
    name: 'Espresso Dark Roast Shots',
    price: 499,
    mrp: 600,
    rating: 4.98,
    reviewsCount: 320,
    image: 'https://images.unsplash.com/photo-151097252790b-a63880a49711?q=80&w=600&auto=format&fit=crop',
    description: 'For the hardcore coffee lovers. High-caffeine intensive espresso shots that melt in your mouth, offering instant alertness and raw dark roast intensity.',
    benefits: [
      'High Caffeine (Equivalent to 1 Espresso Shot)',
      'Sugar-Free & Low Calorie',
      'Rich in Natural Coffee Antioxidants',
      'Pre-workout & Midnight Study Essential'
    ],
    ingredients: 'Concentrated Espresso Extract, Natural Caffeine Extract, Raw Cocoa Powder, Stevia Leaf Extract.',
    stock: 54
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  }
];

const DEFAULT_ORDERS = [
  {
    id: 'CC_123456',
    customerName: 'Anuj Kumar',
    phone: '9876543210',
    email: 'anuj@example.com',
    address: '123 Main Street, Sector 62',
    city: 'Noida',
    state: 'Uttar Pradesh',
    pincode: '201301',
    items: [
<<<<<<< HEAD
      { id: 'prod_1', name: 'Premium Candy Box', quantity: 2, price: 399 }
=======
      { id: 'prod_1', name: 'Coffee Candy Premium Box', quantity: 2, price: 399 }
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
    ],
    subtotal: 798,
    tax: 40,
    shipping: 0,
    total: 838,
    status: 'Delivered',
    createdAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'CC_777777',
    customerName: 'Pratyush Raj',
    phone: '9999999999',
    email: 'pratyush@example.com',
    address: '456 Galleria Mall Road',
    city: 'Bangalore',
    state: 'Karnataka',
    pincode: '560001',
    items: [
<<<<<<< HEAD
      { id: 'prod_1', name: 'Premium Candy Box', quantity: 1, price: 399 }
    ],
    subtotal: 399,
    tax: 20,
    shipping: 40,
    total: 459,
=======
      { id: 'prod_2', name: 'Cappuccino Cream Bites', quantity: 1, price: 449 }
    ],
    subtotal: 449,
    tax: 22,
    shipping: 40,
    total: 511,
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
    status: 'Shipped',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  }
];

export const OrderProvider = ({ children }) => {
  const { showToast } = useToast();
  const [orders, setOrders] = useState(() => {
    const stored = localStorage.getItem('cc_orders');
    return stored ? JSON.parse(stored) : DEFAULT_ORDERS;
  });

  const [products, setProducts] = useState(() => {
    const stored = localStorage.getItem('cc_products');
    return stored ? JSON.parse(stored) : DEFAULT_PRODUCTS;
  });

  useEffect(() => {
    localStorage.setItem('cc_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('cc_products', JSON.stringify(products));
  }, [products]);

  const placeOrder = async (orderDetails) => {
    try {
      const response = await apiService.placeOrder(orderDetails);
      if (response.success) {
        const newOrder = {
          ...response.order,
          subtotal: orderDetails.subtotal,
          tax: orderDetails.tax,
          shipping: orderDetails.shipping,
          total: orderDetails.total,
          items: orderDetails.items
        };
        setOrders((prev) => [newOrder, ...prev]);
        
        // Deduct inventory
        setProducts((prevProd) =>
          prevProd.map((prod) => {
            const itemInOrder = orderDetails.items.find((it) => it.id === prod.id);
            if (itemInOrder) {
              return { ...prod, stock: Math.max(0, prod.stock - itemInOrder.quantity) };
            }
            return prod;
          })
        );
        
        return response;
      }
    } catch (error) {
      showToast(error.message || 'Order placement failed', 'error');
      throw error;
    }
  };

  const updateOrderStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    showToast(`Order status updated to "${newStatus}"`, 'success');
  };

  const deleteOrder = (orderId) => {
    setOrders((prev) => prev.filter((order) => order.id !== orderId));
    showToast(`Order deleted`, 'info');
  };

  const addProduct = (product) => {
    const newProd = {
      ...product,
      id: 'prod_' + Math.random().toString(36).substring(2, 9),
      rating: 5.0,
      reviewsCount: 0
    };
    setProducts((prev) => [...prev, newProd]);
    showToast(`${product.name} added to catalog`, 'success');
  };

  const updateProduct = (updatedProduct) => {
    setProducts((prev) =>
      prev.map((prod) => (prod.id === updatedProduct.id ? updatedProduct : prod))
    );
    showToast(`${updatedProduct.name} details updated`, 'success');
  };

  const deleteProduct = (productId) => {
    setProducts((prev) => prev.filter((prod) => prod.id !== productId));
    showToast(`Product deleted from catalog`, 'info');
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        products,
        placeOrder,
        updateOrderStatus,
        deleteOrder,
        addProduct,
        updateProduct,
        deleteProduct
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};
