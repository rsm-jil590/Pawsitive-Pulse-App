import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from 'recharts';

const trendData = [
  { day: 'MAR 1', value: 4 },
  { day: 'Mon', value: 4.2 },
  { day: 'Tue', value: 3.8 },
  { day: 'Wed', value: 2.5 }, // Unusual spike/dip
  { day: 'Thu', value: 4 },
  { day: 'Fri', value: 4.1 },
  { day: 'Sat', value: 3.9 },
  { day: 'Sun', value: 4 },
];

export const PoopTrendChart: React.FC = () => {
  return (
    <div className="glass-card p-5 space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-bold text-zinc-900">G.I. Health Timeline</h4>
          <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-tight">Weekly Stool Quality</p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <span className="text-[9px] font-bold text-zinc-400 uppercase">Ideal</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500" />
            <span className="text-[9px] font-bold text-zinc-400 uppercase">Unusual</span>
          </div>
        </div>
      </div>

      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={trendData}>
            <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#f0f0f0" />
            <XAxis 
              dataKey="day" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fontSize: 9, fontWeight: 700, fill: '#A1A1AA' }}
              dy={10}
            />
            <YAxis hide domain={[0, 5]} />
            <ReferenceLine y={4} stroke="#10B981" strokeDasharray="3 3" />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#F59E0B" 
              strokeWidth={3} 
              dot={{ r: 4, fill: '#F59E0B', strokeWidth: 2, stroke: '#fff' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
