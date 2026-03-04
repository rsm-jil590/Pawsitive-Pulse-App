import React from 'react';
import { motion } from 'motion/react';
import { Home, Moon, Activity, FileText, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'activity', icon: Activity, label: 'Activity' },
    { id: 'sleep', icon: Moon, label: 'Sleep' },
    { id: 'trends', icon: FileText, label: 'Vet Report' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-zinc-100 px-6 pb-8 pt-3 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className="relative flex flex-col items-center gap-1 group"
        >
          <div className={cn(
            "p-2 rounded-2xl transition-all duration-300",
            activeTab === tab.id ? "text-emerald-500 bg-emerald-50" : "text-zinc-400 group-hover:text-zinc-600"
          )}>
            <tab.icon size={24} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
          </div>
          <span className={cn(
            "text-[10px] font-bold uppercase tracking-widest transition-all duration-300",
            activeTab === tab.id ? "text-emerald-500 opacity-100" : "text-zinc-400 opacity-0"
          )}>
            {tab.label}
          </span>
          {activeTab === tab.id && (
            <motion.div
              layoutId="activeTab"
              className="absolute -top-1 w-1 h-1 bg-emerald-400 rounded-full"
            />
          )}
        </button>
      ))}
    </div>
  );
};
