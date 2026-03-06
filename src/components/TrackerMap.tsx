import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, ArrowLeft, Bell, Shield, Battery } from 'lucide-react';

interface TrackerMapProps {
  onBack: () => void;
}

export const TrackerMap: React.FC<TrackerMapProps> = ({ onBack }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute inset-0 bg-white z-[120] flex flex-col"
    >
      {/* Header */}
      <div className="p-6 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <button onClick={onBack} className="p-2 -ml-2 text-zinc-400 hover:text-zinc-900">
          <ArrowLeft size={24} />
        </button>
        <div className="text-center">
          <h2 className="text-lg font-bold">Find My Tracker</h2>
          <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest">Live • Last seen 1m ago</p>
        </div>
        <button className="p-2 -mr-2 text-zinc-400">
          <Bell size={20} />
        </button>
      </div>

      {/* Map Area */}
      <div className="flex-1 relative bg-zinc-100 overflow-hidden">
        {/* Mock Map Background */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{ 
            backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} />
          <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 border-2 border-zinc-300 rounded-full" />
          <div className="absolute top-1/2 left-0 w-full h-px bg-zinc-300" />
          <div className="absolute top-0 left-1/2 w-px h-full bg-zinc-300" />
        </div>

        {/* Pulse Effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-24 h-24 bg-emerald-500/20 rounded-full"
          />
          <motion.div
            animate={{ scale: [1, 1.5], opacity: [0.3, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            className="w-24 h-24 bg-emerald-500/10 rounded-full absolute top-0 left-0"
          />
          <div className="relative z-10 bg-white p-1 rounded-full shadow-xl border-2 border-emerald-500">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-white">
              <MapPin size={20} />
            </div>
          </div>
        </div>

        {/* Location Label */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-8 bg-white px-4 py-2 rounded-full shadow-lg border border-zinc-100 flex items-center gap-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-sm font-bold">Max's Tracker</span>
        </div>

        {/* Controls */}
        <div className="absolute bottom-8 right-6 flex flex-col gap-3">
          <button className="p-4 bg-white rounded-2xl shadow-xl text-zinc-900 border border-zinc-100">
            <Navigation size={20} />
          </button>
        </div>
      </div>

      {/* Info Panel */}
      <div className="p-6 bg-white rounded-t-[40px] shadow-[0_-20px_40px_rgba(0,0,0,0.05)] space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-zinc-50 rounded-2xl flex items-center justify-center">
              <Shield className="text-emerald-500" size={28} />
            </div>
            <div>
              <h3 className="font-bold text-lg">Collar Tracker</h3>
              <div className="flex items-center gap-2 text-zinc-400 text-sm">
                <Battery size={14} className="text-emerald-500" />
                <span>84% Battery</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-emerald-500">Attached</div>
            <div className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Status</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button className="py-4 bg-emerald-500 text-white rounded-2xl font-bold text-sm shadow-lg shadow-emerald-100 flex flex-col items-center gap-1">
            <Bell size={18} />
            <span>Play Sound</span>
          </button>
          <button className="py-4 bg-zinc-900 text-white rounded-2xl font-bold text-sm shadow-lg shadow-zinc-200 flex flex-col items-center gap-1">
            <Navigation size={18} />
            <span>Directions</span>
          </button>
        </div>

        <div className="p-4 bg-zinc-50 rounded-2xl flex items-center gap-4">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-zinc-400">
            <MapPin size={20} />
          </div>
          <div className="flex-1">
            <div className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Current Location</div>
            <div className="text-sm font-medium">124 Baker Street, London</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
