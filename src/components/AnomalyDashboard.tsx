import React from 'react';
import { motion } from 'motion/react';
import { Info, Sun, Moon, AlertCircle, TrendingUp, Activity } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from 'recharts';
import { cn } from '../lib/utils';

const scratchingData = [
  { day: 'Mon', morning: 5, afternoon: 10, evening: 15, night: 8 },
  { day: 'Tue', morning: 7, afternoon: 12, evening: 18, night: 10 },
  { day: 'Wed', morning: 6, afternoon: 11, evening: 20, night: 45 }, // Spike starts
  { day: 'Thu', morning: 50, afternoon: 25, evening: 15, night: 12 }, // Peak
  { day: 'Fri', morning: 12, afternoon: 10, evening: 14, night: 9 },
  { day: 'Sat', morning: 8, afternoon: 9, evening: 11, night: 7 },
  { day: 'Sun', morning: 6, afternoon: 8, evening: 10, night: 6 },
];

const headShakingData = [
  { day: 'Mon', value: 5 },
  { day: 'Tue', value: 7 },
  { day: 'Wed', value: 6 },
  { day: 'Thu', value: 22 }, // Synergistic spike
  { day: 'Fri', value: 8 },
  { day: 'Sat', value: 5 },
  { day: 'Sun', value: 4 },
];

export const AnomalyDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Scratching Frequency Chart */}
      <div className="glass-card p-5 space-y-4 relative overflow-hidden">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900">Scratching Frequency (Weekly)</h3>
            <p className="text-[9px] text-zinc-400 font-bold uppercase">Events/Hour (0-50)</p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-[8px] font-bold text-zinc-400 uppercase">
                <Sun size={10} className="text-amber-400" /> Morning
              </div>
              <div className="flex items-center gap-1 text-[8px] font-bold text-zinc-400 uppercase">
                <Moon size={10} className="text-blue-400" /> Night Scratching
              </div>
            </div>
          </div>
        </div>

        <div className="h-48 w-full relative">
          {/* Established Baseline Shading */}
          <div className="absolute inset-0 top-[60%] bottom-[10%] bg-emerald-500/5 rounded-lg pointer-events-none" />
          <div className="absolute right-[45%] top-0 bottom-0 w-[15%] bg-red-500/5 border-x border-red-500/10 pointer-events-none" />
          
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={scratchingData}>
              <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 9, fontWeight: 700, fill: '#A1A1AA' }}
                dy={10}
              />
              <YAxis hide domain={[0, 60]} />
              <ReferenceLine y={25} stroke="#10B981" strokeDasharray="3 3" label={{ position: 'right', value: 'Baseline', fill: '#10B981', fontSize: 8, fontWeight: 700 }} />
              
              <Line type="monotone" dataKey="morning" stroke="#FBBF24" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="afternoon" stroke="#F59E0B" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="evening" stroke="#D97706" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="night" stroke="#EF4444" strokeWidth={3} dot={{ r: 3, fill: '#EF4444' }} />
            </LineChart>
          </ResponsiveContainer>

          {/* Red Arrow Overlay (Simplified with CSS/SVG) */}
          <div className="absolute top-[20%] right-[40%] text-red-500 animate-pulse">
            <TrendingUp size={24} className="rotate-45" />
          </div>
        </div>
        <div className="flex justify-between items-center">
          <p className="text-[9px] text-zinc-400 font-bold uppercase">Week Timeline</p>
          <div className="text-[9px] font-bold text-red-500 uppercase flex items-center gap-1">
            <AlertCircle size={10} /> Wed Night/Thu Morning Spike
          </div>
        </div>
      </div>

      {/* Head-Shaking Frequency Chart */}
      <div className="glass-card p-5 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-900">Head-Shaking Frequency (Weekly Trend)</h3>
            <p className="text-[9px] text-zinc-400 font-bold uppercase">Events/Hour (0-25)</p>
          </div>
          <div className="text-[9px] font-bold text-red-500 uppercase flex items-center gap-1">
            <AlertCircle size={10} /> Synergistic Anomaly Signal
          </div>
        </div>

        <div className="h-40 w-full relative">
          <div className="absolute inset-0 top-[50%] bottom-[10%] bg-emerald-500/5 rounded-lg pointer-events-none" />
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={headShakingData}>
              <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 9, fontWeight: 700, fill: '#A1A1AA' }}
                dy={10}
              />
              <YAxis hide domain={[0, 30]} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#3B82F6" 
                strokeWidth={3} 
                dot={(props: any) => {
                  const { cx, cy, payload } = props;
                  if (payload.day === 'Thu') {
                    return <circle cx={cx} cy={cy} r={5} fill="#EF4444" stroke="#fff" strokeWidth={2} />;
                  }
                  return <circle cx={cx} cy={cy} r={2} fill="#3B82F6" />;
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[9px] text-zinc-400 font-bold uppercase text-center">Week Timeline</p>
      </div>

      {/* Actionable Health Modeling */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400 px-1">Actionable Health Modeling</h3>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="glass-card p-4 space-y-3">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold uppercase text-zinc-900">Metabolic Model</span>
              <div className="w-6 h-6 rounded-lg bg-zinc-50 flex items-center justify-center text-xs">📈</div>
            </div>
            <div className="h-12 w-full bg-zinc-50 rounded-lg flex items-center justify-center overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[{v:10}, {v:15}, {v:12}, {v:25}, {v:20}, {v:30}]}>
                  <Line type="monotone" dataKey="v" stroke="#10B981" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <p className="text-[8px] text-zinc-400 font-bold uppercase">Correlates with Activity</p>
          </div>

          <div className="glass-card p-4 space-y-3">
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold uppercase text-zinc-900">G.I. Health</span>
              <div className="w-6 h-6 rounded-lg bg-zinc-50 flex items-center justify-center text-xs">💩</div>
            </div>
            <div className="flex gap-1 justify-center py-2">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={cn(
                  "w-3 h-3 rounded-full",
                  i === 4 ? "bg-red-500" : "bg-emerald-500"
                )} />
              ))}
            </div>
            <p className="text-[8px] text-zinc-400 font-bold uppercase">Stool Quality Trends</p>
          </div>
        </div>
      </div>

      {/* Footnote */}
      <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-100 flex items-start gap-3">
        <Info size={16} className="text-zinc-400 mt-0.5" />
        <p className="text-[10px] text-zinc-500 leading-relaxed italic">
          Synergistic anomaly signal detected: High-frequency scratching combined with head-shaking suggests potential ear infection or acute allergy flare-up.
        </p>
      </div>
    </div>
  );
};
