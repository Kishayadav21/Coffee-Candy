import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { X, Phone, Lock, ArrowRight, Loader2 } from 'lucide-react';

export default function AuthModal() {
  const { isAuthModalOpen, closeAuthModal, requestOtp, verifyOtp, isLoading } = useAuth();
  const [step, setStep] = useState(1); // 1 = Phone Input, 2 = OTP Input
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  if (!isAuthModalOpen) return null;

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError('');
    
    if (phone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    try {
      await requestOtp(phone);
      setStep(2);
    } catch (err) {
      setError(err.message || 'Failed to send OTP. Try again.');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setError('');

    if (otp.length !== 6) {
      setError('Please enter a 6-digit OTP code.');
      return;
    }

    try {
      await verifyOtp(phone, otp);
      setPhone('');
      setOtp('');
      setStep(1);
    } catch (err) {
      setError(err.message || 'Invalid OTP. Please check the code.');
    }
  };

  const resetModal = () => {
    setPhone('');
    setOtp('');
    setStep(1);
    setError('');
    closeAuthModal();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetModal}
          className="absolute inset-0 bg-primary/60 backdrop-blur-sm"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 250 }}
          className="relative w-full max-w-md bg-brand-bg rounded-3xl overflow-hidden shadow-2xl border border-accent/20 text-brand-text p-8"
        >
          {/* Close Button */}
          <button
            onClick={resetModal}
            className="absolute top-6 right-6 p-2 rounded-full hover:bg-primary/10 transition-colors text-primary"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Modal Header */}
          <div className="text-center mb-8 mt-2">
            <h2 className="font-serif text-3xl font-bold text-primary mb-2">Welcome Back</h2>
            <p className="text-secondary text-sm">
              {step === 1 
                ? 'Enter your mobile number to receive a one-time password (OTP)'
                : `We've sent a 6-digit OTP to your number +91 ${phone}`}
            </p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-red-950/10 border border-red-900/30 rounded-xl text-red-700 text-sm text-center font-medium"
            >
              {error}
            </motion.div>
          )}

          {/* Steps Animations */}
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.form
                key="step1"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                onSubmit={handleSendOtp}
                className="space-y-6"
              >
                <div>
                  <label className="block text-xs uppercase tracking-wider text-secondary font-semibold mb-2 ml-1">
                    Mobile Number
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary font-medium">
                      +91
                    </span>
                    <input
                      type="tel"
                      maxLength={10}
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="98765 43210"
                      className="w-full bg-white border border-accent/30 rounded-2xl py-4 pl-14 pr-4 text-brand-text focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-semibold placeholder:text-gray-400"
                      disabled={isLoading}
                      required
                    />
                    <Phone className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all hover:shadow-secondary/20"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Send OTP
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.form>
            ) : (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleVerifyOtp}
                className="space-y-6"
              >
                <div>
                  <div className="flex justify-between items-center mb-2 ml-1">
                    <label className="block text-xs uppercase tracking-wider text-secondary font-semibold">
                      Enter OTP Code
                    </label>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs text-primary hover:underline font-semibold"
                    >
                      Change Number
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      maxLength={6}
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                      placeholder="123456"
                      className="w-full bg-white border border-accent/30 rounded-2xl py-4 px-4 text-center text-brand-text tracking-widest text-xl focus:outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all font-bold placeholder:text-gray-300"
                      disabled={isLoading}
                      required
                    />
                    <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
                  </div>
                  <p className="text-xs text-gray-500 mt-2 text-center">
<<<<<<< HEAD
                    {phone === '9999999999' ? (
                      <>Enter <code className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono font-bold">000000</code> to proceed (Admin Password)</>
                    ) : phone === '8888888888' || phone === '7777777777' ? (
                      <>Demo account: enter any 6-digit OTP to proceed</>
                    ) : (
                      <>Enter <code className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono font-bold">123456</code> to proceed</>
                    )}
=======
                    Enter <code className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-mono font-bold">123456</code> to proceed
>>>>>>> f8491af964fb442eb28621c5abe9cd1992c023c4
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary hover:bg-secondary text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all hover:shadow-secondary/20"
                >
                  {isLoading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      Verify & Log In
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
