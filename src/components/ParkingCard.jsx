import React from 'react';
import { Navigation, Clock, Star, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const ParkingCard = ({ space, onBook }) => {
  if (!space) return null;

  const isFull = space.spots === 0;

  return (
    <motion.div
      layout
      whileHover={{ y: -6 }}
      className="bg-surface rounded-[2.5rem] overflow-hidden border border-gray-100/10 shadow-sm hover:shadow-2xl hover:shadow-brand/20 transition-all duration-500 flex flex-col group"
    >
      {/* Visual Section */}
      <div className="h-44 relative overflow-hidden">
        <img
          src={space.image}
          alt={space.name}
          className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
        />
        
        {/* Floating Rating */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-2xl flex items-center gap-1.5 border border-white/10">
          <Star size={12} className="text-brand fill-brand" />
          <span className="text-[10px] font-black text-white">{space.rating}</span>
        </div>

        {/* Availability Status */}
        <div className="absolute bottom-4 left-4 flex gap-2">
          {isFull ? (
             <span className="bg-red-500 text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">Full Capacity</span>
          ) : (
            <span className="bg-brand text-black px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
              {space.spots} Spots Open
            </span>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-5">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="text-xl font-black tracking-tighter group-hover:text-brand transition-colors">
              {space.name}
            </h3>
            <div className="flex items-center gap-3 opacity-40">
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest">
                <Navigation size={12} /> {space.distance}
              </span>
              <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest">
                <Clock size={12} /> 24/7
              </span>
            </div>
          </div>
          
          <div className="text-right">
            <p className="text-[9px] font-black opacity-30 uppercase tracking-widest">Hourly</p>
            <p className="text-lg font-black">{space.price}</p>
          </div>
        </div>

        {/* Booking Action */}
        <button
          onClick={() => !isFull && onBook(space)}
          disabled={isFull}
          className={`w-full group/btn relative overflow-hidden py-4 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all active:scale-95 flex items-center justify-center gap-2 ${
            isFull 
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
              : 'bg-text-base text-bg-main hover:bg-brand hover:text-black shadow-xl shadow-black/10'
          }`}
        >
          <span className="relative z-10">{isFull ? 'Booking Closed' : 'Initiate Secure Booking'}</span>
          {!isFull && <ArrowUpRight size={14} className="relative z-10 transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />}
        </button>
      </div>
    </motion.div>
  );
};

export default ParkingCard;