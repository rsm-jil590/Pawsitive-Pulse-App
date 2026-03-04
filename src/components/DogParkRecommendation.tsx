import React from 'react';
import { MapPin, Star, Users, Trees } from 'lucide-react';
import { motion } from 'motion/react';

export const DogParkRecommendation: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end px-1">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Recommended Dog Park</h3>
        <button className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">View Map</button>
      </div>
      
      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="glass-card overflow-hidden group cursor-pointer"
      >
        <div className="h-32 relative">
          <img 
            src="https://picsum.photos/seed/dogpark/400/200" 
            alt="Dog Park" 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-white/80 to-transparent" />
          <div className="absolute bottom-3 left-4">
            <h4 className="text-lg font-bold font-display text-zinc-900">Central Bark Park</h4>
            <div className="flex items-center gap-2 text-[10px] text-zinc-500">
              <MapPin size={10} />
              <span>2.4 miles away</span>
            </div>
          </div>
          <div className="absolute top-3 right-4 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1">
            <Star size={10} fill="currentColor" />
            4.8
          </div>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-zinc-400">
            <div className="flex items-center gap-1.5">
              <Users size={12} className="text-emerald-500" />
              <span>12 Dogs Present</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Trees size={12} className="text-emerald-500" />
              <span>Off-Leash Area</span>
            </div>
          </div>
          
          <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100">
            <div className="text-[10px] font-bold text-emerald-500 uppercase mb-1">Actionable Insight</div>
            <p className="text-[11px] text-zinc-600 leading-relaxed">
              Modeling suggests Max hits 115% of exercise goal here. Review recommended portion size after visit.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
