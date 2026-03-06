import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Bell, Shield, Zap, Heart, Activity, Moon, Info, AlertTriangle } from 'lucide-react';

interface NotificationSettingsProps {
  onBack: () => void;
}

export const NotificationSettings: React.FC<NotificationSettingsProps> = ({ onBack }) => {
  const [settings, setSettings] = useState({
    healthRisks: true,
    behavioralAnomalies: true,
    activityMilestones: false,
    sleepInsights: true,
    digestionAlerts: true,
    trackerStatus: true,
    socialUpdates: false,
    marketing: false,
  });

  const toggleSetting = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const sections = [
    {
      title: "Critical Alerts",
      description: "High-priority notifications that shouldn't be missed.",
      items: [
        { 
          id: 'healthRisks', 
          label: 'Health Risks', 
          desc: 'Immediate alerts for heart rate or respiratory anomalies.', 
          icon: Heart, 
          color: 'text-red-500', 
          bg: 'bg-red-50',
          critical: true 
        },
        { 
          id: 'trackerStatus', 
          label: 'Tracker Status', 
          desc: 'Alerts if the tracker is detached or battery is low.', 
          icon: Shield, 
          color: 'text-emerald-500', 
          bg: 'bg-emerald-50',
          critical: true 
        },
        { 
          id: 'behavioralAnomalies', 
          label: 'Behavioral Anomalies', 
          desc: 'Excessive scratching, licking, or restlessness.', 
          icon: AlertTriangle, 
          color: 'text-amber-500', 
          bg: 'bg-amber-50',
          critical: true 
        },
      ]
    },
    {
      title: "Daily Insights",
      description: "Regular updates about Max's routine and progress.",
      items: [
        { 
          id: 'activityMilestones', 
          label: 'Activity Milestones', 
          desc: 'Goal completions and daily activity summaries.', 
          icon: Activity, 
          color: 'text-blue-500', 
          bg: 'bg-blue-50' 
        },
        { 
          id: 'sleepInsights', 
          label: 'Sleep Quality', 
          desc: 'Morning reports on sleep duration and efficiency.', 
          icon: Moon, 
          color: 'text-violet-500', 
          bg: 'bg-violet-50' 
        },
        { 
          id: 'digestionAlerts', 
          label: 'Digestive Health', 
          desc: 'Reminders and trends based on poop logs.', 
          icon: Info, 
          color: 'text-zinc-500', 
          bg: 'bg-zinc-50' 
        },
      ]
    },
    {
      title: "Other",
      description: "Community and app-related notifications.",
      items: [
        { 
          id: 'socialUpdates', 
          label: 'Social & Community', 
          desc: 'Updates from nearby dog parks and friends.', 
          icon: Zap, 
          color: 'text-yellow-500', 
          bg: 'bg-yellow-50' 
        },
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="absolute inset-0 bg-brand-bg z-[120] flex flex-col"
    >
      {/* Header */}
      <div className="p-6 flex items-center gap-4 bg-white/80 backdrop-blur-md border-b border-zinc-100">
        <button onClick={onBack} className="p-2 -ml-2 text-zinc-400 hover:text-zinc-900">
          <ArrowLeft size={24} />
        </button>
        <h2 className="text-xl font-bold">Notifications</h2>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-12">
        <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100 flex gap-3">
          <Shield className="text-emerald-500 shrink-0" size={20} />
          <p className="text-xs text-emerald-800 leading-relaxed">
            <span className="font-bold">Smart Filtering:</span> We prioritize health-critical signals so you're never overwhelmed by redundant alerts.
          </p>
        </div>

        {sections.map((section, idx) => (
          <div key={idx} className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-zinc-900">{section.title}</h3>
              <p className="text-xs text-zinc-400">{section.description}</p>
            </div>

            <div className="space-y-3">
              {section.items.map((item) => (
                <div 
                  key={item.id}
                  className="glass-card p-4 flex items-center justify-between group active:scale-[0.99] transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 ${item.bg} rounded-xl flex items-center justify-center ${item.color}`}>
                      <item.icon size={20} />
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-zinc-900">{item.label}</span>
                        {item.critical && (
                          <span className="text-[8px] font-bold bg-red-100 text-red-600 px-1.5 py-0.5 rounded uppercase tracking-wider">Required</span>
                        )}
                      </div>
                      <p className="text-[10px] text-zinc-400 max-w-[180px] leading-tight">{item.desc}</p>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleSetting(item.id as keyof typeof settings)}
                    className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${
                      settings[item.id as keyof typeof settings] ? 'bg-emerald-500' : 'bg-zinc-200'
                    }`}
                  >
                    <motion.div
                      animate={{ x: settings[item.id as keyof typeof settings] ? 26 : 4 }}
                      className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer Action */}
      <div className="p-6 bg-white border-t border-zinc-100">
        <button 
          onClick={onBack}
          className="w-full py-4 bg-zinc-900 text-white rounded-2xl font-bold text-sm shadow-lg shadow-zinc-200 active:scale-[0.98] transition-all"
        >
          Save Preferences
        </button>
      </div>
    </motion.div>
  );
};
