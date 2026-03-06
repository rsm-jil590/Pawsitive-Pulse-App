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
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-2xl border-t border-zinc-100 px-2 pb-8 pt-2 grid grid-cols-5 z-50">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className="flex flex-col items-center w-full pt-1"
        >
          <div className="h-10 flex items-center justify-center relative w-full">
            <div className={cn(
              "w-10 h-10 flex items-center justify-center rounded-2xl transition-all duration-300",
              activeTab === tab.id ? "text-emerald-500 bg-emerald-50" : "text-zinc-400"
            )}>
              <tab.icon size={22} strokeWidth={activeTab === tab.id ? 2.5 : 2} />
            </div>
            
            {activeTab === tab.id && (
              <motion.div
                layoutId="activeTabIndicator"
                className="absolute -top-1 w-1 h-1 bg-emerald-400 rounded-full"
              />
            )}
          </div>
          
          <div className="h-4 flex items-center justify-center w-full">
            <span className={cn(
              "text-[9px] font-bold uppercase tracking-tight transition-all duration-300 whitespace-nowrap",
              activeTab === tab.id ? "text-emerald-500 opacity-100 translate-y-0" : "text-zinc-400 opacity-0 translate-y-1"
            )}>
              {tab.label}
            </span>
          </div>
        </button>
      ))}
    </div>
  );
};
