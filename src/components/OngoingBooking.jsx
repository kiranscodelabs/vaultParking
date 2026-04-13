import React, { useState, useEffect } from 'react';
import { Clock, MapPin, QrCode, Trash2, LogOut } from 'lucide-react';
import { motion } from 'framer-motion';

const OngoingBooking = ({ booking, onCancel, onCheckout }) => {
  const startTime = booking.startTime || new Date().getTime();
  const [now, setNow] = useState(new Date().getTime());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date().getTime()), 1000);
    return () => clearInterval(timer);
  }, []);

  const diffInSeconds = Math.floor((now - startTime) / 1000);
  
  const formatTime = (totalSeconds) => {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-surface rounded-[2.5rem] border border-brand/20 p-6 space-y-6 relative overflow-hidden"
    >
      <div className="flex justify-between items-start relative z-10">
        <div className="space-y-1">
          <h3 className="text-xl font-black italic tracking-tighter truncate w-48 uppercase">{booking.mall}</h3>
          <p className="text-[10px] font-bold opacity-40 uppercase flex items-center gap-1 tracking-widest">
            <MapPin size={12} className="text-brand" /> {booking.slot}
          </p>
        </div>
        <button 
          onClick={(e) => { e.stopPropagation(); onCancel(booking.id); }}
          className="p-3 bg-red-500/10 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-bg-main p-4 rounded-3xl border border-white/5 text-center">
          <p className="text-[9px] font-black uppercase opacity-30 mb-1 tracking-widest">Live Duration</p>
          <p className="text-lg font-mono font-black text-brand tabular-nums">{formatTime(diffInSeconds)}</p>
        </div>
        <div className="bg-bg-main p-4 rounded-3xl border border-white/5 text-center">
          <p className="text-[9px] font-black uppercase opacity-30 mb-1 tracking-widest">Current Fare</p>
          <p className="text-lg font-black tracking-tighter">₹{booking.basePrice}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <button 
          onClick={(e) => { e.stopPropagation(); onCheckout(booking.id); }}
          className="flex-1 bg-text-base text-bg-main py-5 rounded-[2rem] font-black flex items-center justify-center gap-3 active:scale-95 transition-all shadow-xl"
        >
          <LogOut size={20} />
          <span className="uppercase text-[10px] tracking-[0.2em]">End Session</span>
        </button>
        <button className="p-5 bg-surface border border-white/10 text-white rounded-[1.5rem] active:scale-95 transition-all">
          <QrCode size={20} />
        </button>
      </div>
    </motion.div>
  );
};

export default OngoingBooking;