import React from 'react';
import { motion } from 'motion/react';
import { Footprints, Disc, Star } from 'lucide-react';

export const ExerciseBreakdown: React.FC = () => {
  const activities = [
    { icon: Footprints, title: 'Walk', subtitle: 'Walk (Leash Clip Node)', duration: '45 mins', calories: '180 kcal', color: 'text-emerald-400' },
    { icon: Disc, title: 'Frisbee', subtitle: 'High-Int. Play (Collar Node)', duration: '25 mins', calories: '110 kcal', color: 'text-amber-400' },
  ];

  return (
    <div className="space-y-4">
      <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 px-1">Exercise Breakdown</h3>
      
      {activities.map((act, i) => (
        <div key={i} className="glass-card p-4 flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center ${act.color}`}>
            <act.icon size={24} />
          </div>
          <div className="flex-1">
            <h4 className="font-bold text-sm text-zinc-900">{act.title}</h4>
            <p className="text-[10px] text-zinc-400">{act.subtitle}</p>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-zinc-900">{act.duration}</div>
            <div className="text-[10px] text-zinc-400">{act.calories}</div>
          </div>
        </div>
      ))}

      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-card p-6 bg-emerald-50 border-emerald-100 relative overflow-hidden"
      >
        <div className="absolute -right-4 -top-4 opacity-10 rotate-12">
          <Star size={80} fill="currentColor" className="text-emerald-500" />
        </div>
        <div className="flex items-center gap-2 mb-2">
          <h4 className="font-bold text-emerald-600">GOAL REACHED!</h4>
          <Star size={16} fill="currentColor" className="text-emerald-600" />
        </div>
        <p className="text-[11px] text-zinc-600 leading-relaxed">
          Based on 3yo Golden, 75lbs, and KibbleMaster Salmon formula. Max hit 115% of exercise goal.
        </p>
      </motion.div>
    </div>
  );
};
