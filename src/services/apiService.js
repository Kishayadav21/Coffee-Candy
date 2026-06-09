import axios from 'axios';

<<<<<<< HEAD
const API_BASE_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:5000/api'
  : '/api'; // Relative endpoint for deployed server proxies

const getHeaders = () => {
  const token = localStorage.getItem('cc_token');
  return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
};

// Client-side LocalStorage DB helper for fallback order tracking
const localDb = {
  getOrders: () => {
    const stored = localStorage.getItem('cc_orders');
    return stored ? JSON.parse(stored) : [];
  },
  saveOrder: (order) => {
    const orders = localDb.getOrders();
    // Prevent duplicates in fallback list
    if (!orders.some(o => o.id === order.id)) {
      localStorage.setItem('cc_orders', JSON.stringify([order, ...orders]));
    }
  }
};
=======
// Backend developer will replace this mock base URL with their real API URL later.
const API_BASE_URL = 'https://api.coffeecandy.com';

// Simulated delay helper
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4

export const apiService = {
  // POST /send-otp
  sendOtp: async (phone) => {
<<<<<<< HEAD
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/send-otp`, { phone });
      return response.data;
    } catch (err) {
      // Fallback if network or server is down
      if (err.code === 'ERR_NETWORK' || !err.response) {
        console.warn('Backend server unreachable. Falling back to Local Mock Mode.');
        return { success: true, message: `OTP sent successfully (Mock Mode) to +91 ${phone}` };
      }
      throw new Error(err.response?.data?.message || 'Failed to send OTP. Please check your number.');
    }
=======
    console.log(`[API POST] ${API_BASE_URL}/send-otp with payload:`, { phone });
    await delay(1200); // Simulate network latency
    
    // Validate phone number format (basic check)
    if (!phone || phone.length < 10) {
      throw new Error('Please enter a valid 10-digit mobile number.');
    }
    
    return {
      success: true,
      message: 'OTP sent successfully to ' + phone + '. (Use code 123456 to log in)',
      mockOtp: '123456'
    };
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  },

  // POST /verify-otp
  verifyOtp: async (phone, otp) => {
<<<<<<< HEAD
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/verify-otp`, { phone, otp });
      return response.data;
    } catch (err) {
      // Fallback if network or server is down
      if (err.code === 'ERR_NETWORK' || !err.response) {
        console.warn('Backend server unreachable. Verifying OTP in Local Mock Mode.');
        
        // Allow mock admin login or user login
        const isAdmin = phone === '9999999999';
        const user = {
          id: isAdmin ? 'usr_admin' : 'usr_' + Math.random().toString(36).substring(2, 9),
          phone,
          name: isAdmin ? 'Admin User' : 'Sakshi Sharma',
          role: isAdmin ? 'admin' : 'user'
        };
        
        return {
          success: true,
          token: 'mock-jwt-token-xyz',
          user
        };
      }
      throw new Error(err.response?.data?.message || 'Invalid OTP code. Please try again.');
    }
=======
    console.log(`[API POST] ${API_BASE_URL}/verify-otp with payload:`, { phone, otp });
    await delay(1000); // Simulate network latency
    
    if (otp !== '123456') {
      throw new Error('Invalid OTP. Please enter 123456.');
    }

    return {
      success: true,
      token: 'mock-jwt-token-xyz-987654321',
      user: {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        phone: phone,
        role: phone === '9999999999' ? 'admin' : 'user' // Phone number 9999999999 acts as admin for testing!
      }
    };
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  },

  // POST /orders
  placeOrder: async (orderData) => {
<<<<<<< HEAD
    try {
      const response = await axios.post(`${API_BASE_URL}/orders`, orderData, getHeaders());
      return response.data;
    } catch (err) {
      // Fallback if network or server is down
      if (err.code === 'ERR_NETWORK' || !err.response) {
        console.warn('Backend server unreachable. Placing order in Local Mock Mode.');
        
        const newOrderId = 'CC_' + Math.floor(100000 + Math.random() * 900000);
        const order = {
          ...orderData,
          id: newOrderId,
          status: 'Shipped',
          createdAt: new Date().toISOString()
        };
        
        // Save locally so tracking and admin panel can resolve it
        localDb.saveOrder(order);
        
        return {
          success: true,
          message: 'Order placed successfully (Local Mode)',
          order
        };
      }
      throw new Error(err.response?.data?.message || 'Order placement failed. Try again.');
    }
  },

  // GET /orders/track/:orderId
  trackOrder: async (orderId) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/orders/track/${orderId}`, getHeaders());
      return response.data;
    } catch (err) {
      // Fallback if network or server is down
      if (err.code === 'ERR_NETWORK' || !err.response) {
        console.warn('Backend server unreachable. Tracking order in Local Mock Mode.');
        
        // Check local storage orders first
        const orders = localDb.getOrders();
        const found = orders.find(o => o.id === orderId);
        if (found) {
          return { success: true, order: found };
        }
        
        // Check default order IDs or return mock tracking info
        if (orderId === 'CC_123456' || orderId === 'CC_777777') {
          return {
            success: true,
            order: {
              id: orderId,
              customerName: orderId === 'CC_123456' ? 'Anuj Kumar' : 'Pratyush Raj',
              phone: orderId === 'CC_123456' ? '9876543210' : '9999999999',
              address: orderId === 'CC_123456' ? '123 Main Street, Sector 62' : '456 Galleria Mall Road',
              city: orderId === 'CC_123456' ? 'Noida' : 'Bangalore',
              state: orderId === 'CC_123456' ? 'Uttar Pradesh' : 'Karnataka',
              pincode: orderId === 'CC_123456' ? '201301' : '560001',
              items: [{ id: 'prod_1', name: 'Ritz Coffee Candy Box', quantity: orderId === 'CC_123456' ? 2 : 1, price: 399 }],
              subtotal: orderId === 'CC_123456' ? 798 : 399,
              tax: orderId === 'CC_123456' ? 40 : 20,
              shipping: 0,
              total: orderId === 'CC_123456' ? 838 : 459,
              status: orderId === 'CC_123456' ? 'Delivered' : 'Shipped',
              createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
            }
          };
        }
        
        throw new Error('Order tracking ID not found.');
      }
      throw new Error(err.response?.data?.message || 'Order tracking details not found.');
    }
=======
    console.log(`[API POST] ${API_BASE_URL}/orders with payload:`, orderData);
    await delay(1500); // Simulate order processing delay
    
    const orderId = 'CC_' + Math.floor(100000 + Math.random() * 900000);
    return {
      success: true,
      orderId,
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      order: {
        id: orderId,
        ...orderData,
        status: 'Order Placed',
        createdAt: new Date().toISOString()
      }
    };
  },

  // GET /orders/track/:orderId
  trackOrder: async (orderId, localOrdersList = []) => {
    console.log(`[API GET] ${API_BASE_URL}/orders/track/${orderId}`);
    await delay(800);

    // First search in user's browser orders (created dynamically during testing)
    const foundLocal = localOrdersList.find(o => o.id === orderId);
    if (foundLocal) {
      return {
        success: true,
        order: foundLocal
      };
    }

    // Default mock data if searching for a generic order id
    const mockOrderIds = ['CC_123456', 'CC_777777', 'CC_888888'];
    if (mockOrderIds.includes(orderId) || orderId === 'DEMO123') {
      return {
        success: true,
        order: {
          id: orderId,
          status: orderId === 'CC_123456' ? 'Delivered' : orderId === 'CC_777777' ? 'Shipped' : 'Order Placed',
          createdAt: new Date().toISOString(),
          customerName: 'Anuj Kumar',
          items: [{ name: 'Premium Coffee Candy Box', quantity: 2, price: 399 }],
          total: 848, // 399*2 + taxes/delivery
          address: '123 Main Street, Sector 62',
          city: 'Noida',
          state: 'Uttar Pradesh',
          pincode: '201301',
          phone: '9876543210',
          email: 'anuj@example.com'
        }
      };
    }

    throw new Error('Order not found. Check the ID and try again (Try DEMO123 or place a new order).');
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
  }
};
