import React from 'react';
import { Moon, ShieldCheck, Flame, AlertCircle, Activity, Thermometer } from 'lucide-react';

interface HealthSnapshotProps {
  onNavigate: (tab: string) => void;
}

export const HealthSnapshot: React.FC<HealthSnapshotProps> = ({ onNavigate }) => {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div 
        onClick={() => onNavigate('sleep')}
        className="glass-card p-4 flex flex-col items-center text-center cursor-pointer hover:bg-zinc-50 transition-colors"
      >
        <div className="text-[10px] text-zinc-400 uppercase font-bold mb-2">Sleep</div>
        <div className="text-sm font-bold text-zinc-900">9h 12m</div>
        <div className="text-[10px] text-violet-500 flex items-center gap-1 mt-1">
          <Moon size={10} /> 92%
        </div>
      </div>
      
      <div 
        onClick={() => onNavigate('trends')}
        className="glass-card p-4 flex flex-col items-center text-center cursor-pointer hover:bg-zinc-50 transition-colors"
      >
        <div className="text-[10px] text-zinc-400 uppercase font-bold mb-2">Behavior</div>
        <div className="text-sm font-bold text-zinc-900">Minor Sign</div>
        <div className="mt-1 text-amber-500">
          <AlertCircle size={14} />
        </div>
      </div>
      
      <div 
        onClick={() => onNavigate('activity')}
        className="glass-card p-4 flex flex-col items-center text-center cursor-pointer hover:bg-zinc-50 transition-colors"
      >
        <div className="text-[10px] text-zinc-400 uppercase font-bold mb-2">Calories</div>
        <div className="text-sm font-bold text-zinc-900">450/600</div>
        <div className="text-[10px] text-amber-500 flex items-center gap-1 mt-1">
          <Flame size={10} /> kcal
        </div>
      </div>

      <div 
        onClick={() => onNavigate('trends')}
        className="glass-card p-4 flex flex-col items-center text-center cursor-pointer hover:bg-zinc-50 transition-colors"
      >
        <div className="text-[10px] text-zinc-400 uppercase font-bold mb-2">Digestion</div>
        <div className="text-sm font-bold text-zinc-900">Solid</div>
        <div className="text-[10px] text-amber-700 flex items-center gap-1 mt-1">
          💩 Logged
        </div>
      </div>

      <div 
        onClick={() => onNavigate('trends')}
        className="glass-card p-4 flex flex-col items-center text-center cursor-pointer hover:bg-zinc-50 transition-colors"
      >
        <div className="text-[10px] text-zinc-400 uppercase font-bold mb-2">Stress</div>
        <div className="text-sm font-bold text-zinc-900">Low</div>
        <div className="text-[10px] text-blue-500 flex items-center gap-1 mt-1">
          <Activity size={10} /> Stable
        </div>
      </div>

      <div 
        onClick={() => onNavigate('trends')}
        className="glass-card p-4 flex flex-col items-center text-center cursor-pointer hover:bg-zinc-50 transition-colors"
      >
        <div className="text-[10px] text-zinc-400 uppercase font-bold mb-2">Temp</div>
        <div className="text-sm font-bold text-zinc-900">101.5°F</div>
        <div className="text-[10px] text-emerald-500 flex items-center gap-1 mt-1">
          <Thermometer size={10} /> Normal
        </div>
      </div>
    </div>
  );
};
