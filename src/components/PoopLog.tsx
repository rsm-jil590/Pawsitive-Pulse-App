import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Info, ChevronLeft, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from 'recharts';

interface PoopStatus {
  id: string;
  label: string;
  subLabel: string;
  color: string;
  description: string;
}

const statuses: PoopStatus[] = [
  { id: 'diarrhea', label: 'Diarrhea/Watery', subLabel: '(Puddle)', color: 'bg-red-500', description: 'Liquid, urgent, potential dehydration.' },
  { id: 'very-soft', label: 'Very Soft/Loose', subLabel: '(Pudding)', color: 'bg-orange-500', description: 'Does not hold shape, pudding-like.' },
  { id: 'soft', label: 'Soft/Moist', subLabel: '(Log)', color: 'bg-emerald-500', description: 'Moist, holds shape but soft.' },
  { id: 'firm', label: 'Firm/Ideal', subLabel: '(Segmented)', color: 'bg-yellow-400', description: 'Firm and easy to pick up.' },
  { id: 'hard', label: 'Hard/Dry', subLabel: '(Marble)', color: 'bg-amber-900', description: 'Small, hard, dry pellets.' },
];

const trendData = [
  { day: 'MAR 1', value: 4 },
  { day: 'Mon', value: 4.2 },
  { day: 'Tue', value: 3.8 },
  { day: 'Wed', value: 2.5 }, // Unusual spike/dip
  { day: 'Thu', value: 4 },
  { day: 'Fri', value: 4.1 },
  { day: 'Sat', value: 3.9 },
  { day: 'Sun', value: 4 },
];

const colorOptions = [
  'bg-[#8B4513]', // Dark Brown
  'bg-[#A0522D]', // Sienna
  'bg-[#D2B48C]', // Tan
  'bg-[#F4A460]', // Sandy Brown
  'bg-[#CD5C5C]', // Indian Red
  'bg-[#FF4500]', // Orange Red
];

interface PoopLogProps {
  onBack: () => void;
}

export const PoopLog: React.FC<PoopLogProps> = ({ onBack }) => {
  const [selectedStatus, setSelectedStatus] = useState<string | null>(null);
  const [selectedColor, setSelectedColor] = useState<number>(0);
  const [notes, setNotes] = useState('');

  const handleLog = () => {
    if (!selectedStatus) return;
    // In a real app, we'd save this data
    onBack();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="absolute inset-0 bg-white z-[120] flex flex-col"
    >
      {/* Header */}
      <div className="h-14 flex items-center px-4 border-b border-zinc-100 shrink-0">
        <button 
          onClick={onBack}
          className="p-2 -ml-2 hover:bg-zinc-50 rounded-full transition-colors"
        >
          <ChevronLeft size={20} className="text-zinc-900" />
        </button>
        <h2 className="flex-1 text-center font-display font-bold text-base mr-8">Log Stool Status</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-28 scrollbar-hide">
        {/* Quick Log Input */}
        <div className="space-y-3">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Quick Log Input</h4>
          <div className="space-y-2">
            {statuses.map((status) => (
              <button
                key={status.id}
                onClick={() => setSelectedStatus(status.id)}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-xl border transition-all duration-200",
                  selectedStatus === status.id 
                    ? "bg-zinc-900 border-zinc-900 text-white" 
                    : "bg-white border-zinc-100 hover:border-zinc-200 text-zinc-900"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("w-9 h-9 rounded-full flex items-center justify-center text-lg shadow-sm", status.color)}>
                    💩
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-bold">{status.label}</div>
                    <div className="text-[9px] opacity-60 font-medium">{status.subLabel}</div>
                  </div>
                </div>
                {selectedStatus === status.id && (
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Check size={12} className="text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker */}
        <div className="space-y-3">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Color Picker</h4>
          <div className="flex flex-wrap gap-2">
            {colorOptions.map((color, i) => (
              <button
                key={i}
                onClick={() => setSelectedColor(i)}
                className={cn(
                  "w-8 h-8 rounded-lg transition-all duration-200",
                  color,
                  selectedColor === i ? "ring-2 ring-offset-2 ring-zinc-200 scale-110" : "opacity-80 hover:opacity-100"
                )}
              />
            ))}
            <button className="w-8 h-8 rounded-lg bg-zinc-50 flex items-center justify-center border border-zinc-100">
              <div className="w-4 h-4 rounded-full bg-red-500 opacity-10" />
            </button>
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-3">
          <h4 className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Notes (Optional)</h4>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add any specific observations..."
            className="w-full p-3 bg-zinc-50 border border-zinc-100 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-zinc-900/5 min-h-[100px] resize-none"
          />
        </div>

        {/* Info Box */}
        <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-100 flex items-start gap-2">
          <Info size={14} className="text-zinc-400 mt-0.5" />
          <p className="text-[10px] text-zinc-500 leading-relaxed">
            Stool quality is a key indicator of digestive health. Persistent abnormal findings should be discussed with your veterinarian.
          </p>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-zinc-100">
        <button
          onClick={handleLog}
          disabled={!selectedStatus}
          className={cn(
            "w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2",
            selectedStatus 
              ? "bg-zinc-900 text-white shadow-lg shadow-zinc-200 active:scale-[0.98]" 
              : "bg-zinc-100 text-zinc-400 cursor-not-allowed"
          )}
        >
          SAVE LOG <div className="w-5 h-5 rounded-full bg-white/10 flex items-center justify-center">🐾</div>
        </button>
      </div>
    </motion.div>
  );
};
