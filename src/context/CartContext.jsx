import React, { createContext, useContext, useState, useEffect } from 'react';
import { useToast } from './ToastContext';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

export const CartProvider = ({ children }) => {
  const { showToast } = useToast();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem('cc_cart');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('cc_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product, quantity = 1) => {
    let isExisting = false;
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.id === product.id);
      if (existing) {
        isExisting = true;
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevItems, { ...product, quantity }];
    });

    if (isExisting) {
      showToast(`Updated quantity of ${product.name} in cart.`, 'success');
    } else {
      showToast(`${product.name} added to cart.`, 'success');
    }
  };

  const updateQuantity = (id, quantity) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const removeFromCart = (id) => {
    // Find the item to name it in the toast, outside the updater callback
    const itemToRemove = cartItems.find((i) => i.id === id);
    
    setCartItems((prevItems) => {
      return prevItems.filter((i) => i.id !== id);
    });

    if (itemToRemove) {
      showToast(`${itemToRemove.name} removed from cart.`, 'info');
    }
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cc_cart');
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  
  // Free delivery above ₹499
  const shippingFee = cartTotal > 499 || cartTotal === 0 ? 0 : 40;
  // 5% Goods and Services Tax (GST)
  const taxAmount = Math.round(cartTotal * 0.05);
  const grandTotal = cartTotal + shippingFee + taxAmount;

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
        cartCount,
        shippingFee,
        taxAmount,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
