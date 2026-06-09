import React, { createContext, useContext, useState, useEffect } from 'react';
import { apiService } from '../services/apiService';
import { useToast } from './ToastContext';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};

export const AuthProvider = ({ children }) => {
  const { showToast } = useToast();
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('cc_token') || null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authResolve, setAuthResolve] = useState(null); // Resolve promise after login completes (for checkout flow!)
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (token) {
      // Simulate retrieving user info from token
      const storedUser = localStorage.getItem('cc_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        // Fallback mock
<<<<<<< HEAD
        setUser({ phone: '9876543210', name: 'Pratyush Kumar', id: 'usr_default', role: 'user' });
=======
        setUser({ phone: '9876543210', id: 'usr_default', role: 'user' });
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
      }
    }
  }, [token]);

  const openAuthModal = (resolveFn = null) => {
    setIsAuthModalOpen(true);
    if (resolveFn && typeof resolveFn === 'function') {
      setAuthResolve(() => resolveFn);
    } else {
      setAuthResolve(null);
    }
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setAuthResolve(null);
  };

  const requestOtp = async (phone) => {
    setIsLoading(true);
    try {
      const res = await apiService.sendOtp(phone);
      showToast(res.message, 'success');
      return res;
    } catch (error) {
      showToast(error.message || 'Failed to send OTP', 'error');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (phone, otp) => {
    setIsLoading(true);
    try {
      const res = await apiService.verifyOtp(phone, otp);
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem('cc_token', res.token);
      localStorage.setItem('cc_user', JSON.stringify(res.user));
      showToast(`Welcome! Successfully logged in.`, 'success');
      
      closeAuthModal();
      
      if (authResolve) {
        authResolve(true); // Resolve the checkout flow waiter!
      }
      return res;
    } catch (error) {
      showToast(error.message || 'OTP verification failed', 'error');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('cc_token');
    localStorage.removeItem('cc_user');
    showToast('Logged out successfully.', 'info');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthModalOpen,
        isLoading,
        openAuthModal,
        closeAuthModal,
        requestOtp,
        verifyOtp,
        logout,
        isAuthenticated: !!token
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
