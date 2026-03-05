import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Settings, Share2, Download, Dog, Heart, Zap, Moon, Info, User, BarChart2, AlertTriangle } from 'lucide-react';
import { ActivityRings } from './components/ActivityRings';
import { InsightCard } from './components/InsightCard';
import { SleepHypnogram } from './components/SleepHypnogram';
import { BottomNav } from './components/BottomNav';
import { HealthSnapshot } from './components/HealthSnapshot';
import { ExerciseBreakdown } from './components/ExerciseBreakdown';
import { MetabolicModel } from './components/MetabolicModel';
import { DogParkRecommendation } from './components/DogParkRecommendation';
import { HealthAlertDetail } from './components/HealthAlertDetail';
import { PoopLog } from './components/PoopLog';
import { PoopTrendChart } from './components/PoopTrendChart';
import { AnomalyDashboard } from './components/AnomalyDashboard';
import { TemperatureTrendChart } from './components/TemperatureTrendChart';
import { cn } from './lib/utils';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [showNotification, setShowNotification] = useState(false);
  const [viewingAlert, setViewingAlert] = useState(false);
  const [loggingPoop, setLoggingPoop] = useState(false);

  // Simulate a notification after a short delay
  useEffect(() => {
    const timer = setTimeout(() => setShowNotification(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  const renderHome = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6 pb-32"
    >
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-display font-bold">Max - Activity</h1>
          <p className="text-zinc-400 text-sm">Tuesday, March 3</p>
        </div>
        <div className="flex gap-3">
          <button className="p-3 glass-card !rounded-2xl text-zinc-400 hover:text-zinc-900">
            <User size={20} />
          </button>
        </div>
      </div>

      {/* Activity Rings Section */}
      <div className="glass-card p-8 flex items-center justify-center">
        <ActivityRings activity={90} exercise={75} rest={60} size={180} />
      </div>

      {/* Health Snapshot Bar */}
      <div className="space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400 px-1">Health Snapshot</h2>
        <HealthSnapshot onNavigate={setActiveTab} />
      </div>

      {/* Insights */}
      <div className="space-y-4">
        <div className="flex justify-between items-end px-1">
          <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Today's Insights</h2>
          <button className="text-xs text-emerald-500 font-medium">View All</button>
        </div>
        <InsightCard 
          type="alert"
          title="Behavioral Alert"
          description="Max exhibited abnormally high-frequency scratching (300% above baseline) between 2 AM and 4 AM."
          onClick={() => setViewingAlert(true)}
        />
      </div>
    </motion.div>
  );

  const renderActivity = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 pb-32"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold">Activity</h1>
        <button className="p-3 glass-card !rounded-2xl text-zinc-400">
          <BarChart2 size={20} />
        </button>
      </div>

      <ExerciseBreakdown />

      <DogParkRecommendation />
      
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 px-1">Metabolic Model</h3>
        <MetabolicModel />
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Digestive Health</h3>
          <Info size={14} className="text-zinc-300" />
        </div>
        <PoopTrendChart />
        <div className="glass-card p-6 flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-amber-50 flex items-center justify-center text-3xl">
            💩
          </div>
          <div>
            <h4 className="font-bold text-zinc-900">Track Stool Quality</h4>
            <p className="text-xs text-zinc-500 mt-1">Monitor Max's G.I. health to detect early signs of sensitivity.</p>
          </div>
          <button 
            onClick={() => setLoggingPoop(true)}
            className="w-full py-3 bg-zinc-900 text-white rounded-2xl font-bold text-sm shadow-lg shadow-zinc-200 active:scale-[0.98] transition-all"
          >
            Log Poop Here
          </button>
        </div>
      </div>
    </motion.div>
  );

  const renderSleep = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 pb-32"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold">Sleep</h1>
        <button className="p-3 glass-card !rounded-2xl text-zinc-400">
          <Share2 size={20} />
        </button>
      </div>

      <div className="glass-card p-8 flex flex-col items-center text-center">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-500 mb-4">Sleep Score</span>
        <div className="text-7xl font-display font-bold mb-2">92</div>
        <div className="text-violet-500 font-medium">Excellent</div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Sleep Stages & Naps</h3>
          <Info size={14} className="text-zinc-300" />
        </div>
        <SleepHypnogram />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card p-5">
          <div className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Total Sleep</div>
          <div className="text-xl font-bold">9h 12m</div>
        </div>
        <div className="glass-card p-5">
          <div className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Efficiency</div>
          <div className="text-xl font-bold">94%</div>
        </div>
        <div className="glass-card p-5">
          <div className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Resting HR</div>
          <div className="text-xl font-bold">62 bpm</div>
        </div>
        <div className="glass-card p-5">
          <div className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Restlessness</div>
          <div className="text-xl font-bold text-red-500">High</div>
        </div>
      </div>
    </motion.div>
  );

  const renderTrends = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-8 pb-32"
    >
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold">Trends</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 rounded-xl text-sm font-bold">
          <Download size={18} />
          Vet Report
        </button>
      </div>

      <div className="glass-card p-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-zinc-50 flex items-center justify-center">
            <Dog className="text-emerald-500" />
          </div>
          <div>
            <h3 className="font-bold">Max</h3>
            <p className="text-xs text-zinc-400">Golden Retriever • 3 years old</p>
          </div>
        </div>
        <div className="h-px bg-zinc-100" />
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Monthly Activity</span>
            <span className="text-emerald-500">+12% vs last month</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Sleep Consistency</span>
            <span className="text-emerald-500">Stable</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Behavioral Anomalies</span>
            <span className="text-red-500">1 event detected</span>
          </div>
        </div>
      </div>

      <TemperatureTrendChart />

      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 px-1">Anomaly Dashboard</h3>
        <AnomalyDashboard />
      </div>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center p-4 sm:p-8 font-sans">
      {/* iPhone Frame */}
      <div className="relative w-full max-w-[390px] h-[844px] bg-brand-bg rounded-[55px] border-[10px] border-zinc-200 shadow-[0_0_0_2px_rgba(0,0,0,0.05),0_20px_50px_rgba(0,0,0,0.1)] overflow-hidden flex flex-col">
        
        {/* Dynamic Island / Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-8 bg-zinc-200 rounded-b-3xl z-[100] flex items-center justify-center">
          <div className="w-12 h-1 bg-zinc-300 rounded-full opacity-50" />
        </div>

        {/* Status Bar Mock */}
        <div className="h-12 flex items-center justify-between px-8 pt-2 text-[12px] font-bold text-zinc-900 z-50">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-2.5 border border-zinc-900/30 rounded-[2px] relative">
              <div className="absolute inset-0.5 bg-zinc-900 rounded-[1px] w-2/3" />
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto scrollbar-hide relative px-6 pt-2">
          {/* Notification Toast - Now absolute to the frame */}
          <AnimatePresence>
            {showNotification && (
              <motion.div
                initial={{ opacity: 0, y: -100 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -100 }}
                className="absolute top-4 left-4 right-4 z-[110]"
                onClick={() => {
                  setViewingAlert(true);
                  setShowNotification(false);
                }}
              >
                <div className="bg-red-500 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4 border border-red-400 cursor-pointer">
                  <div className="bg-white/20 p-2 rounded-xl">
                    <AlertTriangle size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs font-bold uppercase tracking-wider opacity-80">Unusual Activity Detected</div>
                    <div className="text-sm font-medium">High-frequency scratching (2am - 4am) logged.</div>
                  </div>
                  <button onClick={() => setShowNotification(false)} className="text-white/60 hover:text-white">
                    <Settings size={18} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            {viewingAlert ? (
              <HealthAlertDetail key="alert-detail" onBack={() => setViewingAlert(false)} />
            ) : loggingPoop ? (
              <PoopLog key="poop-log" onBack={() => setLoggingPoop(false)} />
            ) : (
              <>
                {activeTab === 'home' && renderHome()}
                {activeTab === 'sleep' && renderSleep()}
                {activeTab === 'activity' && renderActivity()}
                {activeTab === 'trends' && renderTrends()}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Home Indicator */}
        <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-32 h-1 bg-zinc-900/10 rounded-full z-[100]" />
        
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </div>
    </div>
  );
}
