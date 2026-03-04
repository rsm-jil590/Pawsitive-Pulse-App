import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Info, Sun, Moon, CloudSun, CloudMoon, AlertCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine, AreaChart, Area } from 'recharts';
import { cn } from '../lib/utils';

import { AnomalyDashboard } from './AnomalyDashboard';

interface HealthAlertDetailProps {
  onBack: () => void;
}

export const HealthAlertDetail: React.FC<HealthAlertDetailProps> = ({ onBack }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="flex flex-col h-full bg-brand-bg"
    >
      {/* Header */}
      <div className="flex items-center gap-4 mb-6">
        <button 
          onClick={onBack}
          className="p-2 glass-card !rounded-xl text-zinc-400 hover:text-zinc-900"
        >
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-xl font-display font-bold uppercase tracking-widest text-zinc-900">Weekly Anomaly Dashboard</h1>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide pb-12">
        <AnomalyDashboard />
      </div>
    </motion.div>
  );
};
