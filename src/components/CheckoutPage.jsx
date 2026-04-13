import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, CreditCard, ShieldCheck, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CheckoutPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const space = state?.space;
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!space) return navigate('/dashboard');

  const handlePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const newBooking = {
        id: `BK-${Math.floor(Math.random() * 9000) + 1000}`,
        mall: space.name,
        slot: "A-Level 2 (Auto-assigned)",
        startTime: new Date().getTime(),
        basePrice: parseFloat(space.price.replace('₹', '')),
        status: 'ongoing' // Crucial for filtering
      };

      const existing = JSON.parse(localStorage.getItem('user-bookings') || '[]');
      localStorage.setItem('user-bookings', JSON.stringify([newBooking, ...existing]));

      setIsProcessing(false);
      setIsSuccess(true);

      setTimeout(() => {
        navigate('/bookings'); 
      }, 2000);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-base p-6 font-sans">
      <header className="flex items-center gap-4 mb-8">
        {!isSuccess && (
          <button onClick={() => navigate(-1)} className="p-2 bg-surface rounded-xl border border-white/5">
            <ChevronLeft size={20} />
          </button>
        )}
        <h1 className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Secure Checkout</h1>
      </header>

      <div className="max-w-md mx-auto relative">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div key="checkout-form" exit={{ opacity: 0, scale: 0.95 }} className="space-y-6">
              <div className="bg-surface p-6 rounded-[2.5rem] border border-white/5 space-y-4 shadow-2xl">
                <div className="flex justify-between items-end">
                  <div className="space-y-1">
                    <p className="text-[9px] font-black uppercase opacity-30 tracking-widest">Selected Spot</p>
                    <h2 className="text-xl font-black italic">{space.name}</h2>
                  </div>
                  <p className="text-xl font-black text-brand">{space.price}</p>
                </div>
                <hr className="border-white/5" />
                <div className="space-y-3">
                  <div className="flex justify-between text-[10px] font-bold opacity-50 uppercase">
                    <span>Base Fare (2 Hours)</span>
                    <span>{space.price}</span>
                  </div>
                  <div className="flex justify-between text-[10px] font-bold opacity-50 uppercase">
                    <span>Taxes & Fees</span>
                    <span className="text-green-500">Included</span>
                  </div>
                </div>
              </div>

              <div className="bg-brand/10 p-5 rounded-3xl border border-brand/20 flex gap-4 items-center">
                <ShieldCheck className="text-brand shrink-0" size={24} />
                <p className="text-[10px] font-bold leading-relaxed uppercase opacity-80">
                  Fare will increase after 2 hours. Exit pass will be generated upon confirmation.
                </p>
              </div>

              <button 
                onClick={handlePayment}
                disabled={isProcessing}
                className={`w-full py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-[10px] shadow-xl transition-all flex items-center justify-center gap-3 ${
                  isProcessing ? 'bg-gray-800 text-gray-500' : 'bg-brand text-black active:scale-95 shadow-brand/20'
                }`}
              >
                {isProcessing ? <span className="animate-pulse tracking-widest">Processing...</span> : <><CreditCard size={18} /> Confirm & Pay {space.price}</>}
              </button>
            </motion.div>
          ) : (
            <motion.div key="success-message" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-surface p-12 rounded-[3rem] border border-brand/30 text-center space-y-6 shadow-2xl">
              <div className="w-20 h-20 bg-brand rounded-full flex items-center justify-center mx-auto shadow-lg shadow-brand/20">
                <CheckCircle size={40} className="text-black" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-black italic uppercase tracking-tighter leading-none">Access Granted</h2>
                <p className="text-[10px] font-bold uppercase opacity-40 tracking-widest leading-relaxed">
                  Heading to control center...
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default CheckoutPage;