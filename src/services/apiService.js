import axios from 'axios';

// Backend developer will replace this mock base URL with their real API URL later.
const API_BASE_URL = 'https://api.coffeecandy.com';

// Simulated delay helper
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const apiService = {
  // POST /send-otp
  sendOtp: async (phone) => {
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
  },

  // POST /verify-otp
  verifyOtp: async (phone, otp) => {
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
  },

  // POST /orders
  placeOrder: async (orderData) => {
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
  }
};
