import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import { Info } from 'lucide-react';

const data = [
  { day: '23', value: 0.2 },
  { day: '24', value: 0.4 },
  { day: '25', value: 0.5 },
  { day: '26', value: -0.8 },
  { day: '27', value: -0.2 },
  { day: '28', value: 0.1 },
  { day: '1', value: -0.3 },
  { day: '2', value: 0.3 },
  { day: '3', value: -0.4 },
  { day: '4', value: 0.1 },
  { day: '5', value: 0.2 },
  { day: '6', value: -0.1 },
  { day: '7', value: 0.4 },
  { day: '8', value: 0.6 },
  { day: '9', value: -0.5 },
];

export const TemperatureTrendChart: React.FC = () => {
  return (
    <div className="glass-card p-6 space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-bold text-zinc-900">Body Temperature</h3>
          <p className="text-[10px] text-zinc-400 uppercase font-bold tracking-widest">Deviation from baseline</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-display font-bold text-zinc-900">-0.4 °C</div>
          <div className="text-[10px] font-bold text-emerald-500 uppercase">Optimal</div>
        </div>
      </div>

      <div className="h-40 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
            <XAxis 
              dataKey="day" 
              hide 
            />
            <YAxis hide domain={[-1, 1]} />
            <ReferenceLine y={0} stroke="#E4E4E7" strokeWidth={1} />
            <Bar 
              dataKey="value" 
              radius={[4, 4, 4, 4]}
              barSize={8}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.value >= 0 ? '#10B981' : '#3B82F6'} 
                  fillOpacity={0.8}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        
        {/* Date Labels */}
        <div className="flex justify-between mt-2 text-[9px] font-bold text-zinc-300 px-1">
          <span>FEB 23</span>
          <span>MAR 1</span>
          <span>MAR 9</span>
        </div>
      </div>

      <div className="pt-4 border-t border-zinc-50 flex items-start gap-3">
        <Info size={14} className="text-zinc-300 mt-0.5" />
        <p className="text-[10px] text-zinc-500 leading-relaxed">
          Max's body temperature is currently stable. Minor fluctuations are normal during active recovery phases.
        </p>
      </div>
    </div>
  );
};
