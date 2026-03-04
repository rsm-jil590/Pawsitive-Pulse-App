import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface InsightCardProps {
  title: string;
  description: string;
  type: 'alert' | 'info' | 'success';
  onClick?: () => void;
}

export const InsightCard: React.FC<InsightCardProps> = ({ title, description, type, onClick }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        "glass-card p-5 cursor-pointer flex items-start gap-4",
        type === 'alert' ? "border-red-100 bg-red-50" : "hover:bg-zinc-50"
      )}
    >
      <div className={cn(
        "p-2 rounded-xl",
        type === 'alert' ? "bg-red-500 text-white" : "bg-emerald-500 text-white"
      )}>
        <AlertCircle size={20} />
      </div>
      <div className="flex-1">
        <h3 className="font-semibold text-sm mb-1 text-zinc-900">{title}</h3>
        <p className="text-xs text-zinc-500 leading-relaxed">{description}</p>
      </div>
      <ChevronRight size={16} className="text-zinc-300 mt-1" />
    </motion.div>
  );
};
