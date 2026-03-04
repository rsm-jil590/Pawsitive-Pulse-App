import React from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from 'recharts';
import { Info } from 'lucide-react';

const data = [
  { day: 'M', burn: 400, intake: 600 },
  { day: 'T', burn: 550, intake: 600 },
  { day: 'W', burn: 480, intake: 600 },
  { day: 'T', burn: 620, intake: 600 },
  { day: 'F', burn: 500, intake: 600 },
  { day: 'S', burn: 750, intake: 600 },
  { day: 'S', burn: 680, intake: 600 },
];

export const MetabolicModel: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="glass-card p-6 space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Pet Profile & Food</h3>
        <div className="space-y-3">
          <div className="flex justify-between text-sm border-b border-zinc-100 pb-2">
            <span className="text-zinc-400">Pet Breed</span>
            <span className="font-medium text-zinc-900">Golden Retriever</span>
          </div>
          <div className="flex justify-between text-sm border-b border-zinc-100 pb-2">
            <span className="text-zinc-400">Age</span>
            <span className="font-medium text-zinc-900">3 yrs</span>
          </div>
          <div className="flex justify-between text-sm border-b border-zinc-100 pb-2">
            <span className="text-zinc-400">Weight</span>
            <span className="font-medium text-zinc-900">75 lbs</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">Food Brand</span>
            <div className="text-right">
              <div className="font-medium text-zinc-900">KibbleMaster</div>
              <div className="text-[9px] text-zinc-400">Salmon, Brown Rice, Sweet Potato</div>
            </div>
          </div>
        </div>
      </div>

      <div className="glass-card p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Caloric Model</h3>
          <Info size={14} className="text-zinc-200" />
        </div>
        
        <div className="h-48 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: 'rgba(0,0,0,0.3)', fontSize: 10 }}
              />
              <YAxis hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#FFFFFF', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '12px', color: '#111827' }}
              />
              <Line type="monotone" dataKey="burn" stroke="#10B981" strokeWidth={3} dot={{ r: 4, fill: '#10B981' }} />
              <Line type="monotone" dataKey="intake" stroke="rgba(0,0,0,0.1)" strokeWidth={2} strokeDasharray="5 5" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-[10px]">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-zinc-500">Daily Estimated Caloric Burn (Pawsitive Pulse Data)</span>
          </div>
          <div className="flex items-center gap-2 text-[10px]">
            <div className="w-2 h-0.5 bg-zinc-200 border-t border-dashed border-zinc-400" />
            <span className="text-zinc-500">Daily Caloric Intake (Based on Food Input)</span>
          </div>
        </div>
      </div>

      <div className="glass-card p-5 flex justify-between items-center">
        <div>
          <div className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Recommended Portion</div>
          <div className="text-xl font-bold text-zinc-900">160 kcal</div>
        </div>
        <div className="text-right">
          <div className="text-[10px] text-zinc-400 uppercase font-bold mb-1">Frequency</div>
          <div className="text-xl font-bold text-zinc-900">2x Daily</div>
        </div>
      </div>
    </div>
  );
};
