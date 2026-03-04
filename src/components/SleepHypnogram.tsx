import React from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from 'recharts';
import { cn } from '../lib/utils';
import { Info, ChevronRight, Settings2 } from 'lucide-react';

// Sleep Stages: 3: Awake, 2: REM, 1: Light, 0: Deep
const sleepData = [
  // Night Sleep
  { time: '22:00', stage: 3 },
  { time: '22:30', stage: 1 },
  { time: '23:15', stage: 0 },
  { time: '00:00', stage: 2 },
  { time: '00:45', stage: 1 },
  { time: '01:30', stage: 0 },
  { time: '02:15', stage: 3 }, // Scratching event
  { time: '02:45', stage: 1 },
  { time: '03:30', stage: 0 },
  { time: '04:15', stage: 2 },
  { time: '05:00', stage: 1 },
  { time: '06:00', stage: 3 }, // Wake up
  
  // Daytime Naps
  { time: '08:00', stage: 3 },
  { time: '10:00', stage: 1 }, // Morning nap
  { time: '11:00', stage: 0 },
  { time: '11:30', stage: 3 },
  { time: '13:00', stage: 3 },
  { time: '14:30', stage: 1 }, // Afternoon nap
  { time: '15:30', stage: 2 },
  { time: '16:00', stage: 3 },
  { time: '18:00', stage: 3 },
];

const movementData = [
  { time: '22:10', intensity: 1 },
  { time: '23:45', intensity: 0.5 },
  { time: '02:15', intensity: 2 }, // High movement during scratching
  { time: '04:30', intensity: 0.8 },
  { time: '05:50', intensity: 1.2 },
  { time: '10:15', intensity: 0.4 },
  { time: '14:45', intensity: 0.6 },
];

export const SleepHypnogram: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Sleep Header Details */}
      <div className="glass-card p-6 bg-white border-zinc-100 shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <div className="space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Time Asleep</div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-display font-bold text-zinc-900">9</span>
              <span className="text-lg font-bold text-zinc-400">h</span>
              <span className="text-3xl font-display font-bold ml-1 text-zinc-900">12</span>
              <span className="text-lg font-bold text-zinc-400">m</span>
            </div>
            <div className="text-[11px] text-zinc-500">Total duration 11h 45m (incl. naps)</div>
          </div>
          <div className="flex gap-3">
            <button className="p-2 rounded-full bg-zinc-100 text-zinc-400">
              <Settings2 size={16} />
            </button>
            <button className="p-2 rounded-full bg-zinc-100 text-zinc-400">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Hypnogram Chart */}
        <div className="h-48 w-full relative mb-6">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={sleepData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="sleepGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.6}/>
                  <stop offset="100%" stopColor="#0284C7" stopOpacity={0.8}/>
                </linearGradient>
              </defs>
              <XAxis 
                dataKey="time" 
                hide 
              />
              <YAxis hide domain={[0, 3.5]} />
              <Area 
                type="stepAfter" 
                dataKey="stage" 
                stroke="#0284C7" 
                fill="url(#sleepGradient)" 
                strokeWidth={2}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
          
          {/* Time Labels - Positioned below the chart area */}
          <div className="flex justify-between mt-4 text-[10px] font-bold text-zinc-400 px-1 border-t border-zinc-100 pt-2">
            <span>22:00</span>
            <span>02:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
          </div>
        </div>

        {/* Movement Section */}
        <div className="space-y-3 pt-4 border-t border-zinc-100">
          <div className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 text-center">Movement</div>
          <div className="h-8 w-full flex items-end justify-between px-2">
            {Array.from({ length: 40 }).map((_, i) => {
              const hasMovement = Math.random() > 0.8;
              const intensity = Math.random();
              return (
                <div 
                  key={i} 
                  className={cn(
                    "w-[2px] rounded-full bg-zinc-100",
                    hasMovement ? "bg-zinc-300" : "opacity-50"
                  )}
                  style={{ height: hasMovement ? `${intensity * 100}%` : '20%' }}
                />
              );
            })}
          </div>
        </div>

        {/* Sleep Legend/Stages */}
        <div className="mt-8 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-1.5 rounded-full bg-zinc-200" />
            <div className="flex-1 flex justify-between items-center">
              <span className="text-xs font-bold text-zinc-400">Awake</span>
              <span className="text-xs font-bold text-zinc-900">2h 33m</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-1.5 rounded-full bg-[#7DD3FC]" />
            <div className="flex-1 flex justify-between items-center">
              <span className="text-xs font-bold text-zinc-400">REM</span>
              <span className="text-xs font-bold text-zinc-900">1h 45m <span className="text-zinc-400 ml-1">19%</span></span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-1.5 rounded-full bg-[#38BDF8]" />
            <div className="flex-1 flex justify-between items-center">
              <span className="text-xs font-bold text-zinc-400">Light</span>
              <span className="text-xs font-bold text-zinc-900">3h 12m <span className="text-zinc-400 ml-1">35%</span></span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-1.5 rounded-full bg-[#0369A1]" />
            <div className="flex-1 flex justify-between items-center">
              <span className="text-xs font-bold text-zinc-400">Deep</span>
              <span className="text-xs font-bold text-zinc-900">1h 42m <span className="text-zinc-400 ml-1">18%</span></span>
            </div>
          </div>
        </div>
      </div>

      {/* Nap Insights */}
      <div className="glass-card p-4 bg-zinc-50 border-zinc-100 flex items-start gap-3">
        <div className="p-2 bg-blue-100 rounded-xl text-blue-600">
          <Info size={16} />
        </div>
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-widest text-zinc-900">Nap Detection</h4>
          <p className="text-[10px] text-zinc-500 leading-relaxed mt-1">
            Max took 2 restorative naps today (Morning & Afternoon). Total nap time: 2h 30m. This is consistent with his typical rest pattern.
          </p>
        </div>
      </div>
    </div>
  );
};
